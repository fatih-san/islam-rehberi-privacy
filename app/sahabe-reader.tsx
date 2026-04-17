import { ThemedText } from '@/components/themed-text';
import { sahabeDatabase, type SahabeEntry } from '@/data/sahabeData';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = [
  { id: 'Aşere-i Mübeşşere', title: 'Aşere-i Mübeşşere', icon: '⭐', color: '#F9A825' },
  { id: 'Öncü Sahabi', title: 'Öncü Sahabiler', icon: '🏅', color: '#1565C0' },
  { id: 'Hadis Râvisi', title: 'Hadis Râvileri', icon: '📖', color: '#2E7D32' },
  { id: 'Ümmehâtü\'l-Mü\'minîn', title: 'Peygamber Hanımları', icon: '🌹', color: '#AD1457' },
  { id: 'İlim Ehli', title: 'İlim Ehli', icon: '📚', color: '#4A148C' },
  { id: 'Kadın Sahabi', title: 'Kadın Sahabiler', icon: '🌺', color: '#C2185B' },
  { id: 'Ehli Beyt', title: 'Ehl-i Beyt', icon: '🏠', color: '#00695C' },
  { id: 'Ensâr', title: 'Ensâr', icon: '🤝', color: '#33691E' },
  { id: 'Muhacir', title: 'Muhacirler', icon: '🐪', color: '#BF360C' },
  { id: 'Komutan', title: 'Komutanlar', icon: '⚔️', color: '#D32F2F' },
];

type ViewMode = 'categories' | 'entries' | 'detail';

export default function SahabeReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<SahabeEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allEntries = useMemo(() => [...sahabeDatabase], []);

  const catEntries = useMemo(() => {
    if (!selectedCat) return [];
    return allEntries.filter(e => e.category === selectedCat);
  }, [selectedCat, allEntries]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allEntries.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.biography.toLowerCase().includes(q) ||
      e.title?.toLowerCase().includes(q) ||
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
            <Ionicons name="arrow-back" size={24} color="#00695C" />
          </TouchableOpacity>
          <ThemedText style={st.headerTitle}>Sahabe-i Kiram</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#00695C', '#00897B']} style={st.banner}>
            <ThemedText style={st.bannerTitle}>⭐ Ashab-ı Kiram</ThemedText>
            <ThemedText style={st.bannerDesc}>Hz. Peygamber'in seçkin arkadaşları{'\n'}{allEntries.length} sahabe biyografisi</ThemedText>
          </LinearGradient>
        </Animated.View>
        <View style={st.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput style={st.searchInput} placeholder="Sahabe ara..." placeholderTextColor="#999" value={searchQuery} onChangeText={setSearchQuery} />
          {searchQuery ? <TouchableOpacity onPress={() => setSearchQuery('')}><Ionicons name="close-circle" size={18} color="#999" /></TouchableOpacity> : null}
        </View>
        {isSearching ? (
          <FlatList data={searchResults} keyExtractor={i => `s-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            ListHeaderComponent={<ThemedText style={st.searchCount}>{searchResults.length} sonuç</ThemedText>}
            ListEmptyComponent={<ThemedText style={st.emptyText}>Sonuç bulunamadı</ThemedText>}
            renderItem={({ item }) => (
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <View style={[st.badge, { backgroundColor: '#00695C' }]}><ThemedText style={st.badgeTxt}>{item.category}</ThemedText></View>
                <ThemedText style={st.entryTitle}>{item.name}</ThemedText>
                <ThemedText style={st.entryExtra}>{item.title}</ThemedText>
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.biography}</ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList data={CATEGORIES} keyExtractor={i => i.id} numColumns={2} contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 30 }}
            renderItem={({ item, index }) => {
              const count = allEntries.filter(e => e.category === item.id).length;
              if (count === 0) return null;
              return (
                <Animated.View entering={FadeInUp.delay(index * 40).duration(200)} style={{ flex: 1, padding: 4 }}>
                  <TouchableOpacity style={st.catCard} onPress={() => { setSelectedCat(item.id); setViewMode('entries'); }}>
                    <LinearGradient colors={[item.color, item.color + 'CC']} style={st.catGrad}>
                      <ThemedText style={st.catIcon}>{item.icon}</ThemedText>
                      <ThemedText style={st.catTitle}>{item.title}</ThemedText>
                      <ThemedText style={st.catCount}>{count} sahabe</ThemedText>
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
          <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#00695C" /></TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={st.headerTitle}>{catInfo?.title}</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#888' }}>{catEntries.length} sahabe</ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>
        <FlatList data={catEntries} keyExtractor={i => `e-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(Math.min(index, 15) * 30).duration(200)}>
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <ThemedText style={st.entryTitle}>{item.name}</ThemedText>
                <ThemedText style={st.entryExtra}>{item.title}{item.deathYear ? ` (v. ${item.deathYear})` : ''}</ThemedText>
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.biography}</ThemedText>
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
        <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#00695C" /></TouchableOpacity>
        <ThemedText style={st.headerTitle} numberOfLines={1}>{selectedEntry?.name}</ThemedText>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={st.detailCard}>
          <LinearGradient colors={['#00695C', '#00897B']} style={st.detailHeader}>
            <ThemedText style={st.detailTitle}>{selectedEntry?.name}</ThemedText>
            <ThemedText style={st.detailCat}>{selectedEntry?.title}</ThemedText>
            <ThemedText style={st.detailCat}>{selectedEntry?.category}{selectedEntry?.deathYear ? ` • Vefat: ${selectedEntry.deathYear}` : ''}</ThemedText>
          </LinearGradient>
          <View style={{ padding: 20 }}>
            <ThemedText style={st.detailContent}>{selectedEntry?.biography}</ThemedText>
          </View>
        </View>
        {selectedEntry?.achievements && selectedEntry.achievements.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <ThemedText style={{ fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginBottom: 8 }}>Başlıca Hizmetleri</ThemedText>
            {selectedEntry.achievements.map((a, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, paddingLeft: 4 }}>
                <ThemedText style={{ fontSize: 13, color: '#00695C', fontWeight: '700', marginRight: 8 }}>•</ThemedText>
                <ThemedText style={{ fontSize: 14, color: '#444', lineHeight: 21, flex: 1 }}>{a}</ThemedText>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,105,92,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  banner: { marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 8 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 19 },
  searchBox: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12, backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  catCard: { borderRadius: 16, overflow: 'hidden' },
  catGrad: { padding: 16, alignItems: 'center', justifyContent: 'center', minHeight: 110 },
  catIcon: { fontSize: 28, marginBottom: 6 },
  catTitle: { fontSize: 12, fontWeight: '700', color: 'white', textAlign: 'center' },
  catCount: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  entryCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 6 },
  badgeTxt: { fontSize: 10, color: 'white', fontWeight: '600' },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  entryExtra: { fontSize: 12, color: '#00695C', fontWeight: '600', marginBottom: 4 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  detailCard: { backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  detailCat: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 24 },
});
