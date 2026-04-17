import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
    Modal, Pressable, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View,
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { updatePrayerCity } from '@/services/prayerNotification';

// Basit namaz vakti hesaplama (yaklaşık)
// Gerçek projede Diyanet API veya aladhan.com API kullanılabilir
function calculatePrayerTimes(date: Date, latitude: number, longitude: number) {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );

  // Güneş saati hesaplaması (yaklaşık)
  const declination = -23.45 * Math.cos((360 / 365) * (dayOfYear + 10) * (Math.PI / 180));
  const latRad = latitude * (Math.PI / 180);
  const decRad = declination * (Math.PI / 180);

  // Gün uzunluğu hesabı
  const hourAngle = Math.acos(
    -Math.tan(latRad) * Math.tan(decRad)
  ) * (180 / Math.PI);

  // Ekvator denklemi (basitleştirilmiş)
  const B = (360 / 365) * (dayOfYear - 81) * (Math.PI / 180);
  const EoT = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);

  // Saat dilimi farkı (Türkiye UTC+3)
  const timezone = 3;
  const lngCorrection = (longitude - timezone * 15) * 4; // dakika

  // Öğle vakti (güneşin en yüksek noktası)
  const solarNoon = 12 - (EoT + lngCorrection) / 60;

  // Güneş açısı hesabı
  const sunAngle = (angle: number) => {
    const cosH = (Math.sin(angle * Math.PI / 180) - Math.sin(latRad) * Math.sin(decRad)) /
      (Math.cos(latRad) * Math.cos(decRad));
    if (cosH > 1) return 0;
    if (cosH < -1) return 12;
    return Math.acos(cosH) * (180 / Math.PI) / 15;
  };

  // Fecir açısı: -18 derece (Diyanet/Türkiye)
  const fajrAngle = sunAngle(-18);
  // Güneş doğuşu: -0.833 derece (atmosferik kırılma)
  const sunriseAngle = sunAngle(-0.833);
  // İkindi: gölge uzunluğu = 1 kat (Hanefi)
  const asrShadowFactor = 1;
  const asrAngle = Math.atan(1 / (asrShadowFactor + Math.tan(Math.abs(latRad - decRad)))) * (180 / Math.PI);
  const asrHA = sunAngle(asrAngle);
  // Akşam: güneş batışı = -0.833 derece
  const sunsetAngle = sunAngle(-0.833);
  // Yatsı açısı: -17 derece
  const ishaAngle = sunAngle(-17);

  const format = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return {
    fajr: format(solarNoon - fajrAngle),       // İmsak
    sunrise: format(solarNoon - sunriseAngle),  // Güneş
    dhuhr: format(solarNoon + 0.05),            // Öğle (+3dk güvenlik)
    asr: format(solarNoon + asrHA),             // İkindi
    maghrib: format(solarNoon + sunsetAngle),   // Akşam
    isha: format(solarNoon + ishaAngle),        // Yatsı
  };
}

function getNextPrayer(times: Record<string, string>, now: Date) {
  const currentSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const prayers = [
    { key: 'fajr', name: 'İmsak' },
    { key: 'sunrise', name: 'Güneş' },
    { key: 'dhuhr', name: 'Öğle' },
    { key: 'asr', name: 'İkindi' },
    { key: 'maghrib', name: 'Akşam' },
    { key: 'isha', name: 'Yatsı' },
  ];

  for (const p of prayers) {
    const [h, m] = times[p.key].split(':').map(Number);
    const prayerSeconds = h * 3600 + m * 60;
    if (prayerSeconds > currentSeconds) {
      const diff = prayerSeconds - currentSeconds;
      const diffH = Math.floor(diff / 3600);
      const diffM = Math.floor((diff % 3600) / 60);
      const diffS = diff % 60;
      const remaining = diffH > 0
        ? `${diffH} saat ${diffM} dk ${diffS} sn`
        : diffM > 0
          ? `${diffM} dk ${diffS} sn`
          : `${diffS} sn`;
      return {
        name: p.name,
        time: times[p.key],
        remaining,
        remainingSeconds: diff,
        progress: 1 - (diff / 86400), // günlük ilerleme
      };
    }
  }
  // Tüm vakitler geçmiş, yarının imsak vakti
  const [fH, fM] = times.fajr.split(':').map(Number);
  const fajrTomorrow = (24 * 3600 - currentSeconds) + fH * 3600 + fM * 60;
  const tH = Math.floor(fajrTomorrow / 3600);
  const tM = Math.floor((fajrTomorrow % 3600) / 60);
  const tS = fajrTomorrow % 60;
  return {
    name: 'İmsak (yarın)',
    time: times.fajr,
    remaining: `${tH} saat ${tM} dk ${tS} sn`,
    remainingSeconds: fajrTomorrow,
    progress: 1,
  };
}

const PRAYER_INFO = [
  { key: 'fajr', name: 'İmsak', icon: 'moon-outline' as const, color: '#1A237E' },
  { key: 'sunrise', name: 'Güneş', icon: 'sunny-outline' as const, color: '#FF6F00' },
  { key: 'dhuhr', name: 'Öğle', icon: 'sunny' as const, color: '#F9A825' },
  { key: 'asr', name: 'İkindi', icon: 'partly-sunny-outline' as const, color: '#E65100' },
  { key: 'maghrib', name: 'Akşam', icon: 'cloudy-night-outline' as const, color: '#BF360C' },
  { key: 'isha', name: 'Yatsı', icon: 'moon' as const, color: '#311B92' },
];

export default function PrayerTimesScreen() {
  const [now, setNow] = useState(new Date());
  const [showCityPicker, setShowCityPicker] = useState(false);

  // 81 İl - Türkiye
  const CITIES = [
    { name: 'Adana', lat: 36.9914, lng: 35.3308 },
    { name: 'Adıyaman', lat: 37.7648, lng: 38.2786 },
    { name: 'Afyonkarahisar', lat: 38.7507, lng: 30.5567 },
    { name: 'Ağrı', lat: 39.7191, lng: 43.0503 },
    { name: 'Aksaray', lat: 38.3687, lng: 34.0370 },
    { name: 'Amasya', lat: 40.6499, lng: 35.8353 },
    { name: 'Ankara', lat: 39.9334, lng: 32.8597 },
    { name: 'Antalya', lat: 36.8969, lng: 30.7133 },
    { name: 'Ardahan', lat: 41.1105, lng: 42.7022 },
    { name: 'Artvin', lat: 41.1828, lng: 41.8183 },
    { name: 'Aydın', lat: 37.8560, lng: 27.8416 },
    { name: 'Balıkesir', lat: 39.6484, lng: 27.8826 },
    { name: 'Bartın', lat: 41.6344, lng: 32.3375 },
    { name: 'Batman', lat: 37.8812, lng: 41.1351 },
    { name: 'Bayburt', lat: 40.2552, lng: 40.2249 },
    { name: 'Bilecik', lat: 40.0567, lng: 30.0665 },
    { name: 'Bingöl', lat: 38.8854, lng: 40.4966 },
    { name: 'Bitlis', lat: 38.4004, lng: 42.1095 },
    { name: 'Bolu', lat: 40.7317, lng: 31.6061 },
    { name: 'Burdur', lat: 37.7203, lng: 30.2908 },
    { name: 'Bursa', lat: 40.1885, lng: 29.0610 },
    { name: 'Çanakkale', lat: 40.1553, lng: 26.4142 },
    { name: 'Çankırı', lat: 40.6013, lng: 33.6134 },
    { name: 'Çorum', lat: 40.5506, lng: 34.9556 },
    { name: 'Denizli', lat: 37.7765, lng: 29.0864 },
    { name: 'Diyarbakır', lat: 37.9144, lng: 40.2306 },
    { name: 'Düzce', lat: 40.8438, lng: 31.1565 },
    { name: 'Edirne', lat: 41.6818, lng: 26.5623 },
    { name: 'Elazığ', lat: 38.6810, lng: 39.2264 },
    { name: 'Erzincan', lat: 39.7500, lng: 39.5000 },
    { name: 'Erzurum', lat: 39.9055, lng: 41.2658 },
    { name: 'Eskişehir', lat: 39.7767, lng: 30.5206 },
    { name: 'Gaziantep', lat: 37.0662, lng: 37.3833 },
    { name: 'Giresun', lat: 40.9128, lng: 38.3895 },
    { name: 'Gümüşhane', lat: 40.4386, lng: 39.5086 },
    { name: 'Hakkari', lat: 37.5833, lng: 43.7408 },
    { name: 'Hatay', lat: 36.4018, lng: 36.3498 },
    { name: 'Iğdır', lat: 39.9167, lng: 44.0500 },
    { name: 'Isparta', lat: 37.7648, lng: 30.5566 },
    { name: 'İstanbul', lat: 41.0082, lng: 28.9784 },
    { name: 'İzmir', lat: 38.4192, lng: 27.1287 },
    { name: 'Kahramanmaraş', lat: 37.5753, lng: 36.9228 },
    { name: 'Karabük', lat: 41.2061, lng: 32.6204 },
    { name: 'Karaman', lat: 37.1759, lng: 33.2287 },
    { name: 'Kars', lat: 40.6167, lng: 43.1000 },
    { name: 'Kastamonu', lat: 41.3887, lng: 33.7827 },
    { name: 'Kayseri', lat: 38.7312, lng: 35.4787 },
    { name: 'Kilis', lat: 36.7184, lng: 37.1212 },
    { name: 'Kırıkkale', lat: 39.8468, lng: 33.5153 },
    { name: 'Kırklareli', lat: 41.7333, lng: 27.2167 },
    { name: 'Kırşehir', lat: 39.1425, lng: 34.1709 },
    { name: 'Kocaeli', lat: 40.8533, lng: 29.8815 },
    { name: 'Konya', lat: 37.8746, lng: 32.4932 },
    { name: 'Kütahya', lat: 39.4167, lng: 29.9833 },
    { name: 'Malatya', lat: 38.3552, lng: 38.3095 },
    { name: 'Manisa', lat: 38.6191, lng: 27.4289 },
    { name: 'Mardin', lat: 37.3212, lng: 40.7245 },
    { name: 'Mersin', lat: 36.8121, lng: 34.6415 },
    { name: 'Muğla', lat: 37.2153, lng: 28.3636 },
    { name: 'Muş', lat: 38.7432, lng: 41.5064 },
    { name: 'Nevşehir', lat: 38.6939, lng: 34.6857 },
    { name: 'Niğde', lat: 37.9667, lng: 34.6833 },
    { name: 'Ordu', lat: 40.9839, lng: 37.8764 },
    { name: 'Osmaniye', lat: 37.0742, lng: 36.2478 },
    { name: 'Rize', lat: 41.0201, lng: 40.5234 },
    { name: 'Sakarya', lat: 40.6940, lng: 30.4358 },
    { name: 'Samsun', lat: 41.2867, lng: 36.3300 },
    { name: 'Şanlıurfa', lat: 37.1674, lng: 38.7955 },
    { name: 'Siirt', lat: 37.9333, lng: 41.9500 },
    { name: 'Sinop', lat: 42.0231, lng: 35.1531 },
    { name: 'Sivas', lat: 39.7477, lng: 37.0179 },
    { name: 'Şırnak', lat: 37.4187, lng: 42.4918 },
    { name: 'Tekirdağ', lat: 41.2824, lng: 27.5126 },
    { name: 'Tokat', lat: 40.3167, lng: 36.5500 },
    { name: 'Trabzon', lat: 41.0027, lng: 39.7168 },
    { name: 'Tunceli', lat: 39.1079, lng: 39.5401 },
    { name: 'Uşak', lat: 38.6823, lng: 29.4082 },
    { name: 'Van', lat: 38.4891, lng: 43.3832 },
    { name: 'Yalova', lat: 40.6500, lng: 29.2667 },
    { name: 'Yozgat', lat: 39.8181, lng: 34.8147 },
    { name: 'Zonguldak', lat: 41.4564, lng: 31.7987 },
  ];

  const [selectedCity, setSelectedCity] = useState(CITIES.find(c => c.name === 'İstanbul') || CITIES[0]);

  const latitude = selectedCity.lat;
  const longitude = selectedCity.lng;
  const cityName = selectedCity.name;

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const times = useMemo(() => calculatePrayerTimes(now, latitude, longitude), [
    now.getFullYear(), now.getMonth(), now.getDate(), latitude, longitude,
  ]);

  const next = useMemo(() => getNextPrayer(times, now), [times, now]);

  const dateStr = now.toLocaleDateString('tr-TR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1B5E20" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Namaz Vakitleri</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {/* Hero Card */}
        <Animated.View entering={FadeIn.duration(400)}>
          <LinearGradient colors={['#0A472A', '#0A7B4C', '#10A85F']} style={styles.hero}>
            <TouchableOpacity onPress={() => setShowCityPicker(true)} style={styles.citySelector}>
              <Ionicons name="location" size={16} color="rgba(255,255,255,0.9)" />
              <ThemedText style={styles.cityName}>{cityName}</ThemedText>
              <Ionicons name="chevron-down" size={16} color="rgba(255,255,255,0.7)" />
            </TouchableOpacity>
            <ThemedText style={styles.dateText}>{dateStr}</ThemedText>

            <View style={styles.nextPrayerBox}>
              <ThemedText style={styles.nextLabel}>Sıradaki Vakit</ThemedText>
              <ThemedText style={styles.nextName}>{next.name}</ThemedText>
              <ThemedText style={styles.nextTime}>{next.time}</ThemedText>
              <View style={styles.countdownContainer}>
                <Ionicons name="time-outline" size={16} color="rgba(255,255,255,0.8)" />
                <ThemedText style={styles.nextRemaining}>{next.remaining}</ThemedText>
              </View>
              <ThemedText style={styles.currentClock}>
                {now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </ThemedText>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Prayer Times List */}
        <View style={styles.prayerList}>
          {PRAYER_INFO.map((p, index) => {
            const isNext = p.name === next.name;
            const prayerTime = (times as any)[p.key] as string;
            const [pH, pM] = prayerTime.split(':').map(Number);
            const prayerSec = pH * 3600 + pM * 60;
            const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
            const isPassed = prayerSec <= nowSec;
            return (
              <Animated.View key={p.key} entering={FadeInUp.delay(index * 80).duration(300)}>
                <View style={[styles.prayerRow, isNext && styles.prayerRowActive, isPassed && !isNext && styles.prayerRowPassed]}>
                  <View style={[styles.prayerIcon, { backgroundColor: p.color + '18' }]}>
                    <Ionicons name={p.icon} size={22} color={isPassed && !isNext ? '#999' : p.color} />
                  </View>
                  <View style={styles.prayerNameContainer}>
                    <ThemedText style={[styles.prayerName, isNext && styles.prayerNameActive, isPassed && !isNext && styles.prayerNamePassed]}>
                      {p.name}
                    </ThemedText>
                    {isPassed && !isNext && (
                      <ThemedText style={styles.passedLabel}>Geçti</ThemedText>
                    )}
                  </View>
                  <ThemedText style={[styles.prayerTime, isNext && styles.prayerTimeActive, isPassed && !isNext && styles.prayerTimePassed]}>
                    {prayerTime}
                  </ThemedText>
                  {isNext && (
                    <View style={styles.activeBadge}>
                      <ThemedText style={styles.activeBadgeText}>Sıradaki</ThemedText>
                    </View>
                  )}
                </View>
              </Animated.View>
            );
          })}
        </View>

        {/* Bilgi Notu */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={18} color="#666" />
          <ThemedText style={styles.infoText}>
            Vakitler yaklaşık olarak hesaplanmıştır. Kesin vakitler için Diyanet İşleri Başkanlığı'nın resmi kaynaklarını kontrol ediniz.
          </ThemedText>
        </View>
      </ScrollView>

      {/* Şehir Seçme Modal */}
      <Modal visible={showCityPicker} transparent animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setShowCityPicker(false)}>
          <Pressable style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>Şehir Seçin</ThemedText>
              <TouchableOpacity onPress={() => setShowCityPicker(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.cityList} showsVerticalScrollIndicator={false}>
              {CITIES.map((city) => (
                <TouchableOpacity
                  key={city.name}
                  style={[styles.cityItem, selectedCity.name === city.name && styles.cityItemActive]}
                  onPress={() => {
                    setSelectedCity(city);
                    setShowCityPicker(false);
                    updatePrayerCity(city.lat, city.lng, city.name).catch(() => {});
                  }}
                >
                  <ThemedText style={[styles.cityItemText, selectedCity.name === city.name && styles.cityItemTextActive]}>
                    {city.name}
                  </ThemedText>
                  {selectedCity.name === city.name && (
                    <Ionicons name="checkmark-circle" size={22} color="#0A7B4C" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(27,94,32,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A2E' },
  hero: {
    marginHorizontal: 16, marginBottom: 20, padding: 24, borderRadius: 20,
    alignItems: 'center',
  },
  cityName: { fontSize: 16, color: 'rgba(255,255,255,0.9)', fontWeight: '600' },
  citySelector: {
    flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4,
    backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20,
  },
  dateText: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 },
  nextPrayerBox: { alignItems: 'center', width: '100%', paddingHorizontal: 10 },
  nextLabel: { fontSize: 12, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1 },
  nextName: { fontSize: 22, fontWeight: '800', color: 'white', marginTop: 4 },
  nextTime: { fontSize: 42, fontWeight: '300', color: 'white', marginTop: 2, lineHeight: 48 },
  nextRemaining: { fontSize: 14, color: 'rgba(255,255,255,0.9)', fontWeight: '600' },
  countdownContainer: {
    flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6,
    backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12,
  },
  currentClock: {
    fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 8, fontVariant: ['tabular-nums'],
  },
  prayerList: { paddingHorizontal: 16 },
  prayerRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16,
    borderRadius: 14, marginBottom: 8, backgroundColor: 'white',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04,
    shadowRadius: 4, elevation: 1,
  },
  prayerRowActive: {
    backgroundColor: '#E8F5E9', borderWidth: 1.5, borderColor: '#0A7B4C',
  },
  prayerIcon: {
    width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  prayerName: { fontSize: 16, fontWeight: '600', color: '#333' },
  prayerNameContainer: { flex: 1, marginLeft: 14 },
  prayerNamePassed: { color: '#999', fontWeight: '500' },
  prayerRowPassed: { opacity: 0.6 },
  passedLabel: { fontSize: 11, color: '#999', marginTop: 1 },
  prayerTimePassed: { color: '#999', fontWeight: '500' },
  prayerNameActive: { color: '#0A7B4C', fontWeight: '700' },
  prayerTime: { fontSize: 18, fontWeight: '700', color: '#333' },
  prayerTimeActive: { color: '#0A7B4C' },
  activeBadge: {
    backgroundColor: '#0A7B4C', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginLeft: 8,
  },
  activeBadgeText: { fontSize: 10, color: 'white', fontWeight: '700' },
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 16, marginTop: 16,
    padding: 14, backgroundColor: '#F5F5F5', borderRadius: 12, gap: 8,
  },
  infoText: { flex: 1, fontSize: 12, color: '#666', lineHeight: 18 },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    maxHeight: '70%', paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  cityList: { paddingHorizontal: 16 },
  cityItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0', borderRadius: 8,
  },
  cityItemActive: { backgroundColor: '#E8F5E9' },
  cityItemText: { fontSize: 16, color: '#333' },
  cityItemTextActive: { color: '#0A7B4C', fontWeight: '700' },
});
