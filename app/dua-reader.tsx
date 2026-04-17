import { ThemedText } from '@/components/themed-text';
import { duaDatabase, type DuaEntry } from '@/data/duaData';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = [
  { id: 'Sabah-Akşam', title: 'Sabah & Akşam', icon: '🌅', color: '#FF6F00' },
  { id: 'Namaz', title: 'Namaz Duaları', icon: '🕌', color: '#2E7D32' },
  { id: 'Günlük', title: 'Günlük Dualar', icon: '☀️', color: '#1565C0' },
  { id: 'Yolculuk', title: 'Yolculuk', icon: '✈️', color: '#00695C' },
  { id: 'Şifa', title: 'Şifa Duaları', icon: '💚', color: '#4A148C' },
  { id: 'Sıkıntı', title: 'Sıkıntı & Keder', icon: '🤲', color: '#BF360C' },
  { id: 'Yemek', title: 'Yemek Duaları', icon: '🍽️', color: '#795548' },
  { id: 'Uyku', title: 'Uyku Duaları', icon: '🌙', color: '#37474F' },
  { id: 'İstiğfar', title: 'İstiğfar & Tövbe', icon: '💧', color: '#0D47A1' },
  { id: 'Bereket', title: 'Bereket & Rızık', icon: '🌾', color: '#33691E' },
  { id: 'Zikir', title: 'Zikirler', icon: '📿', color: '#AD1457' },
  { id: 'Genel', title: 'Genel Dualar', icon: '🤲', color: '#546E7A' },
];

type ViewMode = 'categories' | 'entries' | 'detail';

export default function DuaReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<DuaEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allEntries = useMemo(() => [...duaDatabase], []);

  const catEntries = useMemo(() => {
    if (!selectedCat) return [];
    return allEntries.filter(e => e.category === selectedCat);
  }, [selectedCat, allEntries]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allEntries.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.meaning.toLowerCase().includes(q) ||
      e.transliteration.toLowerCase().includes(q) ||
      e.keywords.some(k => k.includes(q))
    ).slice(0, 40);
  }, [searchQuery, allEntries]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') { setViewMode(searchQuery ? 'categories' : 'entries'); setSelectedEntry(null); }
    else if (viewMode === 'entries') { setViewMode('categories'); setSelectedCat(''); }
    else router.back();
  }, [viewMode, searchQuery]);

  if (viewMode === 'categories') {
    const isSearching = searchQuery.trim().length > 0;
    return (
      <SafeAreaView style={st.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={st.header}>
          <TouchableOpacity style={st.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#2E7D32" />
          </TouchableOpacity>
          <ThemedText style={st.headerTitle}>Dua & Zikir</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#2E7D32', '#43A047']} style={st.banner}>
            <ThemedText style={st.bannerTitle}>🤲 Dua Hazinesi</ThemedText>
            <ThemedText style={st.bannerDesc}>Kur'an ve Sünnet'ten dualar{'\n'}{allEntries.length} dua ve zikir</ThemedText>
          </LinearGradient>
        </Animated.View>
        <View style={st.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput style={st.searchInput} placeholder="Dua ara..." placeholderTextColor="#999" value={searchQuery} onChangeText={setSearchQuery} />
          {searchQuery ? <TouchableOpacity onPress={() => setSearchQuery('')}><Ionicons name="close-circle" size={18} color="#999" /></TouchableOpacity> : null}
        </View>
        {isSearching ? (
          <FlatList data={searchResults} keyExtractor={i => `s-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            ListHeaderComponent={<ThemedText style={st.searchCount}>{searchResults.length} sonuç</ThemedText>}
            ListEmptyComponent={<ThemedText style={st.emptyText}>Sonuç bulunamadı</ThemedText>}
            renderItem={({ item }) => (
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <View style={[st.badge, { backgroundColor: '#2E7D32' }]}><ThemedText style={st.badgeTxt}>{item.category}</ThemedText></View>
                <ThemedText style={st.entryTitle}>{item.title}</ThemedText>
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.meaning}</ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList data={CATEGORIES} keyExtractor={i => i.id} numColumns={3} contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 30 }}
            renderItem={({ item, index }) => {
              const count = allEntries.filter(e => e.category === item.id).length;
              if (count === 0) return null;
              return (
                <Animated.View entering={FadeInUp.delay(index * 40).duration(200)} style={{ flex: 1, padding: 4 }}>
                  <TouchableOpacity style={st.catCard} onPress={() => { setSelectedCat(item.id); setViewMode('entries'); }}>
                    <LinearGradient colors={[item.color, item.color + 'CC']} style={st.catGrad}>
                      <ThemedText style={st.catIcon}>{item.icon}</ThemedText>
                      <ThemedText style={st.catTitle}>{item.title}</ThemedText>
                      <ThemedText style={st.catCount}>{count}</ThemedText>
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

  if (viewMode === 'entries') {
    const catInfo = CATEGORIES.find(c => c.id === selectedCat);
    return (
      <SafeAreaView style={st.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={st.header}>
          <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#2E7D32" /></TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={st.headerTitle}>{catInfo?.title}</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#888' }}>{catEntries.length} dua</ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>
        <FlatList data={catEntries} keyExtractor={i => `e-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(Math.min(index, 15) * 30).duration(200)}>
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <ThemedText style={st.entryTitle}>{item.title}</ThemedText>
                {item.arabic && <ThemedText style={st.arabicPreview} numberOfLines={1}>{item.arabic}</ThemedText>}
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.meaning}</ThemedText>
              </TouchableOpacity>
            </Animated.View>
          )}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={st.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={st.header}>
        <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#2E7D32" /></TouchableOpacity>
        <ThemedText style={st.headerTitle} numberOfLines={1}>{selectedEntry?.title}</ThemedText>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={st.detailCard}>
          <LinearGradient colors={['#2E7D32', '#43A047']} style={st.detailHeader}>
            <ThemedText style={st.detailTitle}>{selectedEntry?.title}</ThemedText>
            <ThemedText style={st.detailCat}>{selectedEntry?.category}{selectedEntry?.source ? ` • ${selectedEntry.source}` : ''}</ThemedText>
          </LinearGradient>
          <View style={{ padding: 20 }}>
            {selectedEntry?.arabic && (
              <View style={{ marginBottom: 20, backgroundColor: 'rgba(46,125,50,0.05)', padding: 16, borderRadius: 12 }}>
                <ThemedText style={{ fontSize: 12, fontWeight: '600', color: '#2E7D32', marginBottom: 8 }}>Arapça</ThemedText>
                <ThemedText style={st.arabicText}>{selectedEntry.arabic}</ThemedText>
              </View>
            )}
            {selectedEntry?.transliteration && (
              <View style={{ marginBottom: 20 }}>
                <ThemedText style={{ fontSize: 12, fontWeight: '600', color: '#2E7D32', marginBottom: 4 }}>Okunuşu</ThemedText>
                <ThemedText style={st.translitText}>{selectedEntry.transliteration}</ThemedText>
              </View>
            )}
            <View style={{ marginBottom: 16 }}>
              <ThemedText style={{ fontSize: 12, fontWeight: '600', color: '#2E7D32', marginBottom: 4 }}>Anlamı</ThemedText>
              <ThemedText style={st.detailContent}>{selectedEntry?.meaning}</ThemedText>
            </View>
            {(selectedEntry?.when || selectedEntry?.repetition) && (
              <View style={{ backgroundColor: '#F5F5F5', padding: 14, borderRadius: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
                {selectedEntry.when && (
                  <View style={{ flex: 1, minWidth: 120 }}>
                    <ThemedText style={{ fontSize: 11, color: '#888', fontWeight: '600' }}>Ne Zaman?</ThemedText>
                    <ThemedText style={{ fontSize: 13, color: '#333', marginTop: 2 }}>{selectedEntry.when}</ThemedText>
                  </View>
                )}
                {selectedEntry.repetition && (
                  <View style={{ minWidth: 80 }}>
                    <ThemedText style={{ fontSize: 11, color: '#888', fontWeight: '600' }}>Tekrar</ThemedText>
                    <ThemedText style={{ fontSize: 13, color: '#333', marginTop: 2 }}>{selectedEntry.repetition}</ThemedText>
                  </View>
                )}
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(46,125,50,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  banner: { marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 8 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 19 },
  searchBox: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12, backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  catCard: { borderRadius: 16, overflow: 'hidden' },
  catGrad: { padding: 14, alignItems: 'center', justifyContent: 'center', minHeight: 95 },
  catIcon: { fontSize: 26, marginBottom: 4 },
  catTitle: { fontSize: 11, fontWeight: '700', color: 'white', textAlign: 'center' },
  catCount: { fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  entryCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 6 },
  badgeTxt: { fontSize: 10, color: 'white', fontWeight: '600' },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  arabicPreview: { fontSize: 16, color: '#2E7D32', textAlign: 'right', fontFamily: 'System', marginBottom: 6 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  detailCard: { backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  detailCat: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  arabicText: { fontSize: 22, color: '#1A1A2E', textAlign: 'right', lineHeight: 36, fontFamily: 'System' },
  translitText: { fontSize: 15, color: '#555', fontStyle: 'italic', lineHeight: 24 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 24 },
});
