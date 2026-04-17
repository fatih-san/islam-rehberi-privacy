import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { Magnetometer } from 'expo-sensors';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Platform,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';

const { width } = Dimensions.get('window');
const COMPASS_SIZE = width * 0.78;

// Kabe koordinatları
const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

// 81 il — GPS alamazsa manuel seçim
const CITIES = [
  { name: 'Adana', lat: 36.9914, lng: 35.3308 },
  { name: 'Ankara', lat: 39.9334, lng: 32.8597 },
  { name: 'Antalya', lat: 36.8969, lng: 30.7133 },
  { name: 'Bursa', lat: 40.1885, lng: 29.0610 },
  { name: 'Diyarbakır', lat: 37.9144, lng: 40.2306 },
  { name: 'Erzurum', lat: 39.9055, lng: 41.2658 },
  { name: 'Gaziantep', lat: 37.0662, lng: 37.3833 },
  { name: 'İstanbul', lat: 41.0082, lng: 28.9784 },
  { name: 'İzmir', lat: 38.4192, lng: 27.1287 },
  { name: 'Kayseri', lat: 38.7312, lng: 35.4787 },
  { name: 'Konya', lat: 37.8746, lng: 32.4932 },
  { name: 'Samsun', lat: 41.2867, lng: 36.3300 },
  { name: 'Trabzon', lat: 41.0027, lng: 39.7168 },
  { name: 'Van', lat: 38.4891, lng: 43.3832 },
  { name: 'Şanlıurfa', lat: 37.1674, lng: 38.7955 },
];

function toRadians(deg: number) {
  return (deg * Math.PI) / 180;
}
function toDegrees(rad: number) {
  return (rad * 180) / Math.PI;
}

function calculateQiblaAngle(lat: number, lng: number): number {
  const phiS = toRadians(lat);
  const lambdaS = toRadians(lng);
  const phiK = toRadians(KAABA_LAT);
  const lambdaK = toRadians(KAABA_LNG);
  const dLambda = lambdaK - lambdaS;
  const x = Math.sin(dLambda);
  const y = Math.cos(phiS) * Math.tan(phiK) - Math.sin(phiS) * Math.cos(dLambda);
  let angle = toDegrees(Math.atan2(x, y));
  return (angle + 360) % 360;
}

function calculateDistance(lat: number, lng: number): number {
  const R = 6371;
  const dLat = toRadians(KAABA_LAT - lat);
  const dLon = toRadians(KAABA_LNG - lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat)) * Math.cos(toRadians(KAABA_LAT)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function QiblaCompassScreen() {
  const [heading, setHeading] = useState(0);
  const [userLat, setUserLat] = useState(41.0082);
  const [userLng, setUserLng] = useState(28.9784);
  const [locationName, setLocationName] = useState('İstanbul');
  const [hasGPS, setHasGPS] = useState(false);
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [sensorAvailable, setSensorAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  const animatedHeading = useRef(new Animated.Value(0)).current;
  const lastHeading = useRef(0);
  const mountedRef = useRef(true);

  const qiblaAngle = useMemo(() => calculateQiblaAngle(userLat, userLng), [userLat, userLng]);
  const distance = useMemo(() => calculateDistance(userLat, userLng), [userLat, userLng]);

  // Kıble yönünde olup olmadığını kontrol et (±5 derece)
  const qiblaRelative = ((qiblaAngle - heading) + 360) % 360;
  const isAligned = qiblaRelative < 5 || qiblaRelative > 355;

  // GPS ile konum al
  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;

    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (cancelled) return;
        if (status === 'granted') {
          const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
          if (cancelled) return;
          setUserLat(loc.coords.latitude);
          setUserLng(loc.coords.longitude);
          setHasGPS(true);

          try {
            const [place] = await Location.reverseGeocodeAsync({
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
            });
            if (!cancelled && (place?.city || place?.subregion || place?.region)) {
              setLocationName(place.city || place.subregion || place.region || 'Konumunuz');
            }
          } catch { /* ignore */ }
        }
      } catch { /* ignore */ }
      if (!cancelled) setLoading(false);
    })();

    return () => { cancelled = true; };
  }, []);

  // Magnetometer (pusula) — güvenli versiyon
  useEffect(() => {
    let subscription: ReturnType<typeof Magnetometer.addListener> | null = null;
    let animationRef: Animated.CompositeAnimation | null = null;

    (async () => {
      try {
        const available = await Magnetometer.isAvailableAsync();
        if (!mountedRef.current) return;
        if (!available) {
          setSensorAvailable(false);
          setLoading(false);
          return;
        }

        Magnetometer.setUpdateInterval(200); // 200ms — daha stabil

        subscription = Magnetometer.addListener((data) => {
          if (!mountedRef.current) return;

          let angle = Math.atan2(data.y, data.x);
          angle = toDegrees(angle);
          angle = (angle + 360) % 360;
          const compassHeading = Platform.OS === 'ios' ? angle : (360 - angle) % 360;

          setHeading(compassHeading);

          // Smooth animation — en kısa yoldan dön
          const diff = compassHeading - lastHeading.current;
          let shortDiff = diff;
          if (Math.abs(diff) > 180) {
            shortDiff = diff > 0 ? diff - 360 : diff + 360;
          }

          // Mevcut animasyonu iptal et
          if (animationRef) {
            animationRef.stop();
          }

          const currentValue = lastHeading.current;
          const newTarget = currentValue + shortDiff;
          lastHeading.current = compassHeading;

          animationRef = Animated.timing(animatedHeading, {
            toValue: -newTarget,
            duration: 200,
            useNativeDriver: true,
          });
          animationRef.start(() => { animationRef = null; });
        });
      } catch {
        if (mountedRef.current) {
          setSensorAvailable(false);
        }
      }
      if (mountedRef.current) setLoading(false);
    })();

    return () => {
      mountedRef.current = false;
      if (animationRef) animationRef.stop();
      subscription?.remove();
    };
  }, [animatedHeading]);

  const compassRotation = animatedHeading.interpolate({
    inputRange: [-3600, -360, 0, 360, 3600],
    outputRange: ['-3600deg', '-360deg', '0deg', '360deg', '3600deg'],
  });

  const selectCity = (city: typeof CITIES[0]) => {
    setUserLat(city.lat);
    setUserLng(city.lng);
    setLocationName(city.name);
    setShowCityPicker(false);
    setHasGPS(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#0A472A" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Kıble Pusulası</ThemedText>
        <TouchableOpacity onPress={() => setShowCityPicker(!showCityPicker)} style={styles.locationBtn}>
          <Ionicons name="location" size={20} color="#0A7B4C" />
          <ThemedText style={styles.locationText}>{locationName}</ThemedText>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Ionicons name="compass-outline" size={64} color="#0A7B4C" />
          <ThemedText style={styles.loadingText}>Pusula yükleniyor...</ThemedText>
        </View>
      ) : !sensorAvailable ? (
        <View style={styles.loadingContainer}>
          <Ionicons name="warning-outline" size={64} color="#E53E3E" />
          <ThemedText style={styles.warningText}>
            Pusula sensörü bulunamadı.{'\n'}Cihazınız pusula özelliğini desteklemiyor olabilir.
          </ThemedText>
        </View>
      ) : (
      <>
      {/* Hizalanma göstergesi */}
      <View style={styles.alignIndicator}>
        {isAligned ? (
          <View style={styles.alignedBadge}>
            <Ionicons name="checkmark-circle" size={48} color="#10A85F" />
          </View>
        ) : (
          <View style={styles.notAlignedBadge}>
            <Ionicons name="navigate" size={32} color="#F59E0B" />
          </View>
        )}
      </View>

      {/* Pusula */}
      <View style={styles.compassContainer}>
        <Animated.View
          style={[
            styles.compassWheel,
            { transform: [{ rotate: compassRotation }] },
          ]}
        >
          {/* Pusula çemberi */}
          <View style={styles.compassCircle}>
            {/* Yön işaretleri */}
            {['N', 'E', 'S', 'W'].map((dir, i) => {
              const angle = i * 90;
              const rad = toRadians(angle - 90);
              const r = COMPASS_SIZE / 2 - 30;
              const x = COMPASS_SIZE / 2 + r * Math.cos(rad) - 10;
              const y = COMPASS_SIZE / 2 + r * Math.sin(rad) - 10;
              return (
                <ThemedText
                  key={dir}
                  style={[
                    styles.dirLabel,
                    { left: x, top: y, color: dir === 'N' ? '#E53E3E' : '#333' },
                  ]}
                >
                  {dir}
                </ThemedText>
              );
            })}

            {/* Derece çizgileri */}
            {Array.from({ length: 72 }, (_, i) => {
              const angle = i * 5;
              const isMajor = angle % 30 === 0;
              return (
                <View
                  key={i}
                  style={[
                    styles.tick,
                    isMajor ? styles.majorTick : styles.minorTick,
                    {
                      transform: [
                        { translateX: -0.5 },
                        { rotate: `${angle}deg` },
                        { translateY: -(COMPASS_SIZE / 2 - 8) },
                      ],
                      left: COMPASS_SIZE / 2,
                      top: COMPASS_SIZE / 2,
                    },
                  ]}
                />
              );
            })}

            {/* Kabe ikonu — kıble açısında */}
            {(() => {
              const rad = toRadians(qiblaAngle - 90);
              const r = COMPASS_SIZE / 2 - 70;
              const x = COMPASS_SIZE / 2 + r * Math.cos(rad) - 20;
              const y = COMPASS_SIZE / 2 + r * Math.sin(rad) - 20;
              return (
                <View style={[styles.kaabaIcon, { left: x, top: y }]}>
                  <ThemedText style={styles.kaabaEmoji}>🕋</ThemedText>
                </View>
              );
            })()}

            {/* Kıble yön oku */}
            {(() => {
              const rad = toRadians(qiblaAngle - 90);
              const r = COMPASS_SIZE / 2 - 48;
              const x = COMPASS_SIZE / 2 + r * Math.cos(rad) - 10;
              const y = COMPASS_SIZE / 2 + r * Math.sin(rad) - 10;
              return (
                <View
                  style={[
                    styles.qiblaArrow,
                    {
                      left: x,
                      top: y,
                      transform: [{ rotate: `${qiblaAngle}deg` }],
                    },
                  ]}
                >
                  <Ionicons name="caret-up" size={22} color="#E53E3E" />
                </View>
              );
            })()}
          </View>
        </Animated.View>

        {/* Sabit kuzey işareti (üstte) */}
        <View style={styles.northIndicator}>
          <View style={styles.northLine} />
        </View>
      </View>

      {/* Derece bilgisi */}
      <ThemedText style={styles.degreeText}>{Math.round(heading)}°</ThemedText>

      {/* Bilgi paneli */}
      <View style={styles.infoPanel}>
        <ThemedText style={styles.infoText}>
          Kıble Açısı : {qiblaAngle.toFixed(1)}°
        </ThemedText>
        <ThemedText style={styles.infoText}>
          {distance.toFixed(1)} km
        </ThemedText>
      </View>
      </>
      )}

      {/* Şehir seçici */}
      {showCityPicker && (
        <View style={styles.cityPicker}>
          <View style={styles.cityPickerHeader}>
            <ThemedText style={styles.cityPickerTitle}>Şehir Seçin</ThemedText>
            <TouchableOpacity onPress={() => setShowCityPicker(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>
          <View style={styles.cityGrid}>
            {CITIES.map((city) => (
              <TouchableOpacity
                key={city.name}
                style={[
                  styles.cityChip,
                  locationName === city.name && styles.cityChipActive,
                ]}
                onPress={() => selectCity(city)}
              >
                <ThemedText
                  style={[
                    styles.cityChipText,
                    locationName === city.name && styles.cityChipTextActive,
                  ]}
                >
                  {city.name}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: '100%',
  },
  backBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(10,71,42,0.08)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0A472A',
    flex: 1,
    textAlign: 'center',
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10,123,76,0.08)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0A7B4C',
  },
  alignIndicator: {
    marginTop: 8,
    marginBottom: 12,
  },
  alignedBadge: {
    alignItems: 'center',
  },
  notAlignedBadge: {
    alignItems: 'center',
  },
  compassContainer: {
    width: COMPASS_SIZE + 20,
    height: COMPASS_SIZE + 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compassWheel: {
    width: COMPASS_SIZE,
    height: COMPASS_SIZE,
  },
  compassCircle: {
    width: COMPASS_SIZE,
    height: COMPASS_SIZE,
    borderRadius: COMPASS_SIZE / 2,
    borderWidth: 3,
    borderColor: '#333',
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  dirLabel: {
    position: 'absolute',
    fontSize: 20,
    fontWeight: '800',
    width: 20,
    textAlign: 'center',
  },
  tick: {
    position: 'absolute',
    width: 1,
    transformOrigin: 'center top',
  },
  majorTick: {
    height: 16,
    backgroundColor: '#333',
    width: 2,
  },
  minorTick: {
    height: 8,
    backgroundColor: '#999',
  },
  kaabaIcon: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(200,200,200,0.3)',
    borderRadius: 20,
  },
  kaabaEmoji: {
    fontSize: 28,
  },
  qiblaArrow: {
    position: 'absolute',
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  northIndicator: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
  },
  northLine: {
    width: 4,
    height: 24,
    backgroundColor: '#E53E3E',
    borderRadius: 2,
  },
  degreeText: {
    fontSize: 56,
    fontWeight: '300',
    color: '#1A1A1A',
    marginTop: 16,
  },
  infoPanel: {
    alignItems: 'center',
    marginTop: 12,
    gap: 4,
  },
  infoText: {
    fontSize: 15,
    color: '#555',
    fontWeight: '500',
  },
  warningText: {
    fontSize: 13,
    color: '#E53E3E',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  cityPicker: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    maxHeight: '50%',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.15, shadowRadius: 12 },
      android: { elevation: 12 },
    }),
  },
  cityPickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cityPickerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0A472A',
  },
  cityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cityChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
  },
  cityChipActive: {
    backgroundColor: '#0A7B4C',
  },
  cityChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  cityChipTextActive: {
    color: 'white',
  },
});
