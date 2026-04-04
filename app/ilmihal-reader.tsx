import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
    FlatList, ScrollView, StatusBar, StyleSheet, TextInput,
    TouchableOpacity, View,
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import {
    encyclopediaDatabase,
    getEncyclopediaByCategory,
    searchEncyclopedia,
    type EncyclopediaEntry,
} from '@/data/encyclopediaData';

type ViewMode = 'categories' | 'entries' | 'detail';

const CATEGORIES = [
  { id: 'Akaid', title: 'Akaid (İnanç Esasları)', icon: '🕌', color: '#1B5E20' },
  { id: 'İbadet', title: 'İbadetler', icon: '🤲', color: '#0D47A1' },
  { id: 'Peygamber', title: 'Peygamberler', icon: '⭐', color: '#E65100' },
  { id: 'Ahlak', title: 'Ahlak ve Adab', icon: '💚', color: '#2E7D32' },
  { id: 'Kuran', title: 'Kur\'an-ı Kerim', icon: '📖', color: '#4A148C' },
  { id: 'Fıkıh', title: 'Fıkıh ve Hukuk', icon: '⚖️', color: '#4E342E' },
  { id: 'Dua', title: 'Dua ve Zikir', icon: '🤲', color: '#1565C0' },
  { id: 'Aile', title: 'Aile ve Toplum', icon: '👨‍👩‍👧‍👦', color: '#AD1457' },
  { id: 'Mukaddes Mekanlar', title: 'Mukaddes Mekanlar', icon: '🕋', color: '#FF6F00' },
  { id: 'Tasavvuf', title: 'Tasavvuf', icon: '🌙', color: '#6A1B9A' },
  { id: 'Toplum', title: 'Toplum ve Çevre', icon: '🌍', color: '#00695C' },
  { id: 'Muamelat', title: 'Muamelat (Ticaret)', icon: '💰', color: '#827717' },
  { id: 'Medeniyet', title: 'İslam Medeniyeti', icon: '🏛️', color: '#BF360C' },
  { id: 'İlim', title: 'İslam İlimleri', icon: '📚', color: '#006064' },
  { id: 'Tarih', title: 'İslam Tarihi', icon: '🗓️', color: '#37474F' },
  { id: 'Helal-Haram', title: 'Helal ve Haram', icon: '⛔', color: '#B71C1C' },
];

export default function IlmihalReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedEntry, setSelectedEntry] = useState<EncyclopediaEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categoryEntries = useMemo(() => {
    if (!selectedCategory) return [];
    return getEncyclopediaByCategory(selectedCategory);
  }, [selectedCategory]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchEncyclopedia(searchQuery.trim());
  }, [searchQuery]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') {
      setViewMode(searchQuery ? 'categories' : 'entries');
      setSelectedEntry(null);
    } else if (viewMode === 'entries') {
      setViewMode('categories');
      setSelectedCategory('');
    } else {
      router.back();
    }
  }, [viewMode, searchQuery]);

  // ====== 1. KATEGORİ LİSTESİ ======
  if (viewMode === 'categories') {
    const isSearching = searchQuery.trim().length > 0;
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#1B5E20" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>İlmihal</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.banner}>
            <ThemedText style={styles.bannerTitle}>📖 İslam İlmihali</ThemedText>
            <ThemedText style={styles.bannerDesc}>
              Temel İslam bilgileri, ibadetler, inanç esasları ve ahlak kuralları
              {'\n'}{encyclopediaDatabase.length} konu • {CATEGORIES.length} kategori
            </ThemedText>
          </LinearGradient>
        </Animated.View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Konu ara..."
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
            keyExtractor={item => `sr-${item.id}`}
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
                style={styles.entryCard}
                onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
              >
                <View style={[styles.categoryBadge, { backgroundColor: '#1B5E20' }]}>
                  <ThemedText style={styles.categoryBadgeText}>{item.category}</ThemedText>
                </View>
                <ThemedText style={styles.entryTitle}>{item.title}</ThemedText>
                <ThemedText style={styles.entryPreview} numberOfLines={2}>
                  {item.content}
                </ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList
            data={CATEGORIES}
            keyExtractor={item => item.id}
            numColumns={2}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 30 }}
            renderItem={({ item, index }) => {
              const count = encyclopediaDatabase.filter(e => e.category === item.id).length;
              return (
                <Animated.View entering={FadeInUp.delay(index * 50).duration(200)} style={{ flex: 1, padding: 4 }}>
                  <TouchableOpacity
                    style={styles.categoryCard}
                    onPress={() => { setSelectedCategory(item.id); setViewMode('entries'); }}
                  >
                    <LinearGradient colors={[item.color, item.color + 'CC']} style={styles.categoryGradient}>
                      <ThemedText style={styles.categoryIcon}>{item.icon}</ThemedText>
                      <ThemedText style={styles.categoryTitle}>{item.title}</ThemedText>
                      <ThemedText style={styles.categoryCount}>{count} konu</ThemedText>
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>
              );
            }}
          />
        )}
      </SafeAreaView>
    );
  }

  // ====== 2. KONU LİSTESİ ======
  if (viewMode === 'entries') {
    const catInfo = CATEGORIES.find(c => c.id === selectedCategory);
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#1B5E20" />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={styles.headerTitle}>{catInfo?.title || selectedCategory}</ThemedText>
            <ThemedText style={styles.headerSub}>{categoryEntries.length} konu</ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={categoryEntries}
          keyExtractor={item => `e-${item.id}`}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(index * 40).duration(200)}>
              <TouchableOpacity
                style={styles.entryCard}
                onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
              >
                <ThemedText style={styles.entryTitle}>{item.title}</ThemedText>
                <ThemedText style={styles.entryPreview} numberOfLines={2}>
                  {item.content}
                </ThemedText>
                <View style={styles.keywordsRow}>
                  {item.keywords.slice(0, 3).map(k => (
                    <View key={k} style={styles.keywordChip}>
                      <ThemedText style={styles.keywordText}>{k}</ThemedText>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            </Animated.View>
          )}
        />
      </SafeAreaView>
    );
  }

  // ====== 3. KONU DETAYI ======
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color="#1B5E20" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle} numberOfLines={1}>{selectedEntry?.title}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={styles.detailCard}>
          <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.detailHeader}>
            <ThemedText style={styles.detailTitle}>{selectedEntry?.title}</ThemedText>
            <ThemedText style={styles.detailCategory}>{selectedEntry?.category}</ThemedText>
          </LinearGradient>

          <View style={styles.detailBody}>
            <ThemedText style={styles.detailContent}>{selectedEntry?.content}</ThemedText>
          </View>
        </View>

        {selectedEntry?.relatedTopics && selectedEntry.relatedTopics.length > 0 && (
          <View style={styles.relatedSection}>
            <ThemedText style={styles.relatedTitle}>İlgili Konular</ThemedText>
            <View style={styles.relatedRow}>
              {selectedEntry.relatedTopics.map(topic => (
                <TouchableOpacity
                  key={topic}
                  style={styles.relatedChip}
                  onPress={() => {
                    const found = encyclopediaDatabase.find(e =>
                      e.title.toLowerCase() === topic.toLowerCase()
                    );
                    if (found) {
                      setSelectedEntry(found);
                    }
                  }}
                >
                  <ThemedText style={styles.relatedChipText}>{topic}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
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
    backgroundColor: 'rgba(27,94,32,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  headerSub: { fontSize: 12, color: '#888' },
  banner: {
    marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16,
  },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 8 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 19 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  categoryCard: { borderRadius: 16, overflow: 'hidden' },
  categoryGradient: {
    padding: 16, alignItems: 'center', justifyContent: 'center', minHeight: 120,
  },
  categoryIcon: { fontSize: 32, marginBottom: 8 },
  categoryTitle: { fontSize: 13, fontWeight: '700', color: 'white', textAlign: 'center' },
  categoryCount: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  entryCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05,
    shadowRadius: 4, elevation: 2,
  },
  categoryBadge: {
    alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, marginBottom: 8,
  },
  categoryBadgeText: { fontSize: 11, color: 'white', fontWeight: '600' },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 6 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  keywordsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, gap: 6 },
  keywordChip: {
    backgroundColor: 'rgba(27,94,32,0.08)', paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6,
  },
  keywordText: { fontSize: 11, color: '#1B5E20' },
  detailCard: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08,
    shadowRadius: 8, elevation: 3,
  },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white', marginBottom: 4 },
  detailCategory: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  detailBody: { padding: 20 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 24 },
  relatedSection: { marginTop: 20 },
  relatedTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginBottom: 10 },
  relatedRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  relatedChip: {
    backgroundColor: 'rgba(27,94,32,0.1)', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20,
  },
  relatedChipText: { fontSize: 13, color: '#1B5E20', fontWeight: '600' },
});
