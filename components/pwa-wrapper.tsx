import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { isWeb, useNetworkStatus, usePWAInstall } from '@/hooks/use-platform';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInUp, SlideInDown } from 'react-native-reanimated';

interface PWAWrapperProps {
  children: React.ReactNode;
}

export default function PWAWrapper({ children }: PWAWrapperProps) {
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [showOfflineNotice, setShowOfflineNotice] = useState(false);
  const { canInstall, installPWA, isInstalled } = usePWAInstall();
  const { isOnline, isSlowConnection } = useNetworkStatus();

  useEffect(() => {
    // Show install prompt after some time if not installed
    if (isWeb && canInstall && !isInstalled) {
      const timer = setTimeout(() => {
        setShowInstallPrompt(true);
      }, 30000); // Show after 30 seconds

      return () => clearTimeout(timer);
    }
  }, [canInstall, isInstalled]);

  useEffect(() => {
    // Handle offline status
    if (!isOnline && isWeb) {
      setShowOfflineNotice(true);
      const timer = setTimeout(() => {
        setShowOfflineNotice(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOnline]);

  const handleInstallPWA = async () => {
    try {
      const success = await installPWA();
      if (success) {
        Alert.alert('Başarılı', 'İslam Rehberi AI başarıyla yüklendi!');
        setShowInstallPrompt(false);
      }
    } catch (error) {
      Alert.alert('Hata', 'Yükleme sırasında bir hata oluştu.');
    }
  };

  return (
    <>
      {children}

      {/* PWA Install Prompt */}
      <Modal
        visible={showInstallPrompt}
        transparent
        animationType="fade"
        onRequestClose={() => setShowInstallPrompt(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View 
            entering={SlideInDown.duration(300)} 
            style={styles.installPrompt}
          >
            <ThemedView style={styles.promptContent}>
              <View style={styles.promptIcon}>
                <Ionicons name="download" size={32} color="#0A7B4C" />
              </View>
              
              <ThemedText style={styles.promptTitle}>
                Uygulamayı Yükle
              </ThemedText>
              
              <ThemedText style={styles.promptDescription}>
                İslam Rehberi AI'ı telefonunuza yükleyin ve istediğiniz zaman kullanın!
              </ThemedText>
              
              <View style={styles.promptFeatures}>
                <View style={styles.featureItem}>
                  <Ionicons name="flash" size={16} color="#0A7B4C" />
                  <ThemedText style={styles.featureText}>Hızlı erişim</ThemedText>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="wifi-outline" size={16} color="#0A7B4C" />
                  <ThemedText style={styles.featureText}>Offline çalışma</ThemedText>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="notifications" size={16} color="#0A7B4C" />
                  <ThemedText style={styles.featureText}>Bildirimler</ThemedText>
                </View>
              </View>
              
              <View style={styles.promptActions}>
                <TouchableOpacity
                  style={styles.installButton}
                  onPress={handleInstallPWA}
                >
                  <ThemedText style={styles.installButtonText}>
                    Yükle
                  </ThemedText>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.dismissButton}
                  onPress={() => setShowInstallPrompt(false)}
                >
                  <ThemedText style={styles.dismissButtonText}>
                    Daha Sonra
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </ThemedView>
          </Animated.View>
        </View>
      </Modal>

      {/* Offline Notice */}
      {showOfflineNotice && (
        <Animated.View 
          entering={FadeInUp.duration(300)}
          style={styles.offlineNotice}
        >
          <Ionicons name="wifi-outline" size={16} color="white" />
          <ThemedText style={styles.offlineText}>
            İnternet bağlantısı yok - Offline modda çalışıyor
          </ThemedText>
        </Animated.View>
      )}

      {/* Slow Connection Warning */}
      {isSlowConnection && isOnline && (
        <Animated.View 
          entering={FadeInUp.duration(300)}
          style={styles.slowConnectionNotice}
        >
          <Ionicons name="speedometer" size={16} color="white" />
          <ThemedText style={styles.slowConnectionText}>
            Yavaş internet bağlantısı tespit edildi
          </ThemedText>
        </Animated.View>
      )}

      {/* PWA Install Button (floating) */}
      {isWeb && canInstall && !isInstalled && !showInstallPrompt && (
        <Animated.View 
          entering={SlideInDown.delay(5000)}
          style={styles.floatingInstallButton}
        >
          <TouchableOpacity
            style={styles.floatingButton}
            onPress={handleInstallPWA}
          >
            <Ionicons name="download" size={20} color="white" />
          </TouchableOpacity>
        </Animated.View>
      )}
    </>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  installPrompt: {
    width: Math.min(width - 40, 400),
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  promptContent: {
    padding: 24,
    alignItems: 'center',
  },
  promptIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  promptTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0A7B4C',
    marginBottom: 8,
    textAlign: 'center',
  },
  promptDescription: {
    fontSize: 16,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  promptFeatures: {
    width: '100%',
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 8,
    opacity: 0.8,
  },
  promptActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  installButton: {
    flex: 1,
    backgroundColor: '#0A7B4C',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  installButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  dismissButton: {
    flex: 1,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  dismissButtonText: {
    color: '#0A7B4C',
    fontSize: 16,
    fontWeight: '500',
  },
  offlineNotice: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#dc3545',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1000,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  offlineText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  slowConnectionNotice: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#f57c00',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1000,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  slowConnectionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  floatingInstallButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    zIndex: 1000,
  },
  floatingButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0A7B4C',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
});