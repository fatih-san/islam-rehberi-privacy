import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import 'react-native-reanimated';

import { ErrorBoundary } from '@/components/error-boundary';
import PWAWrapper from '@/components/pwa-wrapper';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { databaseService } from '@/services/database';
import { setupPrayerNotifications } from '@/services/prayerNotification';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        await databaseService.initialize();
        const onboardingDone = await AsyncStorage.getItem('onboarding_complete');
        
        // Namaz vakti bildirimlerini başlat (sadece mobilde)
        if (Platform.OS !== 'web') {
          setupPrayerNotifications().catch(() => {});
        }
        
        setIsReady(true);
        if (!onboardingDone) {
          // Small delay to ensure navigation is ready
          setTimeout(() => router.replace('/onboarding'), 100);
        }
      } catch (error) {
        console.error('Initialization failed:', error);
        setIsReady(true);
      }
    };
    init();
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0A472A' }}>
        <ActivityIndicator size="large" color="#10A85F" />
      </View>
    );
  }

  return (
    <ErrorBoundary>
    <PWAWrapper>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="chat" options={{ 
            headerShown: false,
            animation: 'slide_from_bottom'
          }} />
          <Stack.Screen name="text-chat" options={{ 
            headerShown: false,
            animation: 'slide_from_right'
          }} />
          <Stack.Screen name="modal" options={{ 
            presentation: 'modal', 
            title: 'Ayarlar',
            headerShown: false 
          }} />
          <Stack.Screen name="history" options={{ 
            presentation: 'modal', 
            title: 'Sohbet Geçmişi',
            headerShown: false 
          }} />
          <Stack.Screen name="library" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="quran-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="hadith-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="fiqh-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="ilmihal-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="mezhep-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="encyclopedia-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="siyer-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="sahabe-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="tasavvuf-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="kelam-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="tefsir-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="dua-reader" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="book-detail" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="prayer-times" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="qibla-compass" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="about" options={{ headerShown: false, animation: 'slide_from_right' }} />
          <Stack.Screen name="onboarding" options={{ headerShown: false, animation: 'fade' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </PWAWrapper>
    </ErrorBoundary>
  );
}
