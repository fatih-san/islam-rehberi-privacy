import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator, FlatList, ScrollView, StatusBar, StyleSheet, TextInput,
    TouchableOpacity, View,
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import {
    getHadithBookAsync, getHadithsBySection, searchInBook,
    type HadithBookData, type HadithEntry,
} from '@/data/hadith/hadithIndex';

type ViewMode = 'sections' | 'hadiths' | 'detail';

export default function FiqhReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('sections');
  const [selectedSection, setSelectedSection] = useState<number>(0);
  const [selectedHadith, setSelectedHadith] = useState<HadithEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [muwatta, setMuwatta] = useState<HadithBookData | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  // El-Muvattâ verisini async yükle
  useEffect(() => {
    (async () => {
      const book = await getHadithBookAsync('malik');
      setMuwatta(book);
      setLoading(false);
    })();
  }, []);

  // Bölüm listesi
  const sectionList = useMemo(() => {
    if (!muwatta) return [];
    return Object.entries(muwatta.sections)
      .map(([num, name]) => {
        const sNum = parseInt(num, 10);
        const count = muwatta.hadiths.filter(h => h.b === sNum).length;
        return { num: sNum, name, count };
      })
      .filter(s => s.count > 0)
      .sort((a, b) => a.num - b.num);
  }, [muwatta]);

  // Seçili bölümdeki hadisler
  const sectionHadiths = useMemo(() => {
    if (!selectedSection) return [];
    return getHadithsBySection('malik', selectedSection);
  }, [selectedSection]);

  // Arama
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchInBook('malik', searchQuery.trim(), 100);
  }, [searchQuery]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') {
      setViewMode(searchQuery ? 'sections' : 'hadiths');
      setSelectedHadith(null);
    } else if (viewMode === 'hadiths') {
      setViewMode('sections');
      setSelectedSection(0);
    } else {
      router.back();
    }
  }, [viewMode, searchQuery]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#1A6B8A" />
          <ThemedText style={{ marginTop: 12, color: '#666' }}>El-Muvattâ yükleniyor...</ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  if (!muwatta) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
          <Ionicons name="alert-circle-outline" size={48} color="#B8860B" />
          <ThemedText style={{ marginTop: 12, color: '#333', fontSize: 16, fontWeight: '700', textAlign: 'center' }}>
            El-Muvattâ yüklenemedi
          </ThemedText>
          <ThemedText style={{ marginTop: 8, color: '#666', fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
            Veri dosyası okunamadı. Lütfen uygulamayı kapatıp yeniden açın.
          </ThemedText>
          <TouchableOpacity
            style={{ marginTop: 20, backgroundColor: '#8B5E3C', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 8 }}
            onPress={() => router.back()}
          >
            <ThemedText style={{ color: 'white', fontWeight: '700' }}>Geri Dön</ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ====== 1. BÖLÜM LİSTESİ ======
  if (viewMode === 'sections') {
    const isSearching = searchQuery.trim().length > 0;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#8B5E3C" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>El-Muvattâ</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#8B5E3C', '#B8860B']} style={styles.bookBanner}>
            <ThemedText style={styles.bannerTitle}>📖 {muwatta.name}</ThemedText>
            <ThemedText style={styles.bannerAuthor}>{muwatta.author} ({muwatta.years})</ThemedText>
            <ThemedText style={styles.bannerDesc}>
              {muwatta.description}{'\n'}
              {muwatta.totalHadiths.toLocaleString('tr-TR')} rivayet • {sectionList.length} bölüm
            </ThemedText>
          </LinearGradient>
        </Animated.View>

        {/* Arama */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Rivayette ara..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          ) : null}
        </View>

        {isSearching ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item, i) => `sr-${item.n}-${i}`}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            ListHeaderComponent={
              <ThemedText style={styles.searchCount}>
                {searchResults.length} sonuç bulundu
              </ThemedText>
            }
            ListEmptyComponent={
              <ThemedText style={styles.emptyText}>Sonuç bulunamadı</ThemedText>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.hadithCard}
                onPress={() => { setSelectedHadith(item); setViewMode('detail'); }}
              >
                <ThemedText style={styles.hadithNum}>Rivayet #{item.n}</ThemedText>
                <ThemedText style={styles.hadithPreview} numberOfLines={3}>
                  {item.tr || item.ar}
                </ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList
            data={sectionList}
            keyExtractor={item => `sec-${item.num}`}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInUp.delay(index * 30).duration(200)}>
                <TouchableOpacity
                  style={styles.sectionItem}
                  onPress={() => { setSelectedSection(item.num); setViewMode('hadiths'); }}
                >
                  <View style={styles.sectionNum}>
                    <ThemedText style={styles.sectionNumText}>{item.num}</ThemedText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={styles.sectionName}>{item.name}</ThemedText>
                    <ThemedText style={styles.sectionCount}>{item.count} rivayet</ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#CCC" />
                </TouchableOpacity>
              </Animated.View>
            )}
          />
        )}
      </SafeAreaView>
    );
  }

  // ====== 2. RİVAYET LİSTESİ ======
  if (viewMode === 'hadiths') {
    const secName = muwatta.sections[String(selectedSection)] || `Bölüm ${selectedSection}`;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#8B5E3C" />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={styles.headerTitle} numberOfLines={1}>{secName}</ThemedText>
            <ThemedText style={styles.headerSub}>
              {sectionHadiths.length} rivayet
            </ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={sectionHadiths}
          keyExtractor={(item, i) => `h-${item.n}-${i}`}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.hadithCard}
              onPress={() => { setSelectedHadith(item); setViewMode('detail'); }}
            >
              <ThemedText style={[styles.hadithNum, { color: '#8B5E3C' }]}>
                #{item.n}
              </ThemedText>
              {item.tr ? (
                <ThemedText style={styles.hadithPreview} numberOfLines={3}>
                  {item.tr}
                </ThemedText>
              ) : (
                <ThemedText style={styles.hadithArabicPreview} numberOfLines={2}>
                  {item.ar}
                </ThemedText>
              )}
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    );
  }

  // ====== 3. RİVAYET DETAYI ======
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color="#8B5E3C" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Rivayet #{selectedHadith?.n}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={styles.detailCard}>
          <LinearGradient colors={['#8B5E3C', '#B8860B']} style={styles.detailHeader}>
            <ThemedText style={styles.detailBookName}>{muwatta.name}</ThemedText>
            <ThemedText style={styles.detailHadithNum}>
              Rivayet No: {selectedHadith?.n}
              {selectedHadith?.b ? ` • Bölüm: ${selectedHadith.b}` : ''}
            </ThemedText>
          </LinearGradient>

          <View style={styles.detailBody}>
            {selectedHadith?.ar ? (
              <>
                <ThemedText style={styles.detailLabel}>Arapça Metin</ThemedText>
                <ThemedText style={styles.detailArabic}>{selectedHadith.ar}</ThemedText>
                <View style={styles.divider} />
              </>
            ) : null}

            {selectedHadith?.tr ? (
              <>
                <ThemedText style={styles.detailLabel}>Türkçe Meali</ThemedText>
                <ThemedText style={styles.detailTurkish}>{selectedHadith.tr}</ThemedText>
              </>
            ) : null}
          </View>
        </View>

        <View style={styles.sourceNote}>
          <Ionicons name="information-circle" size={16} color="#8B5E3C" />
          <ThemedText style={styles.sourceNoteText}>
            Kaynak: El-Muvattâ, İmam Mâlik bin Enes (711-795). İslam tarihinin ilk tedvin edilmiş fıkıh ve hadis kitabıdır.
          </ThemedText>
        </View>
      </ScrollView>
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
    backgroundColor: 'rgba(139,94,60,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  headerSub: { fontSize: 12, color: '#888' },
  bookBanner: {
    marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16,
  },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 4 },
  bannerAuthor: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginBottom: 10 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 19 },
  // Search
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  // Section list
  sectionItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  sectionNum: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(139,94,60,0.1)', alignItems: 'center', justifyContent: 'center',
    marginRight: 14,
  },
  sectionNumText: { fontSize: 13, fontWeight: '700', color: '#8B5E3C' },
  sectionName: { fontSize: 15, fontWeight: '500', color: '#1A1A2E' },
  sectionCount: { fontSize: 11, color: '#AAA', marginTop: 2 },
  // Hadith card
  hadithCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  hadithNum: { fontSize: 12, fontWeight: '700', color: '#8B5E3C', marginBottom: 6 },
  hadithPreview: { fontSize: 14, color: '#333', lineHeight: 22 },
  hadithArabicPreview: { fontSize: 16, color: '#333', lineHeight: 28, textAlign: 'right' },
  // Detail
  detailCard: {
    borderRadius: 16, overflow: 'hidden',
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12, shadowRadius: 6,
  },
  detailHeader: { padding: 20, alignItems: 'center' },
  detailBookName: { fontSize: 16, fontWeight: '700', color: 'white' },
  detailHadithNum: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  detailBody: { backgroundColor: 'white', padding: 20 },
  detailLabel: { fontSize: 12, fontWeight: '700', color: '#999', marginBottom: 8, textTransform: 'uppercase' },
  detailArabic: { fontSize: 20, color: '#1A1A2E', textAlign: 'right', lineHeight: 36, marginBottom: 4 },
  detailTurkish: { fontSize: 16, color: '#333', lineHeight: 28 },
  divider: { height: 1, backgroundColor: '#E8E8E8', marginVertical: 16 },
  sourceNote: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    marginTop: 16, padding: 14, backgroundColor: 'rgba(139,94,60,0.08)', borderRadius: 12,
  },
  sourceNoteText: { flex: 1, fontSize: 12, color: '#8B5E3C', lineHeight: 18 },
});
