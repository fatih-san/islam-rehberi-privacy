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
    getAllHadithBooksAsync, getHadithBook,
    getHadithsBySection, searchInBook,
    type HadithBookData, type HadithEntry
} from '@/data/hadith/hadithIndex';

// Kitap görsel bilgileri
const bookDisplay: Record<string, { icon: string; color: string }> = {
  bukhari:  { icon: '📕', color: '#C62828' },
  muslim:   { icon: '📗', color: '#2E7D32' },
  tirmidhi: { icon: '📘', color: '#1565C0' },
  abudawud: { icon: '📙', color: '#E65100' },
  nasai:    { icon: '📓', color: '#6A1B9A' },
  ibnmajah: { icon: '📔', color: '#00838F' },
};

type ViewMode = 'books' | 'sections' | 'hadiths' | 'detail';

export default function HadithReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('books');
  const [selectedBookId, setSelectedBookId] = useState<string>('');
  const [selectedSection, setSelectedSection] = useState<number>(0);
  const [selectedHadith, setSelectedHadith] = useState<HadithEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [kutubSitte, setKutubSitte] = useState<HadithBookData[]>([]);
  const [loading, setLoading] = useState(true);

  // Kitapları async yükle
  useEffect(() => {
    (async () => {
      const books = await getAllHadithBooksAsync();
      setKutubSitte(books.filter(b => b.id !== 'malik'));
      setLoading(false);
    })();
  }, []);

  const selectedBook = useMemo(() => {
    return selectedBookId ? getHadithBook(selectedBookId) : undefined;
  }, [selectedBookId, kutubSitte]);

  // Bölümlerin hadis sayısını hesapla
  const sectionList = useMemo(() => {
    if (!selectedBook) return [];
    const sections = Object.entries(selectedBook.sections)
      .map(([num, name]) => {
        const sNum = parseInt(num, 10);
        const count = selectedBook.hadiths.filter(h => h.b === sNum).length;
        return { num: sNum, name, count };
      })
      .filter(s => s.count > 0)
      .sort((a, b) => a.num - b.num);
    return sections;
  }, [selectedBook]);

  // Seçili bölümdeki hadisler
  const sectionHadiths = useMemo(() => {
    if (!selectedBookId || !selectedSection) return [];
    return getHadithsBySection(selectedBookId, selectedSection);
  }, [selectedBookId, selectedSection]);

  // Arama sonuçları
  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || !selectedBookId) return [];
    return searchInBook(selectedBookId, searchQuery.trim(), 100);
  }, [selectedBookId, searchQuery]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') {
      setViewMode(searchQuery ? 'sections' : 'hadiths');
      setSelectedHadith(null);
    } else if (viewMode === 'hadiths') {
      setViewMode('sections');
      setSelectedSection(0);
    } else if (viewMode === 'sections') {
      setViewMode('books');
      setSelectedBookId('');
      setSearchQuery('');
    } else {
      router.back();
    }
  }, [viewMode, searchQuery]);

  const display = selectedBookId ? bookDisplay[selectedBookId] : undefined;

  // ====== 1. KİTAP LİSTESİ ======
  if (viewMode === 'books') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#1A6B8A" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Kütüb-i Sitte</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)} style={styles.introCard}>
          <ThemedText style={styles.introTitle}>📚 Kütüb-i Sitte</ThemedText>
          <ThemedText style={styles.introText}>
            İslam'ın en güvenilir altı hadis kitabı. Hz. Peygamber'in (s.a.v.) sözlerini,
            fiillerini ve tasviplerini derleyen en muteber kaynaklar.{!loading && ` Toplam ${kutubSitte.reduce((s, b) => s + b.totalHadiths, 0).toLocaleString('tr-TR')} hadis.`}
          </ThemedText>
        </Animated.View>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#1A6B8A" />
            <ThemedText style={{ marginTop: 12, color: '#666' }}>Hadis verileri yükleniyor...</ThemedText>
          </View>
        ) : kutubSitte.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
            <Ionicons name="alert-circle-outline" size={48} color="#1A6B8A" />
            <ThemedText style={{ marginTop: 12, color: '#333', fontSize: 16, fontWeight: '700', textAlign: 'center' }}>
              Hadis verileri yüklenemedi
            </ThemedText>
            <ThemedText style={{ marginTop: 8, color: '#666', fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
              Veri dosyaları okunamadı. Lütfen uygulamayı kapatıp yeniden açın.
            </ThemedText>
          </View>
        ) : (
        <FlatList
          data={kutubSitte}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            const d = bookDisplay[item.id] || { icon: '📖', color: '#333' };
            return (
              <Animated.View entering={FadeInUp.delay(200 + index * 80)}>
                <TouchableOpacity
                  style={styles.bookItem}
                  onPress={() => { setSelectedBookId(item.id); setViewMode('sections'); }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.bookIcon, { backgroundColor: d.color + '15' }]}>
                    <ThemedText style={{ fontSize: 28 }}>{d.icon}</ThemedText>
                  </View>
                  <View style={styles.bookInfo}>
                    <ThemedText style={[styles.bookName, { color: d.color }]}>{item.name}</ThemedText>
                    <ThemedText style={styles.bookAuthor}>{item.author} ({item.years})</ThemedText>
                    <ThemedText style={styles.bookStats}>
                      {item.totalHadiths.toLocaleString('tr-TR')} hadis • {Object.keys(item.sections).length} bölüm
                    </ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#CCC" />
                </TouchableOpacity>
              </Animated.View>
            );
          }}
        />
        )}
      </SafeAreaView>
    );
  }

  // ====== 2. BÖLÜM LİSTESİ + ARAMA ======
  if (viewMode === 'sections' && selectedBook) {
    const isSearching = searchQuery.trim().length > 0;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color={display?.color || '#1A6B8A'} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={styles.headerTitle}>{selectedBook.name}</ThemedText>
            <ThemedText style={styles.headerSub}>
              {selectedBook.totalHadiths.toLocaleString('tr-TR')} hadis
            </ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Arama */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Hadis ara..."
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

        {/* Arama sonuçları */}
        {isSearching ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item, i) => `search-${item.n}-${i}`}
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
                <ThemedText style={styles.hadithNum}>Hadis #{item.n}</ThemedText>
                <ThemedText style={styles.hadithPreview} numberOfLines={3}>
                  {item.tr || item.ar}
                </ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          /* Bölüm listesi */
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
                  <View style={[styles.sectionNum, { backgroundColor: (display?.color || '#1A6B8A') + '15' }]}>
                    <ThemedText style={[styles.sectionNumText, { color: display?.color || '#1A6B8A' }]}>
                      {item.num}
                    </ThemedText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={styles.sectionName}>{item.name}</ThemedText>
                    <ThemedText style={styles.sectionCount}>{item.count} hadis</ThemedText>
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

  // ====== 3. HADİS LİSTESİ ======
  if (viewMode === 'hadiths' && selectedBook) {
    const secName = selectedBook.sections[String(selectedSection)] || `Bölüm ${selectedSection}`;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color={display?.color || '#1A6B8A'} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={styles.headerTitle} numberOfLines={1}>{secName}</ThemedText>
            <ThemedText style={styles.headerSub}>
              {sectionHadiths.length} hadis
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
              <View style={styles.hadithCardHeader}>
                <ThemedText style={[styles.hadithNum, { color: display?.color }]}>
                  #{item.n}
                </ThemedText>
                {item.g ? (
                  <View style={styles.gradeBadge}>
                    <ThemedText style={styles.gradeText}>
                      {item.g.split('|')[0]?.split(':')[1] || ''}
                    </ThemedText>
                  </View>
                ) : null}
              </View>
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

  // ====== 4. HADİS DETAYI ======
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color={display?.color || '#1A6B8A'} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Hadis #{selectedHadith?.n}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={styles.detailCard}>
          <LinearGradient
            colors={[display?.color || '#1A6B8A', (display?.color || '#1A6B8A') + 'CC']}
            style={styles.detailHeader}
          >
            <ThemedText style={styles.detailBookName}>{selectedBook?.name}</ThemedText>
            <ThemedText style={styles.detailHadithNum}>
              Hadis No: {selectedHadith?.n}
              {selectedHadith?.b ? ` • Bölüm: ${selectedHadith.b}` : ''}
            </ThemedText>
            {selectedHadith?.g ? (
              <View style={styles.detailGradeBadge}>
                <ThemedText style={styles.detailGradeText}>
                  {selectedHadith.g.split('|').map(g => g.split(':')[1]).filter(Boolean).join(', ')}
                </ThemedText>
              </View>
            ) : null}
          </LinearGradient>

          <View style={styles.detailBody}>
            {/* Arapça metin */}
            {selectedHadith?.ar ? (
              <>
                <ThemedText style={styles.detailLabel}>Arapça Metin</ThemedText>
                <ThemedText style={styles.detailArabic}>{selectedHadith.ar}</ThemedText>
                <View style={styles.divider} />
              </>
            ) : null}

            {/* Türkçe metin */}
            {selectedHadith?.tr ? (
              <>
                <ThemedText style={styles.detailLabel}>Türkçe Meali</ThemedText>
                <ThemedText style={styles.detailTurkish}>{selectedHadith.tr}</ThemedText>
              </>
            ) : null}
          </View>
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
    backgroundColor: 'rgba(26,107,138,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  headerSub: { fontSize: 12, color: '#666' },
  introCard: {
    marginHorizontal: 16, marginBottom: 16, padding: 16,
    backgroundColor: '#E8F4FD', borderRadius: 14,
  },
  introTitle: { fontSize: 16, fontWeight: '700', color: '#1A6B8A', marginBottom: 6 },
  introText: { fontSize: 13, color: '#555', lineHeight: 20 },
  bookItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  bookIcon: {
    width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  bookInfo: { flex: 1 },
  bookName: { fontSize: 16, fontWeight: '700' },
  bookAuthor: { fontSize: 12, color: '#888', marginTop: 2 },
  bookStats: { fontSize: 11, color: '#AAA', marginTop: 3 },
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
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  sectionNumText: { fontSize: 13, fontWeight: '700' },
  sectionName: { fontSize: 15, fontWeight: '500', color: '#1A1A2E' },
  sectionCount: { fontSize: 11, color: '#AAA', marginTop: 2 },
  // Hadith list
  hadithCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  hadithCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  hadithNum: { fontSize: 12, fontWeight: '700', color: '#1A6B8A' },
  hadithPreview: { fontSize: 14, color: '#333', lineHeight: 22 },
  hadithArabicPreview: { fontSize: 16, color: '#333', lineHeight: 28, textAlign: 'right' },
  gradeBadge: { backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  gradeText: { fontSize: 10, fontWeight: '600', color: '#2E7D32' },
  // Detail
  detailCard: {
    borderRadius: 16, overflow: 'hidden',
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12, shadowRadius: 6,
  },
  detailHeader: { padding: 20, alignItems: 'center' },
  detailBookName: { fontSize: 16, fontWeight: '700', color: 'white' },
  detailHadithNum: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  detailGradeBadge: {
    marginTop: 8, backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8,
  },
  detailGradeText: { fontSize: 12, color: 'white', fontWeight: '600' },
  detailBody: { backgroundColor: 'white', padding: 20 },
  detailLabel: { fontSize: 12, fontWeight: '700', color: '#999', marginBottom: 8, textTransform: 'uppercase' },
  detailArabic: { fontSize: 20, color: '#1A1A2E', textAlign: 'right', lineHeight: 36, marginBottom: 4 },
  detailTurkish: { fontSize: 16, color: '#333', lineHeight: 28 },
  divider: { height: 1, backgroundColor: '#E8E8E8', marginVertical: 16 },
});
