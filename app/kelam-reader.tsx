import { ThemedText } from '@/components/themed-text';
import { kelamDatabase, type KelamEntry } from '@/data/kelamData';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const SOURCES = [
  { id: 'Tahavi Akidesi', title: 'Tahâvî Akîdesi', icon: '📋', color: '#1565C0', author: 'İmam Tahâvî' },
  { id: 'Maturidi - Kitabü\'t Tevhid', title: 'Kitâbü\'t-Tevhîd', icon: '📖', color: '#2E7D32', author: 'İmam Mâtürîdî' },
  { id: 'Eş\'arî - el-İbane', title: 'el-İbâne', icon: '📜', color: '#E65100', author: 'İmam Eş\'arî' },
  { id: 'Gazali - el-İktisad fi\'l-İtikad', title: 'el-İktisâd fi\'l-İ\'tikâd', icon: '⚖️', color: '#4A148C', author: 'İmam Gazâlî' },
  { id: 'Teftazani - Şerhu\'l-Akaid', title: 'Şerhu\'l-Akâid', icon: '🔖', color: '#BF360C', author: 'İmam Teftâzânî' },
];

type ViewMode = 'sources' | 'entries' | 'detail';

export default function KelamReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('sources');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<KelamEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allEntries = useMemo(() => [...kelamDatabase], []);

  const sourceEntries = useMemo(() => {
    if (!selectedSource) return [];
    return allEntries.filter(e => e.source === selectedSource);
  }, [selectedSource, allEntries]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allEntries.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.content.toLowerCase().includes(q) ||
      e.keywords.some(k => k.includes(q))
    ).slice(0, 40);
  }, [searchQuery, allEntries]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') { setViewMode(searchQuery ? 'sources' : 'entries'); setSelectedEntry(null); }
    else if (viewMode === 'entries') { setViewMode('sources'); setSelectedSource(''); }
    else router.back();
  }, [viewMode, searchQuery]);

  if (viewMode === 'sources') {
    const isSearching = searchQuery.trim().length > 0;
    return (
      <SafeAreaView style={st.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={st.header}>
          <TouchableOpacity style={st.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#1565C0" />
          </TouchableOpacity>
          <ThemedText style={st.headerTitle}>Kelam İlmi</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#1565C0', '#1976D2']} style={st.banner}>
            <ThemedText style={st.bannerTitle}>🔷 İslam Akâidi</ThemedText>
            <ThemedText style={st.bannerDesc}>Ehl-i Sünnet inanç esasları{'\n'}{allEntries.length} konu</ThemedText>
          </LinearGradient>
        </Animated.View>
        <View style={st.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput style={st.searchInput} placeholder="Akaid konusu ara..." placeholderTextColor="#999" value={searchQuery} onChangeText={setSearchQuery} />
          {searchQuery ? <TouchableOpacity onPress={() => setSearchQuery('')}><Ionicons name="close-circle" size={18} color="#999" /></TouchableOpacity> : null}
        </View>
        {isSearching ? (
          <FlatList data={searchResults} keyExtractor={i => `s-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            ListHeaderComponent={<ThemedText style={st.searchCount}>{searchResults.length} sonuç</ThemedText>}
            ListEmptyComponent={<ThemedText style={st.emptyText}>Sonuç bulunamadı</ThemedText>}
            renderItem={({ item }) => (
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <View style={[st.badge, { backgroundColor: '#1565C0' }]}><ThemedText style={st.badgeTxt}>{item.source}</ThemedText></View>
                <ThemedText style={st.entryTitle}>{item.title}</ThemedText>
                <ThemedText style={st.entryExtra}>{item.category}</ThemedText>
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.content}</ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList data={SOURCES} keyExtractor={i => i.id} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            renderItem={({ item, index }) => {
              const count = allEntries.filter(e => e.source === item.id).length;
              if (count === 0) return null;
              return (
                <Animated.View entering={FadeInUp.delay(index * 60).duration(250)}>
                  <TouchableOpacity style={st.sourceCard} onPress={() => { setSelectedSource(item.id); setViewMode('entries'); }}>
                    <LinearGradient colors={[item.color, item.color + 'CC']} style={st.sourceGrad}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <ThemedText style={{ fontSize: 36, marginRight: 16 }}>{item.icon}</ThemedText>
                        <View style={{ flex: 1 }}>
                          <ThemedText style={st.sourceTitle}>{item.title}</ThemedText>
                          <ThemedText style={st.sourceAuthor}>{item.author}</ThemedText>
                          <ThemedText style={st.sourceCount}>{count} konu</ThemedText>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.6)" />
                      </View>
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
    const srcInfo = SOURCES.find(s => s.id === selectedSource);
    return (
      <SafeAreaView style={st.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={st.header}>
          <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#1565C0" /></TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={st.headerTitle}>{srcInfo?.title}</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#888' }}>{srcInfo?.author} • {sourceEntries.length} konu</ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>
        <FlatList data={sourceEntries} keyExtractor={i => `e-${i.id}`} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(Math.min(index, 15) * 30).duration(200)}>
              <TouchableOpacity style={st.entryCard} onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}>
                <ThemedText style={st.entryTitle}>{item.title}</ThemedText>
                <ThemedText style={st.entryExtra}>{item.category}</ThemedText>
                <ThemedText style={st.entryPreview} numberOfLines={2}>{item.content}</ThemedText>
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
        <TouchableOpacity style={st.backBtn} onPress={goBack}><Ionicons name="arrow-back" size={24} color="#1565C0" /></TouchableOpacity>
        <ThemedText style={st.headerTitle} numberOfLines={1}>{selectedEntry?.title}</ThemedText>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={st.detailCard}>
          <LinearGradient colors={['#1565C0', '#1976D2']} style={st.detailHeader}>
            <ThemedText style={st.detailTitle}>{selectedEntry?.title}</ThemedText>
            <ThemedText style={st.detailCat}>{selectedEntry?.source} • {selectedEntry?.category}</ThemedText>
          </LinearGradient>
          <View style={{ padding: 20 }}>
            <ThemedText style={st.detailContent}>{selectedEntry?.content}</ThemedText>
          </View>
        </View>
        {selectedEntry?.keywords && selectedEntry.keywords.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <ThemedText style={{ fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginBottom: 8 }}>İlgili Kavramlar</ThemedText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {selectedEntry.keywords.map(k => (
                <View key={k} style={{ backgroundColor: 'rgba(21,101,192,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 }}>
                  <ThemedText style={{ fontSize: 13, color: '#1565C0', fontWeight: '600' }}>{k}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(21,101,192,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  banner: { marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 8 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 19 },
  searchBox: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12, backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  sourceCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 12 },
  sourceGrad: { padding: 20, borderRadius: 16 },
  sourceTitle: { fontSize: 17, fontWeight: '800', color: 'white' },
  sourceAuthor: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  sourceCount: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  entryCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 6 },
  badgeTxt: { fontSize: 10, color: 'white', fontWeight: '600' },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  entryExtra: { fontSize: 12, color: '#1565C0', fontWeight: '600', marginBottom: 4 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  detailCard: { backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  detailCat: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 24 },
});
