import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ScrollView, StatusBar, StyleSheet, Text, TextInput,
    TouchableOpacity, View
} from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { type EncyclopediaEntry } from '@/data/encyclopediaData';
import { mezheplerDatabase } from '@/data/mezhepler';

type ViewMode = 'topics' | 'detail';

// **bold** markdown'ını parse eden yardımcı bileşen
function FormattedContent({ text, style, accentColor }: { text: string; style?: any; accentColor: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <Text style={style}>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={i} style={{ fontWeight: '800', color: accentColor }}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        return <Text key={i}>{part}</Text>;
      })}
    </Text>
  );
}

const MEZHEP_INFO: Record<string, { title: string; icon: string; colors: [string, string]; desc: string }> = {
  'Hanefi Mezhebi': {
    title: 'Hanefi Mezhebi',
    icon: '🕌',
    colors: ['#0A7B4C', '#10A85F'],
    desc: 'İmam-ı Azam Ebu Hanife (699-767) • Kufe/Irak',
  },
  'Şafii Mezhebi': {
    title: 'Şafii Mezhebi',
    icon: '📖',
    colors: ['#1A6B8A', '#2196C9'],
    desc: 'İmam Şafii (767-820) • Mekke/Mısır',
  },
  'Hanbeli Mezhebi': {
    title: 'Hanbeli Mezhebi',
    icon: '📜',
    colors: ['#8B5E3C', '#B8860B'],
    desc: 'İmam Ahmed bin Hanbel (780-855) • Bağdat',
  },
  'Caferi Mezhebi': {
    title: 'Caferi Mezhebi',
    icon: '🌙',
    colors: ['#6B3FA0', '#9C27B0'],
    desc: 'İmam Cafer es-Sadık (702-765) • Medine',
  },
  'Maliki Mezhebi': {
    title: 'Maliki Mezhebi',
    icon: '🕋',
    colors: ['#B8860B', '#DAA520'],
    desc: 'İmam Malik bin Enes (711-795) • Medine',
  },
  'Mezhepler': {
    title: 'Mezhep Karşılaştırması',
    icon: '⚖️',
    colors: ['#37474F', '#607D8B'],
    desc: 'Beş büyük fıkıh mezhebinin karşılaştırılması',
  },
};

// Eser/kitap girişlerini belirle
function isBookEntry(entry: EncyclopediaEntry): boolean {
  const t = entry.title.toLowerCase();
  return t.includes('eser') || t.includes('kitap') || t.includes('kütüb') || t.includes('dönem');
}

export default function MezhepReaderScreen() {
  const { mezhep } = useLocalSearchParams<{ mezhep: string }>();
  const category = mezhep || 'Hanefi Mezhebi';
  const info = MEZHEP_INFO[category] || MEZHEP_INFO['Hanefi Mezhebi'];

  const [viewMode, setViewMode] = useState<ViewMode>('topics');
  const [selectedEntry, setSelectedEntry] = useState<EncyclopediaEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const entries = useMemo(() => {
    return mezheplerDatabase.filter(e => e.category === category);
  }, [category]);

  // Entries'leri grupla: Genel ve Eserler
  const groupedEntries = useMemo(() => {
    const general: EncyclopediaEntry[] = [];
    const books: EncyclopediaEntry[] = [];
    for (const e of entries) {
      if (isBookEntry(e)) {
        books.push(e);
      } else {
        general.push(e);
      }
    }
    return { general, books };
  }, [entries]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const words = q.split(/\s+/).filter(w => w.length > 2);
    return mezheplerDatabase
      .filter(e => e.category === category)
      .filter(e => {
        return e.title.toLowerCase().includes(q) ||
          words.some(w => e.keywords.some(k => k.includes(w))) ||
          words.some(w => e.content.toLowerCase().includes(w));
      });
  }, [searchQuery, category]);

  const goBack = useCallback(() => {
    if (viewMode === 'detail') {
      setViewMode('topics');
      setSelectedEntry(null);
    } else {
      router.back();
    }
  }, [viewMode]);

  // Kısa önizleme metni oluştur (markdown'sız)
  const getPreview = (content: string, maxLen: number = 80) => {
    return content.replace(/\*\*/g, '').slice(0, maxLen) + (content.length > maxLen ? '...' : '');
  };

  // ====== KONU LİSTESİ ======
  if (viewMode === 'topics') {
    const isSearching = searchQuery.trim().length > 0;

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <TouchableOpacity style={[styles.backBtn, { backgroundColor: info.colors[0] + '15' }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={info.colors[0]} />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>{info.title}</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
          <Animated.View entering={FadeIn.delay(100)}>
            <LinearGradient colors={info.colors} style={styles.banner}>
              <ThemedText style={styles.bannerIcon}>{info.icon}</ThemedText>
              <ThemedText style={styles.bannerTitle}>{info.title}</ThemedText>
              <ThemedText style={styles.bannerDesc}>{info.desc}</ThemedText>
              <ThemedText style={styles.bannerCount}>{entries.length} konu</ThemedText>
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
            <>
              <ThemedText style={styles.sectionLabel}>
                {searchResults.length} sonuç bulundu
              </ThemedText>
              {searchResults.map((item, index) => (
                <Animated.View key={`s-${item.id}`} entering={FadeInUp.delay(index * 50).duration(200)}>
                  <TouchableOpacity
                    style={[styles.entryCard, { marginHorizontal: 16 }]}
                    onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
                  >
                    <ThemedText style={styles.entryTitle}>{item.title}</ThemedText>
                    <ThemedText style={styles.entryPreview} numberOfLines={2}>
                      {getPreview(item.content)}
                    </ThemedText>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </>
          ) : (
            <>
              {/* GENEL BİLGİLER */}
              {groupedEntries.general.length > 0 && (
                <>
                  <ThemedText style={styles.sectionLabel}>📋 Genel Bilgiler</ThemedText>
                  {groupedEntries.general.map((item, index) => (
                    <Animated.View key={`g-${item.id}`} entering={FadeInUp.delay(index * 60).duration(200)}>
                      <TouchableOpacity
                        style={[styles.entryCard, { marginHorizontal: 16 }]}
                        onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
                      >
                        <ThemedText style={[styles.entryTitle, { color: info.colors[0] }]}>{item.title}</ThemedText>
                        <ThemedText style={styles.entryPreview} numberOfLines={2}>
                          {getPreview(item.content)}
                        </ThemedText>
                        <View style={styles.keywordsRow}>
                          {item.keywords.slice(0, 3).map(k => (
                            <View key={k} style={[styles.keywordChip, { backgroundColor: info.colors[0] + '12' }]}>
                              <ThemedText style={[styles.keywordText, { color: info.colors[0] }]}>{k}</ThemedText>
                            </View>
                          ))}
                        </View>
                      </TouchableOpacity>
                    </Animated.View>
                  ))}
                </>
              )}

              {/* ESERLER VE KİTAPLAR */}
              {groupedEntries.books.length > 0 && (
                <>
                  <ThemedText style={styles.sectionLabel}>📚 Eserler ve Kitaplar</ThemedText>
                  {groupedEntries.books.map((item, index) => (
                    <Animated.View key={`b-${item.id}`} entering={FadeInUp.delay((groupedEntries.general.length + index) * 60).duration(200)}>
                      <TouchableOpacity
                        style={[styles.bookCard, { marginHorizontal: 16, borderLeftColor: info.colors[0] }]}
                        onPress={() => { setSelectedEntry(item); setViewMode('detail'); }}
                      >
                        <View style={styles.bookCardHeader}>
                          <View style={[styles.bookIconBox, { backgroundColor: info.colors[0] + '15' }]}>
                            <ThemedText style={{ fontSize: 22 }}>📕</ThemedText>
                          </View>
                          <View style={{ flex: 1 }}>
                            <ThemedText style={[styles.bookCardTitle, { color: info.colors[0] }]}>{item.title.replace(`${category} — `, '')}</ThemedText>
                            <ThemedText style={styles.bookCardMeta}>
                              {item.relatedTopics?.slice(0, 3).join(' • ')}
                            </ThemedText>
                          </View>
                          <Ionicons name="chevron-forward" size={18} color="#CCC" />
                        </View>
                        <ThemedText style={styles.bookCardPreview} numberOfLines={3}>
                          {getPreview(item.content, 150)}
                        </ThemedText>
                      </TouchableOpacity>
                    </Animated.View>
                  ))}
                </>
              )}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ====== KONU DETAYI ======
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={styles.header}>
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: info.colors[0] + '15' }]} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color={info.colors[0]} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle} numberOfLines={1}>{selectedEntry?.title?.replace(`${category} — `, '')}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={styles.detailCard}>
          <LinearGradient colors={info.colors} style={styles.detailHeader}>
            <ThemedText style={styles.detailTitle}>{selectedEntry?.title}</ThemedText>
            <ThemedText style={styles.detailCategory}>{selectedEntry?.category}</ThemedText>
          </LinearGradient>

          <View style={styles.detailBody}>
            <FormattedContent
              text={selectedEntry?.content || ''}
              style={styles.detailContent}
              accentColor={info.colors[0]}
            />
          </View>
        </View>

        {selectedEntry?.relatedTopics && selectedEntry.relatedTopics.length > 0 && (
          <View style={styles.relatedSection}>
            <ThemedText style={styles.relatedTitle}>İlgili Konular</ThemedText>
            <View style={styles.relatedRow}>
              {selectedEntry.relatedTopics.map(topic => {
                const found = mezheplerDatabase.find(e =>
                  e.category === category && (
                    e.title.toLowerCase().includes(topic.toLowerCase()) ||
                    e.keywords.some(k => k.toLowerCase() === topic.toLowerCase())
                  )
                );
                return (
                  <TouchableOpacity
                    key={topic}
                    style={[styles.relatedChip, { backgroundColor: info.colors[0] + '15' }]}
                    onPress={() => {
                      if (found) {
                        setSelectedEntry(found);
                      }
                    }}
                  >
                    <ThemedText style={[styles.relatedChipText, { color: info.colors[0] }]}>{topic}</ThemedText>
                  </TouchableOpacity>
                );
              })}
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
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E', flex: 1, textAlign: 'center' },
  banner: {
    marginHorizontal: 16, marginBottom: 12, padding: 20, borderRadius: 16,
    alignItems: 'center',
  },
  bannerIcon: { fontSize: 40, marginBottom: 8 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 4 },
  bannerDesc: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },
  bannerCount: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#333', padding: 0 },
  sectionLabel: {
    fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginHorizontal: 16,
    marginTop: 12, marginBottom: 10,
  },
  entryCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05,
    shadowRadius: 4, elevation: 2,
  },
  entryTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 6 },
  entryPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  keywordsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, gap: 6 },
  keywordChip: {
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
  },
  keywordText: { fontSize: 11, fontWeight: '600' },
  // Eser kartı
  bookCard: {
    backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06,
    shadowRadius: 6, elevation: 2, borderLeftWidth: 4,
  },
  bookCardHeader: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 8,
  },
  bookIconBox: {
    width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  bookCardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  bookCardMeta: { fontSize: 11, color: '#999' },
  bookCardPreview: { fontSize: 13, color: '#666', lineHeight: 19 },
  // Detay
  detailCard: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08,
    shadowRadius: 8, elevation: 3,
  },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white', marginBottom: 4 },
  detailCategory: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  detailBody: { padding: 20 },
  detailContent: { fontSize: 15, color: '#333', lineHeight: 26 },
  relatedSection: { marginTop: 20 },
  relatedTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginBottom: 10 },
  relatedRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  relatedChip: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  relatedChipText: { fontSize: 13, fontWeight: '600' },
});
