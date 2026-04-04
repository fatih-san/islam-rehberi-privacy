import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Dimensions,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface OnboardingPage {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
}

const pages: OnboardingPage[] = [
  {
    id: '1',
    icon: 'book',
    title: 'Kuran-ı Kerim',
    description:
      '114 sure, 6236 ayet — Arapça metin ve Türkçe meal ile Kuran-ı Kerim\'i kolayca okuyun ve araştırın.',
    color: '#0A7B4C',
  },
  {
    id: '2',
    icon: 'library',
    title: 'Hadis-i Şerif',
    description:
      'Buhari, Müslim, Tirmizi, Ebu Davud, Nesai, İbn Mace ve Muvatta — 36.000\'den fazla hadis koleksiyonu.',
    color: '#0A6B3C',
  },
  {
    id: '3',
    icon: 'chatbubbles',
    title: 'Yapay Zeka Asistan',
    description:
      'İslami konularda sorularınızı sorun, yapay zeka size Kuran ve Hadis kaynaklarıyla cevap versin.',
    color: '#0A5B2C',
  },
  {
    id: '4',
    icon: 'sparkles',
    title: 'Hazırsınız!',
    description:
      'Namaz vakitlerinden fıkıh bilgilerine, dualardan İslam tarihine kadar geniş içerik sizi bekliyor.',
    color: '#0A472A',
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < pages.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      completeOnboarding();
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('onboarding_complete', 'true');
    } catch {}
    router.replace('/(tabs)');
  };

  const renderPage = ({ item, index }: { item: OnboardingPage; index: number }) => (
    <View style={[styles.page, { width }]}>
      <Animated.View entering={FadeInUp.delay(200)} style={styles.iconContainer}>
        <LinearGradient
          colors={[item.color, '#10A85F']}
          style={styles.iconGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name={item.icon} size={64} color="#fff" />
        </LinearGradient>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(400)}>
        <ThemedText style={styles.pageTitle}>{item.title}</ThemedText>
        <ThemedText style={styles.pageDescription}>{item.description}</ThemedText>
      </Animated.View>
    </View>
  );

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const isLastPage = currentIndex === pages.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FAFAFA', '#F0FAF4']}
        style={styles.background}
      >
        {/* Skip Button */}
        {!isLastPage && (
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <ThemedText style={styles.skipText}>Atla</ThemedText>
          </TouchableOpacity>
        )}

        {/* Pages */}
        <FlatList
          ref={flatListRef}
          data={pages}
          renderItem={renderPage}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
          keyExtractor={(item) => item.id}
          scrollEventThrottle={16}
        />

        {/* Bottom Controls */}
        <View style={styles.bottomContainer}>
          {/* Dots */}
          <View style={styles.dotsContainer}>
            {pages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentIndex ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          {/* Next/Start Button */}
          <TouchableOpacity onPress={handleNext} activeOpacity={0.8}>
            <LinearGradient
              colors={['#0A7B4C', '#10A85F']}
              style={styles.nextButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <ThemedText style={styles.nextText}>
                {isLastPage ? 'Başlayalım' : 'İleri'}
              </ThemedText>
              <Ionicons
                name={isLastPage ? 'checkmark' : 'arrow-forward'}
                size={20}
                color="#fff"
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  background: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  skipText: {
    fontSize: 16,
    color: '#0A7B4C',
    fontWeight: '600',
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconGradient: {
    width: 130,
    height: 130,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0A7B4C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 16,
  },
  pageDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomContainer: {
    paddingBottom: 32,
    paddingHorizontal: 32,
    alignItems: 'center',
    gap: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 28,
    backgroundColor: '#0A7B4C',
  },
  inactiveDot: {
    width: 8,
    backgroundColor: '#C8E6C9',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    gap: 8,
    shadowColor: '#0A7B4C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    minWidth: 180,
  },
  nextText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
