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
import { encyclopediaDatabase } from '@/data/encyclopediaData';
import { fiqhEkDatabase } from '@/data/fiqhEkData';
import { islamDusunceDatabase } from '@/data/islamDusunceData';
import { kelamDatabase } from '@/data/kelamData';
import { sahabeDatabase } from '@/data/sahabeData';
import { siyerDatabase } from '@/data/siyerData';
import { siyerEkDatabase } from '@/data/siyerEkData';
import { tasavvufDatabase } from '@/data/tasavvufData';
import { tefsirDatabase } from '@/data/tefsirData';

// Birleşik veri tipi
interface UnifiedEntry {
  id: string;
  title: string;
  category: string;
  section: string;
  content: string;
  keywords: string[];
  extra?: string;
}

// Tüm verileri birleştir
function buildUnifiedDatabase(): UnifiedEntry[] {
  const entries: UnifiedEntry[] = [];

  encyclopediaDatabase.forEach(e => entries.push({
    id: `enc-${e.id}`, title: e.title, category: e.category,
    section: 'İlmihal', content: e.content, keywords: e.keywords,
  }));

  siyerDatabase.forEach(e => entries.push({
    id: `siy-${e.id}`, title: e.title, category: e.category,
    section: 'Siyer', content: e.content, keywords: e.keywords,
    extra: e.year ? `📅 ${e.year}` : undefined,
  }));

  sahabeDatabase.forEach(e => entries.push({
    id: `sah-${e.id}`, title: e.name, category: e.category,
    section: 'Sahabe', content: e.biography, keywords: e.keywords,
    extra: e.title,
  }));

  tasavvufDatabase.forEach(e => entries.push({
    id: `tas-${e.id}`, title: e.title, category: e.source || 'Tasavvuf',
    section: 'Tasavvuf', content: e.content, keywords: e.keywords,
  }));

  kelamDatabase.forEach(e => entries.push({
    id: `kel-${e.id}`, title: e.title, category: e.source || 'Kelam',
    section: 'Kelam', content: e.content, keywords: e.keywords,
  }));

  tefsirDatabase.forEach(e => entries.push({
    id: `tef-${e.id}`, title: e.title, category: e.source || 'Tefsir',
    section: 'Tefsir', content: e.content, keywords: e.keywords,
    extra: e.surah ? `📖 ${e.surah} ${e.verseRange || ''}` : undefined,
  }));

  islamDusunceDatabase.forEach(e => entries.push({
    id: `isd-${e.id}`, title: e.title, category: e.source || 'İslam Düşüncesi',
    section: 'İslam Düşüncesi', content: e.content, keywords: e.keywords,
  }));

  siyerEkDatabase.forEach(e => entries.push({
    id: `sek-${e.id}`, title: e.title, category: e.source || 'Siyer',
    section: 'Siyer Kaynakları', content: e.content, keywords: e.keywords,
  }));

  fiqhEkDatabase.forEach(e => entries.push({
    id: `fek-${e.id}`, title: e.title, category: e.source || 'Fıkıh',
    section: 'Fıkıh Kaynakları', content: e.content, keywords: e.keywords,
  }));

  return entries;
}

const SECTIONS = [
  { id: 'İlmihal', title: 'İlmihal & Akaid', icon: '📖', color: '#1B5E20', desc: 'Temel İslam bilgileri' },
  { id: 'Siyer', title: 'Siyer-i Nebi', icon: '🕌', color: '#BF360C', desc: 'Hz. Peygamber\'in hayatı' },
  { id: 'Sahabe', title: 'Sahabe-i Kiram', icon: '⭐', color: '#E65100', desc: 'Hz. Peygamber\'in ashabı' },
  { id: 'Tasavvuf', title: 'Tasavvuf', icon: '🌙', color: '#6A1B9A', desc: 'İhya, Mesnevi, Fütuhat' },
  { id: 'Kelam', title: 'Kelam & Akaid', icon: '🕋', color: '#0D47A1', desc: 'İslam inanç ilmi' },
  { id: 'Tefsir', title: 'Tefsir', icon: '📜', color: '#4A148C', desc: 'Kur\'an-ı Kerim tefsiri' },
  { id: 'İslam Düşüncesi', title: 'İslam Düşüncesi', icon: '💡', color: '#37474F', desc: 'Felsefe ve tarih' },
  { id: 'Siyer Kaynakları', title: 'Siyer Kaynakları', icon: '📚', color: '#795548', desc: 'İbn Hişam, Şemail' },
  { id: 'Fıkıh Kaynakları', title: 'Fıkıh Kaynakları', icon: '⚖️', color: '#4E342E', desc: 'Mebsut, Hidaye, el-Ümm' },
];

type ViewMode = 'sections' | 'entries' | 'detail';

export default function EncyclopediaReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('sections');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<UnifiedEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allEntries = useMemo(() => buildUnifiedDatabase(), []);
  const totalCount = allEntries.length;

  const sectionEntries = useMemo(() => {
    if (!selectedSection) return [];
    return allEntries.filter(e => e.section === selectedSection);
  }, [selectedSection, allEntries]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) return [];
    const q = searchQuery.trim().toLowerCase();
    const words = q.split(/\s+/).filter(w => w.length > 1);
    return allEntries
      .map(entry => {
        let score = 0;
        const titleLower = entry.title.toLowerCase();
        const contentLower = entry.content.toLowerCase();
        for (const w of words) {
          if (titleLower.includes(w)) score += 10;
          if (entry.keywords.some(k => k.includes(w))) score += 5;
          if (contentLower.includes(w)) score += 1;
        }
        return { entry, score };
      })
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 50)
      .map(r => r.entry);
  }, [searchQuery, allEntries]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') {
      setViewMode(searchQuery ? 'sections' : 'entries');
      setSelectedEntry(null);
    } else if (viewMode === 'entries') {
      setViewMode('sections');
      setSelectedSection('');
    } else {
      router.back();
    }
  }, [viewMode, searchQuery]);

  // ====== 1. ANA SAYFA — BÖLÜMLER ======
  if (viewMode === 'sections') {
    const isSearching = searchQuery.trim().length >= 2;
    return (
      <SafeAreaView style={s.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#0D47A1" />
          </TouchableOpacity>
          <ThemedText style={s.headerTitle}>İslam Ansiklopedisi</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(100)}>
          <LinearGradient colors={['#0D47A1', '#1565C0']} style={s.banner}>
            <ThemedText style={s.bannerTitle}>📚 İslam Ansiklopedisi</ThemedText>
            <ThemedText style={s.bannerDesc}>
              İslam ilimlerinin kapsamlı kaynağı
              {'\n'}{totalCount} madde • {SECTIONS.length} bölüm
            </ThemedText>
          </LinearGradient>
        </Animated.View>

        <View style={s.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={s.searchInput}
            placeholder="Ansiklopedide ara..."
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
            keyExtractor={item => item.id}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
            ListHeaderComponent={
              <ThemedText style={s.searchCount}>{searchResults.length} sonuç bulundu</ThemedText>
            }
            ListEmptyComponent={
              <ThemedText style={s.emptyText}>Sonuç bulunamadı</ThemedText>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={s.entryCard}
                onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
              >
                <View style={{ flexDirection: 'row', gap: 6, marginBottom: 6 }}>
                  <View style={[s.badge, { backgroundColor: '#0D47A1' }]}>
                    <ThemedText style={s.badgeText}>{item.section}</ThemedText>
                  </View>
                  <View style={[s.badge, { backgroundColor: '#666' }]}>
                    <ThemedText style={s.badgeText}>{item.category}</ThemedText>
                  </View>
                </View>
                <ThemedText style={s.entryTitle}>{item.title}</ThemedText>
                {item.extra && <ThemedText style={s.entryExtra}>{item.extra}</ThemedText>}
                <ThemedText style={s.entryPreview} numberOfLines={2}>{item.content}</ThemedText>
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList
            data={SECTIONS}
            keyExtractor={item => item.id}
            numColumns={2}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 30 }}
            renderItem={({ item, index }) => {
              const count = allEntries.filter(e => e.section === item.id).length;
              return (
                <Animated.View entering={FadeInUp.delay(index * 50).duration(200)} style={{ flex: 1, padding: 4 }}>
                  <TouchableOpacity
                    style={s.sectionCard}
                    onPress={() => { setSelectedSection(item.id); setViewMode('entries'); }}
                  >
                    <LinearGradient colors={[item.color, item.color + 'CC']} style={s.sectionGradient}>
                      <ThemedText style={s.sectionIcon}>{item.icon}</ThemedText>
                      <ThemedText style={s.sectionTitle}>{item.title}</ThemedText>
                      <ThemedText style={s.sectionDesc}>{item.desc}</ThemedText>
                      <ThemedText style={s.sectionCount}>{count} madde</ThemedText>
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

  // ====== 2. MADDE LİSTESİ ======
  if (viewMode === 'entries') {
    const secInfo = SECTIONS.find(s => s.id === selectedSection);
    return (
      <SafeAreaView style={s.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <View style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#0D47A1" />
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <ThemedText style={s.headerTitle}>{secInfo?.title || selectedSection}</ThemedText>
            <ThemedText style={s.headerSub}>{sectionEntries.length} madde</ThemedText>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={sectionEntries}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.delay(Math.min(index, 15) * 30).duration(200)}>
              <TouchableOpacity
                style={s.entryCard}
                onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
              >
                <ThemedText style={s.entryTitle}>{item.title}</ThemedText>
                {item.extra && <ThemedText style={s.entryExtra}>{item.extra}</ThemedText>}
                <ThemedText style={s.entryPreview} numberOfLines={2}>{item.content}</ThemedText>
                <View style={s.keywordsRow}>
                  {item.keywords.slice(0, 3).map(k => (
                    <View key={k} style={s.keywordChip}>
                      <ThemedText style={s.keywordText}>{k}</ThemedText>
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

  // ====== 3. MADDE DETAYI ======
  const secColor = SECTIONS.find(sec => sec.id === selectedEntry?.section)?.color || '#0D47A1';
  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color="#0D47A1" />
        </TouchableOpacity>
        <ThemedText style={s.headerTitle} numberOfLines={1}>{selectedEntry?.title}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={s.detailCard}>
          <LinearGradient colors={[secColor, secColor + 'CC']} style={s.detailHeader}>
            <ThemedText style={s.detailTitle}>{selectedEntry?.title}</ThemedText>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
              <ThemedText style={s.detailCategory}>{selectedEntry?.section}</ThemedText>
              <ThemedText style={s.detailCategory}>•</ThemedText>
              <ThemedText style={s.detailCategory}>{selectedEntry?.category}</ThemedText>
            </View>
            {selectedEntry?.extra && (
              <ThemedText style={[s.detailCategory, { marginTop: 4 }]}>{selectedEntry.extra}</ThemedText>
            )}
          </LinearGradient>
          <View style={s.detailBody}>
            <ThemedText style={s.detailContent}>{selectedEntry?.content}</ThemedText>
          </View>
        </View>

        {selectedEntry && selectedEntry.keywords.length > 0 && (
          <View style={s.tagsSection}>
            <ThemedText style={s.tagsTitle}>Anahtar Kelimeler</ThemedText>
            <View style={s.tagsRow}>
              {selectedEntry.keywords.map(k => (
                <TouchableOpacity
                  key={k}
                  style={s.tagChip}
                  onPress={() => { setSearchQuery(k); setViewMode('sections'); }}
                >
                  <ThemedText style={s.tagText}>{k}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(13,71,161,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  headerSub: { fontSize: 12, color: '#888' },
  banner: { marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 8 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 19 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  searchCount: { fontSize: 13, color: '#888', marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 30 },
  sectionCard: { borderRadius: 16, overflow: 'hidden' },
  sectionGradient: { padding: 16, alignItems: 'center', justifyContent: 'center', minHeight: 140 },
  sectionIcon: { fontSize: 32, marginBottom: 6 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: 'white', textAlign: 'center' },
  sectionDesc: { fontSize: 10, color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 2 },
  sectionCount: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 6, fontWeight: '600' },
  entryCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05,
    shadowRadius: 4, elevation: 2,
  },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 10, color: 'white', fontWeight: '600' },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  entryExtra: { fontSize: 12, color: '#0D47A1', fontWeight: '600', marginBottom: 4 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  keywordsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, gap: 6 },
  keywordChip: { backgroundColor: 'rgba(13,71,161,0.08)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  keywordText: { fontSize: 11, color: '#0D47A1' },
  detailCard: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08,
    shadowRadius: 8, elevation: 3,
  },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  detailCategory: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  detailBody: { padding: 20 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 24 },
  tagsSection: { marginTop: 20 },
  tagsTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginBottom: 10 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagChip: { backgroundColor: 'rgba(13,71,161,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  tagText: { fontSize: 13, color: '#0D47A1', fontWeight: '600' },
});
