import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import type { QuranSurah, QuranVerse } from '@/data/quran/quranMeta';
import { getAllSurahMeta, getSurah } from '@/data/quran/quranMeta';

// Tüm sureleri yükle
import '@/data/quran/quranIndex';

type ViewMode = 'list' | 'surah';

export default function QuranReaderScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedSurah, setSelectedSurah] = useState<QuranSurah | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allSurahs = useMemo(() => getAllSurahMeta(), []);

  const filteredSurahs = useMemo(() => {
    if (!searchQuery.trim()) return allSurahs;
    const q = searchQuery.toLowerCase();
    return allSurahs.filter(s =>
      s.nameTurkish.toLowerCase().includes(q) ||
      s.nameArabic.includes(searchQuery) ||
      s.nameEnglish.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      String(s.number) === q
    );
  }, [allSurahs, searchQuery]);

  const openSurah = useCallback((surahNumber: number) => {
    const surah = getSurah(surahNumber);
    if (surah) {
      setSelectedSurah(surah);
      setViewMode('surah');
    }
  }, []);

  const goBack = useCallback(() => {
    if (viewMode === 'surah') {
      setViewMode('list');
      setSelectedSurah(null);
    } else {
      router.back();
    }
  }, [viewMode]);

  const renderSurahItem = useCallback(({ item }: { item: typeof allSurahs[0] }) => (
    <TouchableOpacity
      style={styles.surahItem}
      onPress={() => openSurah(item.number)}
      activeOpacity={0.7}
    >
      <View style={styles.surahNumber}>
        <ThemedText style={styles.surahNumText}>{item.number}</ThemedText>
      </View>
      <View style={styles.surahInfo}>
        <ThemedText style={styles.surahNameTr}>{item.nameTurkish}</ThemedText>
        <ThemedText style={styles.surahMeta}>
          {item.verseCount} ayet • {item.revelationType === 'Mekki' ? 'Mekkî' : 'Medenî'}
        </ThemedText>
      </View>
      <ThemedText style={styles.surahNameAr}>{item.nameArabic}</ThemedText>
    </TouchableOpacity>
  ), [openSurah]);

  const renderVerseItem = useCallback(({ item }: { item: QuranVerse }) => (
    <View style={styles.verseCard}>
      <View style={styles.verseHeader}>
        <View style={styles.verseNumBadge}>
          <ThemedText style={styles.verseNumText}>{item.number}</ThemedText>
        </View>
      </View>
      <ThemedText style={styles.arabicText}>{item.arabic}</ThemedText>
      <View style={styles.divider} />
      <ThemedText style={styles.turkishText}>{item.turkish}</ThemedText>
    </View>
  ), []);

  // Sure listesi görünümü
  if (viewMode === 'list') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Kur'an-ı Kerim</ThemedText>
          <View style={{ width: 40 }} />
        </Animated.View>

        {/* Arama */}
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={18} color="#999" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Sure ara... (isim veya numara)"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filteredSurahs}
          renderItem={renderSurahItem}
          keyExtractor={item => String(item.number)}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    );
  }

  // Sure detay görünümü
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <View style={styles.surahHeaderInfo}>
          <ThemedText style={styles.headerTitle}>{selectedSurah?.nameTurkish}</ThemedText>
          <ThemedText style={styles.headerSub}>
            {selectedSurah?.nameArabic} • {selectedSurah?.verseCount} ayet
          </ThemedText>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={selectedSurah?.verses || []}
        renderItem={renderVerseItem}
        keyExtractor={item => String(item.number)}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.bismillah}>
            {selectedSurah?.number !== 9 && selectedSurah?.number !== 1 && (
              <ThemedText style={styles.bismillahText}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</ThemedText>
            )}
          </View>
        }
      />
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
    backgroundColor: 'rgba(10,123,76,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  headerSub: { fontSize: 12, color: '#666', textAlign: 'center' },
  surahHeaderInfo: { alignItems: 'center' },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#F0F0F0', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  surahItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  surahNumber: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: 'rgba(10,123,76,0.1)', alignItems: 'center', justifyContent: 'center',
    marginRight: 14,
  },
  surahNumText: { fontSize: 14, fontWeight: '700', color: '#0A7B4C' },
  surahInfo: { flex: 1 },
  surahNameTr: { fontSize: 16, fontWeight: '600', color: '#1A1A2E' },
  surahMeta: { fontSize: 12, color: '#888', marginTop: 2 },
  surahNameAr: { fontSize: 18, color: '#0A7B4C', fontWeight: '500' },
  bismillah: { alignItems: 'center', paddingVertical: 16 },
  bismillahText: { fontSize: 24, color: '#0A7B4C', fontWeight: '500' },
  verseCard: {
    backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 12,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 4,
  },
  verseHeader: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 10 },
  verseNumBadge: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: 'rgba(10,123,76,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  verseNumText: { fontSize: 12, fontWeight: '700', color: '#0A7B4C' },
  arabicText: {
    fontSize: 22, color: '#1A1A2E', textAlign: 'right', lineHeight: 40,
    fontWeight: '500', marginBottom: 10,
  },
  divider: { height: 1, backgroundColor: '#E8E8E8', marginVertical: 10 },
  turkishText: { fontSize: 15, color: '#444', lineHeight: 24 },
});
