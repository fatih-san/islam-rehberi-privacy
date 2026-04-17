import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { libraryDatabase, type LibraryBook } from '@/data/libraryData';

// **bold** markdown parser
function FormattedContent({ text, accentColor }: { text: string; accentColor: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <ThemedText style={styles.bookContent}>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <ThemedText key={i} style={{ fontWeight: '800', color: accentColor }}>
              {part.slice(2, -2)}
            </ThemedText>
          );
        }
        return <ThemedText key={i}>{part}</ThemedText>;
      })}
    </ThemedText>
  );
}

const CATEGORY_CONFIG: Record<string, { icon: string; colors: [string, string] }> = {
  Tefsir: { icon: '📖', colors: ['#0A7B4C', '#10A85F'] },
  Hadis: { icon: '📚', colors: ['#1A6B8A', '#2196C9'] },
  'Fıkıh': { icon: '⚖️', colors: ['#8B5E3C', '#B8860B'] },
  Kelam: { icon: '🕌', colors: ['#6B3FA0', '#9C27B0'] },
  Tasavvuf: { icon: '🌙', colors: ['#1B5E20', '#388E3C'] },
  'İslam Düşüncesi': { icon: '💡', colors: ['#37474F', '#607D8B'] },
  Siyer: { icon: '🕋', colors: ['#BF360C', '#E64A19'] },
  'İlmihal': { icon: '🎓', colors: ['#4A148C', '#7B1FA2'] },
};

export default function BookDetailScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const cat = category || 'Tefsir';
  const config = CATEGORY_CONFIG[cat] || CATEGORY_CONFIG.Tefsir;
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const books = useMemo(() => {
    return libraryDatabase.filter(b => b.category === cat);
  }, [cat]);

  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return books;
    const q = searchQuery.toLowerCase();
    return books.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.keywords.some(k => k.includes(q))
    );
  }, [books, searchQuery]);

  if (selectedBook) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <LinearGradient colors={config.colors} style={styles.detailHeader}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setSelectedBook(null)}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <View style={styles.detailHeaderContent}>
            <ThemedText style={styles.detailTitle}>{selectedBook.title}</ThemedText>
            <ThemedText style={styles.detailAuthor}>{selectedBook.author}</ThemedText>
            <ThemedText style={styles.detailPeriod}>{selectedBook.period}</ThemedText>
          </View>
        </LinearGradient>
        <ScrollView contentContainerStyle={styles.detailContent} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeIn.duration(400)}>
            <View style={styles.sectionCard}>
              <ThemedText style={styles.sectionTitle}>📋 Tanım</ThemedText>
              <FormattedContent text={selectedBook.description} accentColor={config.colors[0]} />
            </View>
            <View style={styles.sectionCard}>
              <ThemedText style={styles.sectionTitle}>⭐ Önemi</ThemedText>
              <FormattedContent text={selectedBook.significance} accentColor={config.colors[0]} />
            </View>
          </Animated.View>
          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtnLight} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1B5E20" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>{config.icon} {cat}</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Kitap veya yazar ara..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {filteredBooks.map((book, index) => (
          <Animated.View key={book.id} entering={FadeInUp.delay(index * 80).duration(300)}>
            <TouchableOpacity
              style={styles.bookCard}
              activeOpacity={0.85}
              onPress={() => setSelectedBook(book)}
            >
              <LinearGradient colors={config.colors} style={styles.bookCardGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <View style={styles.bookCardIcon}>
                  <ThemedText style={{ fontSize: 28 }}>{config.icon}</ThemedText>
                </View>
                <View style={styles.bookCardInfo}>
                  <ThemedText style={styles.bookCardTitle} numberOfLines={2}>{book.title}</ThemedText>
                  <ThemedText style={styles.bookCardAuthor} numberOfLines={1}>{book.author}</ThemedText>
                  <ThemedText style={styles.bookCardPeriod}>{book.period}</ThemedText>
                </View>
                <Ionicons name="chevron-forward" size={22} color="rgba(255,255,255,0.7)" />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        ))}
        {filteredBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color="#ccc" />
            <ThemedText style={styles.emptyText}>Sonuç bulunamadı</ThemedText>
          </View>
        )}
        <View style={{ height: 40 }} />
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
  backBtnLight: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(27,94,32,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A2E' },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 16, marginBottom: 12, paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: 'white', borderRadius: 12, gap: 8,
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)',
  },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  listContent: { paddingHorizontal: 16 },
  bookCard: { marginBottom: 12, borderRadius: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4 },
  bookCardGradient: { flexDirection: 'row', alignItems: 'center', padding: 16, minHeight: 90 },
  bookCardIcon: { width: 50, height: 50, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  bookCardInfo: { flex: 1 },
  bookCardTitle: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 4 },
  bookCardAuthor: { fontSize: 12, color: 'rgba(255,255,255,0.85)', marginBottom: 2 },
  bookCardPeriod: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  emptyState: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 16, color: '#999' },
  // Detail
  detailHeader: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  detailHeaderContent: {},
  detailTitle: { fontSize: 20, fontWeight: '800', color: 'white', marginBottom: 6 },
  detailAuthor: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginBottom: 2 },
  detailPeriod: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  detailContent: { padding: 16 },
  sectionCard: { backgroundColor: 'white', borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E', marginBottom: 12 },
  bookContent: { fontSize: 15, lineHeight: 24, color: '#333' },
});
