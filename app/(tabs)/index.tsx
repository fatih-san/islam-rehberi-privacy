import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Image, Platform, ScrollView, StatusBar, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeInUp, SlideInDown } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const handleStartChat = () => {
    router.push('/text-chat');
  };

  const handleFeaturePress = (feature: string) => {
    switch (feature) {
      case 'chat':
        router.push('/chat');
        break;
      case 'voice':
        router.push('/chat');
        break;
      case 'library':
        router.push('/library');
        break;
      case 'prayer':
        router.push('/prayer-times');
        break;
      default:
        router.push('/text-chat');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A472A" />
      
      {/* Header - Logo sol + yazı sağ */}
      <LinearGradient
        colors={['#0A472A', '#0A7B4C']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => router.push('/history')}
        >
          <Ionicons name="time-outline" size={22} color="rgba(255,255,255,0.9)" />
        </TouchableOpacity>
        
        <Animated.View entering={FadeIn.delay(200)} style={styles.headerCenter}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <ThemedView style={styles.headerTextContainer}>
            <ThemedText style={styles.headerTitle}>İslam Rehberi</ThemedText>
            <ThemedText style={styles.headerSubtitle}>Yapay Zeka Destekli</ThemedText>
          </ThemedView>
        </Animated.View>
        
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => router.push('/modal')}
        >
          <Ionicons name="settings-outline" size={22} color="rgba(255,255,255,0.9)" />
        </TouchableOpacity>
      </LinearGradient>
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <LinearGradient
        colors={['#0A7B4C', '#10A85F', '#0A472A']}
        style={styles.heroSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View entering={FadeInUp.delay(200)} style={styles.heroContent}>
          <Animated.Text entering={FadeIn.delay(400)} style={styles.heroDescription}>
            Kuran, Hadis ve İslam fıkhı konularında yapay zeka desteği ile 
            güvenilir ve kapsamlı bilgiler alın
          </Animated.Text>
        </Animated.View>

        {/* Islamic Pattern Decoration */}
        <ThemedView style={styles.patternDecor}>
          <Ionicons name="star" size={16} color="rgba(255,255,255,0.3)" style={styles.decorStar1} />
          <Ionicons name="star" size={12} color="rgba(255,255,255,0.2)" style={styles.decorStar2} />
          <Ionicons name="star" size={10} color="rgba(255,255,255,0.15)" style={styles.decorStar3} />
        </ThemedView>
      </LinearGradient>

      <ThemedView style={styles.contentSection}>
        {/* Features Grid */}
        <Animated.View entering={SlideInDown.delay(1200)} style={styles.featuresGrid}>
          <TouchableOpacity 
            style={[styles.featureCard, styles.primaryFeature]}
            onPress={() => handleFeaturePress('chat')}
          >
            <LinearGradient
              colors={['#0A7B4C', '#10A85F']}
              style={styles.featureGradient}
            >
              <Ionicons name="chatbubbles" size={32} color="white" />
              <ThemedText style={styles.featureTitleWhite}>Akıllı Sohbet</ThemedText>
              <ThemedText style={styles.featureDescWhite}>
                7/24 İslami rehberlik alın
              </ThemedText>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleFeaturePress('voice')}
          >
            <Ionicons name="mic" size={28} color="#0A7B4C" />
            <ThemedText style={styles.featureTitle}>Sesli İletişim</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Konuşarak soru sorun
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleFeaturePress('library')}
          >
            <Ionicons name="library" size={28} color="#0A7B4C" />
            <ThemedText style={styles.featureTitle}>İslami Kaynak</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Kuran ve Hadis bilgileri
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleFeaturePress('prayer')}
          >
            <Ionicons name="time" size={28} color="#0A7B4C" />
            <ThemedText style={styles.featureTitle}>Namaz Vakti</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Günlük ibadet takvimi
            </ThemedText>
          </TouchableOpacity>
        </Animated.View>

        {/* Start Button */}
        <Animated.View entering={FadeIn.delay(1400)} style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.startButton}
            onPress={handleStartChat}
          >
            <LinearGradient
              colors={['#0A7B4C', '#10A85F']}
              style={styles.buttonGradient}
            >
              <ThemedText style={styles.startButtonText}>Hemen Başlayın</ThemedText>
              <Ionicons name="arrow-forward" size={20} color="white" style={styles.buttonIcon} />
            </LinearGradient>
          </TouchableOpacity>
          
          <ThemedText style={styles.bottomNote}>
            Ücretsiz • Güvenilir • 7/24 Erişim
          </ThemedText>
        </Animated.View>
      </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
    backgroundColor: 'transparent',
  },
  headerLogo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  headerTextContainer: {
    marginLeft: 10,
    backgroundColor: 'transparent',
  },
  headerButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 0.5,
  },
  heroSection: {
    height: height * 0.12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...Platform.select({
      android: {
        backgroundColor: '#0A472A',
      },
    }),
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 8,
    zIndex: 1,
  },
  heroDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
    maxWidth: width * 0.9,
  },
  patternDecor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  decorStar1: {
    position: 'absolute',
    top: '20%',
    right: '15%',
  },
  decorStar2: {
    position: 'absolute',
    top: '35%',
    left: '20%',
  },
  decorStar3: {
    position: 'absolute',
    bottom: '25%',
    right: '25%',
  },
  contentSection: {
    backgroundColor: '#FAFAFA',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 32,
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: (width - 60) / 2,
    ...Platform.select({
      ios: {
        shadowColor: '#0A7B4C',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 5,
        shadowColor: '#0A7B4C',
      },
    }),
    borderWidth: 1,
    borderColor: 'rgba(10, 123, 76, 0.1)',
  },
  primaryFeature: {
    width: width - 40,
    marginBottom: 8,
  },
  featureGradient: {
    width: '100%',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0A7B4C',
    marginTop: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
  featureTitleWhite: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginTop: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
  featureDescWhite: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 18,
  },
  actionSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  startButton: {
    borderRadius: 30,
    shadowColor: '#0A7B4C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 16,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    minWidth: width * 0.7,
    justifyContent: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  },
  bottomNote: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    fontWeight: '500',
  },
});
