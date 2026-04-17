import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// ─── Namaz Vakti Hesaplama (prayer-times.tsx ile aynı) ───

function calculatePrayerTimes(date: Date, latitude: number, longitude: number) {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const declination = -23.45 * Math.cos((360 / 365) * (dayOfYear + 10) * (Math.PI / 180));
  const latRad = latitude * (Math.PI / 180);
  const decRad = declination * (Math.PI / 180);
  const hourAngle = Math.acos(-Math.tan(latRad) * Math.tan(decRad)) * (180 / Math.PI);
  const B = (360 / 365) * (dayOfYear - 81) * (Math.PI / 180);
  const EoT = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const timezone = 3;
  const lngCorrection = (longitude - timezone * 15) * 4;
  const solarNoon = 12 - (EoT + lngCorrection) / 60;

  const sunAngle = (angle: number) => {
    const cosH = (Math.sin(angle * Math.PI / 180) - Math.sin(latRad) * Math.sin(decRad)) /
      (Math.cos(latRad) * Math.cos(decRad));
    if (cosH > 1) return 0;
    if (cosH < -1) return 12;
    return Math.acos(cosH) * (180 / Math.PI) / 15;
  };

  const fajrAngle = sunAngle(-18);
  const sunriseAngle = sunAngle(-0.833);
  const asrAngle = Math.atan(1 / (1 + Math.tan(Math.abs(latRad - decRad)))) * (180 / Math.PI);
  const asrHA = sunAngle(asrAngle);
  const sunsetAngle = sunAngle(-0.833);
  const ishaAngle = sunAngle(-17);

  const format = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return {
    fajr: format(solarNoon - fajrAngle),
    sunrise: format(solarNoon - sunriseAngle),
    dhuhr: format(solarNoon + 0.05),
    asr: format(solarNoon + asrHA),
    maghrib: format(solarNoon + sunsetAngle),
    isha: format(solarNoon + ishaAngle),
  };
}

// ─── Sıradaki namaz vaktini bul ───

type PrayerTimes = { fajr: string; sunrise: string; dhuhr: string; asr: string; maghrib: string; isha: string };

function getNextPrayerInfo(times: PrayerTimes, now: Date) {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const prayers: { key: keyof PrayerTimes; name: string; icon: string }[] = [
    { key: 'fajr', name: 'İmsak', icon: '🌙' },
    { key: 'sunrise', name: 'Güneş', icon: '🌅' },
    { key: 'dhuhr', name: 'Öğle', icon: '☀️' },
    { key: 'asr', name: 'İkindi', icon: '🌤️' },
    { key: 'maghrib', name: 'Akşam', icon: '🌇' },
    { key: 'isha', name: 'Yatsı', icon: '🌃' },
  ];

  for (const p of prayers) {
    const [h, m] = times[p.key].split(':').map(Number);
    const prayerMinutes = h * 60 + m;
    if (prayerMinutes > currentMinutes) {
      const diff = prayerMinutes - currentMinutes;
      const diffH = Math.floor(diff / 60);
      const diffM = diff % 60;
      const remaining = diffH > 0 ? `${diffH} sa ${diffM} dk` : `${diffM} dk`;
      return { ...p, time: times[p.key], remaining };
    }
  }
  return { ...prayers[0], time: times.fajr, remaining: 'yarın' };
}

// ─── Bildirim kanalı oluştur ───

async function ensureNotificationChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('prayer-times', {
      name: 'Namaz Vakitleri',
      importance: Notifications.AndroidImportance.LOW,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      enableVibrate: false,
      enableLights: false,
      showBadge: false,
    });
    await Notifications.setNotificationChannelAsync('prayer-alert', {
      name: 'Namaz Vakti Uyarısı',
      importance: Notifications.AndroidImportance.HIGH,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      enableVibrate: true,
      sound: 'default',
    });
  }
}

// ─── Kalıcı bildirim göster (üst bildirim çubuğu + kilit ekranı) ───

async function showPersistentNotification(lat: number, lng: number) {
  const now = new Date();
  const times = calculatePrayerTimes(now, lat, lng);
  const next = getNextPrayerInfo(times, now);

  const body = `🕌 İmsak ${times.fajr}  ☀️ Öğle ${times.dhuhr}  🌤️ İkindi ${times.asr}  🌇 Akşam ${times.maghrib}  🌃 Yatsı ${times.isha}`;

  // Eski kalıcı bildirimi kaldır
  await Notifications.dismissNotificationAsync('prayer-persistent');

  await Notifications.scheduleNotificationAsync({
    identifier: 'prayer-persistent',
    content: {
      title: `${next.icon} Sıradaki: ${next.name} — ${next.time} (${next.remaining})`,
      body,
      data: { type: 'prayer-persistent' },
      sticky: true,
      priority: Notifications.AndroidNotificationPriority.LOW,
      ...(Platform.OS === 'android' && { channelId: 'prayer-times' }),
    },
    trigger: null, // hemen göster
  });
}

// ─── Her namaz vakti için bildirim zamanlayıcısı ───

async function scheduleAlertNotifications(lat: number, lng: number) {
  // Eski zamanlanmış bildirimleri temizle
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  for (const notif of scheduled) {
    if (notif.identifier.startsWith('prayer-alert-')) {
      await Notifications.cancelScheduledNotificationAsync(notif.identifier);
    }
  }

  const now = new Date();
  const times = calculatePrayerTimes(now, lat, lng);
  const prayers: { key: keyof PrayerTimes; name: string }[] = [
    { key: 'fajr', name: 'İmsak' },
    { key: 'dhuhr', name: 'Öğle' },
    { key: 'asr', name: 'İkindi' },
    { key: 'maghrib', name: 'Akşam' },
    { key: 'isha', name: 'Yatsı' },
  ];

  for (const p of prayers) {
    const [h, m] = times[p.key].split(':').map(Number);
    const prayerDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);

    // Sadece gelecekteki vakitleri zamanla
    if (prayerDate.getTime() > now.getTime()) {
      await Notifications.scheduleNotificationAsync({
        identifier: `prayer-alert-${p.key}`,
        content: {
          title: `🕌 ${p.name} Vakti Girdi`,
          body: `${p.name} vakti: ${times[p.key]}`,
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
          ...(Platform.OS === 'android' && { channelId: 'prayer-alert' }),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: prayerDate,
        },
      });
    }
  }
}

// ─── Kalıcı bildirimi güncelle (her dakika çağrılacak) ───

export async function updatePrayerNotification() {
  try {
    const stored = await AsyncStorage.getItem('prayer-city');
    const city = stored ? JSON.parse(stored) : { lat: 41.0082, lng: 28.9784 }; // İstanbul varsayılan
    await showPersistentNotification(city.lat, city.lng);
  } catch { /* ignore */ }
}

// ─── İzin iste ───

export async function requestNotificationPermission(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
}

// ─── Tam kurulum ───

export async function setupPrayerNotifications() {
  try {
    const granted = await requestNotificationPermission();
    if (!granted) return;

    // Bildirim handler'ı ayarla
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      }),
    });

    await ensureNotificationChannel();

    const stored = await AsyncStorage.getItem('prayer-city');
    const city = stored ? JSON.parse(stored) : { lat: 41.0082, lng: 28.9784 };

    // Kalıcı bildirim göster
    await showPersistentNotification(city.lat, city.lng);

    // Namaz vakti uyarıları zamanla
    await scheduleAlertNotifications(city.lat, city.lng);

    // Her dakika güncelle (kalıcı bildirim)
    startPeriodicUpdate(city.lat, city.lng);
  } catch { /* ignore */ }
}

// ─── Periyodik güncelleme (uygulama açıkken) ───

let updateInterval: ReturnType<typeof setInterval> | null = null;

function startPeriodicUpdate(lat: number, lng: number) {
  if (updateInterval) clearInterval(updateInterval);
  updateInterval = setInterval(async () => {
    try {
      await showPersistentNotification(lat, lng);
    } catch { /* ignore */ }
  }, 60000); // her dakika
}

// ─── Şehir değiştiğinde çağır ───

export async function updatePrayerCity(lat: number, lng: number, cityName: string) {
  await AsyncStorage.setItem('prayer-city', JSON.stringify({ lat, lng, name: cityName }));
  await showPersistentNotification(lat, lng);
  await scheduleAlertNotifications(lat, lng);
  startPeriodicUpdate(lat, lng);
}

// ─── Bildirimleri kapat ───

export async function disablePrayerNotifications() {
  if (updateInterval) clearInterval(updateInterval);
  await Notifications.dismissNotificationAsync('prayer-persistent');
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  for (const notif of scheduled) {
    if (notif.identifier.startsWith('prayer-alert-')) {
      await Notifications.cancelScheduledNotificationAsync(notif.identifier);
    }
  }
}
