import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Dimensions, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';

const { width } = Dimensions.get('window');

interface BookCardProps {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  colors: [string, string];
  onPress: () => void;
  delay: number;
  badge?: string;
}

function BookCard({ title, subtitle, icon, colors, onPress, delay, badge }: BookCardProps) {
  return (
    <Animated.View entering={FadeInUp.delay(delay).duration(500)}>
      <TouchableOpacity style={styles.bookCard} onPress={onPress} activeOpacity={0.85}>
        <LinearGradient colors={colors} style={styles.bookGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.bookIconWrap}>
            <Ionicons name={icon} size={36} color="white" />
          </View>
          <View style={styles.bookInfo}>
            <ThemedText style={styles.bookTitle}>{title}</ThemedText>
            <ThemedText style={styles.bookSubtitle}>{subtitle}</ThemedText>
          </View>
          {badge && (
            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>{badge}</ThemedText>
            </View>
          )}
          <Ionicons name="chevron-forward" size={22} color="rgba(255,255,255,0.7)" />
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function LibraryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      {/* Header */}
      <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>İslami Kaynak</ThemedText>
        <View style={{ width: 40 }} />
      </Animated.View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* İslam Ansiklopedisi */}
        <Animated.View entering={FadeIn.delay(150)}>
          <ThemedText style={styles.sectionLabel}>🏛️ İslam Ansiklopedisi</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Tüm İslami bilgi kaynakları tek bir yerde
          </ThemedText>
        </Animated.View>

        <BookCard
          title="İslam Ansiklopedisi"
          subtitle="Siyer, Sahabe, Fıkıh, Kelam, Tefsir, Tasavvuf ve daha fazlası"
          icon="globe"
          colors={['#1A237E', '#3949AB']}
          onPress={() => router.push('/encyclopedia-reader')}
          delay={200}
          badge="500+"
        />

        {/* Başlık */}
        <Animated.View entering={FadeIn.delay(250)}>
          <ThemedText style={styles.sectionLabel}>📚 Kütüphane</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Kur'an-ı Kerim, Hadis-i Şerif, Fıkıh ve İlmihal kaynaklarına erişin
          </ThemedText>
        </Animated.View>

        {/* Kur'an-ı Kerim */}
        <BookCard
          title="Kur'an-ı Kerim"
          subtitle="114 Sure • 6236 Ayet • Diyanet Meali"
          icon="book"
          colors={['#0A7B4C', '#10A85F']}
          onPress={() => router.push('/quran-reader')}
          delay={300}
          badge="TAM"
        />

        {/* Kütüb-i Sitte */}
        <BookCard
          title="Kütüb-i Sitte"
          subtitle="6 Büyük Hadis Kitabı • Buhari, Muslim, Tirmizi..."
          icon="library"
          colors={['#1A6B8A', '#2196C9']}
          onPress={() => router.push('/hadith-reader')}
          delay={400}
        />

        {/* El-Muvatta */}
        <BookCard
          title="El-Muvatta"
          subtitle="İmam Malik bin Enes • Fıkıh Kitabı"
          icon="document-text"
          colors={['#8B5E3C', '#B8860B']}
          onPress={() => router.push('/fiqh-reader')}
          delay={500}
        />

        {/* İlmihal */}
        <BookCard
          title="İlmihal"
          subtitle="Diyanet İşleri Başkanlığı • Türkiye"
          icon="school"
          colors={['#6B3FA0', '#9C27B0']}
          onPress={() => router.push('/ilmihal-reader')}
          delay={600}
        />

        {/* Mezhepler Bölümü */}
        <Animated.View entering={FadeIn.delay(700)}>
          <ThemedText style={styles.sectionLabel}>⚖️ Fıkıh Mezhepleri</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Beş büyük fıkıh mezhebinin imamları, eserleri, görüşleri ve usulleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Hanefi Mezhebi"
          subtitle="İmam-ı Azam Ebu Hanife • 699-767 • Kufe"
          icon="book"
          colors={['#0A7B4C', '#10A85F']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Hanefi Mezhebi' } })}
          delay={800}
        />

        <BookCard
          title="Şafii Mezhebi"
          subtitle="İmam Şafii • 767-820 • Mekke/Mısır"
          icon="book"
          colors={['#1A6B8A', '#2196C9']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Şafii Mezhebi' } })}
          delay={900}
        />

        <BookCard
          title="Hanbeli Mezhebi"
          subtitle="İmam Ahmed bin Hanbel • 780-855 • Bağdat"
          icon="book"
          colors={['#8B5E3C', '#B8860B']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Hanbeli Mezhebi' } })}
          delay={1000}
        />

        <BookCard
          title="Caferi Mezhebi"
          subtitle="İmam Cafer es-Sadık • 702-765 • Medine"
          icon="book"
          colors={['#6B3FA0', '#9C27B0']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Caferi Mezhebi' } })}
          delay={1100}
        />

        <BookCard
          title="Maliki Mezhebi"
          subtitle="İmam Malik bin Enes • 711-795 • Medine"
          icon="book"
          colors={['#B8860B', '#DAA520']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Maliki Mezhebi' } })}
          delay={1150}
        />

        <BookCard
          title="Mezhep Karşılaştırması"
          subtitle="Beş büyük fıkıh mezhebinin karşılaştırılması"
          icon="git-compare"
          colors={['#37474F', '#607D8B']}
          onPress={() => router.push({ pathname: '/mezhep-reader', params: { mezhep: 'Mezhepler' } })}
          delay={1200}
        />

        {/* Tefsir Bölümü */}
        <Animated.View entering={FadeIn.delay(1300)}>
          <ThemedText style={styles.sectionLabel}>📖 Tefsir</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Kur'an-ı Kerim'in açıklaması ve yorumu üzerine klasik ve modern tefsir eserleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Tefsir Eserleri"
          subtitle="Taberi, İbn Kesir, Kurtubi, Razi, Elmalılı ve daha fazlası"
          icon="book-outline"
          colors={['#0A7B4C', '#10A85F']}
          onPress={() => router.push('/tefsir-reader')}
          delay={1350}
          badge="7"
        />

        {/* Hadis Bölümü */}
        <Animated.View entering={FadeIn.delay(1400)}>
          <ThemedText style={styles.sectionLabel}>📚 Hadis Eserleri</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Kütüb-i Sitte ve diğer önemli hadis kaynakları
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Hadis Kitapları"
          subtitle="Buhari, Müslim, Ebu Davud, Tirmizi, Nesai, İbn Mace..."
          icon="library-outline"
          colors={['#1A6B8A', '#2196C9']}
          onPress={() => router.push({ pathname: '/book-detail', params: { category: 'Hadis' } })}
          delay={1450}
          badge="10"
        />

        {/* Fıkıh Bölümü */}
        <Animated.View entering={FadeIn.delay(1500)}>
          <ThemedText style={styles.sectionLabel}>⚖️ Fıkıh Eserleri</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Her mezhebin temel fıkıh kitapları ve kapsamlı ilmihal kaynakları
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Fıkıh Kitapları"
          subtitle="Mebsut, Büyük İslam İlmihali, Hidaye, el-Ümm, Muğni..."
          icon="document-text-outline"
          colors={['#8B5E3C', '#B8860B']}
          onPress={() => router.push({ pathname: '/book-detail', params: { category: 'Fıkıh' } })}
          delay={1550}
          badge="10"
        />

        {/* Kelam Bölümü */}
        <Animated.View entering={FadeIn.delay(1600)}>
          <ThemedText style={styles.sectionLabel}>🕌 Kelam</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            İslam akaid ve kelam ilmine dair temel eserler
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Kelam Eserleri"
          subtitle="Tahavi Akidesi, Maturidi, Eşari, Gazali, Teftazani"
          icon="planet-outline"
          colors={['#6B3FA0', '#9C27B0']}
          onPress={() => router.push('/kelam-reader')}
          delay={1650}
          badge="5"
        />

        {/* Tasavvuf Bölümü */}
        <Animated.View entering={FadeIn.delay(1700)}>
          <ThemedText style={styles.sectionLabel}>🌙 Tasavvuf</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            İslam tasavvuf geleneğinin en önemli eserleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Tasavvuf Eserleri"
          subtitle="İhya, Mesnevi, Fütuhat, Kuşeyri Risalesi, Kimya-yı Saadet"
          icon="heart-outline"
          colors={['#1B5E20', '#388E3C']}
          onPress={() => router.push('/tasavvuf-reader')}
          delay={1750}
          badge="6"
        />

        {/* İslam Düşüncesi Bölümü */}
        <Animated.View entering={FadeIn.delay(1800)}>
          <ThemedText style={styles.sectionLabel}>💡 İslam Düşüncesi</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            İslam felsefesi, tarih ve düşünce geleneğinin temel eserleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="İslam Düşünce Eserleri"
          subtitle="Mukaddime, Tehafüt, Milel ve Nihal, Munkız, Taberi Tarihi"
          icon="bulb-outline"
          colors={['#37474F', '#607D8B']}
          onPress={() => router.push({ pathname: '/book-detail', params: { category: 'İslam Düşüncesi' } })}
          delay={1850}
          badge="6"
        />

        {/* Siyer Bölümü */}
        <Animated.View entering={FadeIn.delay(1900)}>
          <ThemedText style={styles.sectionLabel}>🕋 Siyer</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Hz. Peygamber'in hayatı ve şemaili üzerine temel eserler
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Siyer Eserleri"
          subtitle="Hz. Peygamber'in hayatı • Kronolojik siyer"
          icon="star-outline"
          colors={['#BF360C', '#E64A19']}
          onPress={() => router.push('/siyer-reader')}
          delay={1950}
          badge="50+"
        />

        {/* Sahabe Bölümü */}
        <Animated.View entering={FadeIn.delay(2000)}>
          <ThemedText style={styles.sectionLabel}>⭐ Sahabe-i Kiram</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Hz. Peygamber'in seçkin arkadaşları, hayatları ve hizmetleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Sahabe Biyografileri"
          subtitle="Aşere-i Mübeşşere, Ehli Beyt, Ensâr, Muhacirler"
          icon="people-outline"
          colors={['#00695C', '#00897B']}
          onPress={() => router.push('/sahabe-reader')}
          delay={2050}
          badge="40+"
        />

        {/* Dua Bölümü */}
        <Animated.View entering={FadeIn.delay(2100)}>
          <ThemedText style={styles.sectionLabel}>🤲 Dua & Zikir</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Kur'an ve Sünnet'ten dualar, sabah-akşam zikirleri
          </ThemedText>
        </Animated.View>

        <BookCard
          title="Dua Hazinesi"
          subtitle="Arapça metin, okunuş, anlam ve kaynak bilgisi"
          icon="hand-left-outline"
          colors={['#2E7D32', '#43A047']}
          onPress={() => router.push('/dua-reader')}
          delay={2150}
          badge="120+"
        />

        {/* İlmihal Bölümü */}
        <Animated.View entering={FadeIn.delay(2000)}>
          <ThemedText style={styles.sectionLabel}>🎓 İlmihal</ThemedText>
          <ThemedText style={styles.sectionDesc}>
            Temel ibadet ve günlük dini pratikler için kapsamlı ilmihal kaynakları
          </ThemedText>
        </Animated.View>

        <BookCard
          title="İlmihal Kaynakları"
          subtitle="Diyanet İlmihali, Mülteka'l-Ebhur"
          icon="school-outline"
          colors={['#4A148C', '#7B1FA2']}
          onPress={() => router.push({ pathname: '/book-detail', params: { category: 'İlmihal' } })}
          delay={2050}
          badge="2"
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(10,123,76,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sectionLabel: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 6,
  },
  sectionDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  bookCard: {
    marginBottom: 14,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  bookGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    minHeight: 90,
  },
  bookIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  bookSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 17,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: 'white',
  },
});
