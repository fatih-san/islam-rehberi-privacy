import { ThemedText } from '@/components/themed-text';
import { audioService, TranscriptionErrorCode, VoiceSettings } from '@/services/audio';
import { databaseService } from '@/services/database';
import { IslamicAI } from '@/services/islamicAI';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import * as Clipboard from 'expo-clipboard';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Dimensions,
    FlatList,
    Platform,
    Animated as RNAnimated,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Vibration,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ORB_SIZE = SCREEN_WIDTH * 0.45;

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

type ConversationState = 'idle' | 'listening' | 'processing' | 'speaking';

export default function LiveChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [conversationState, setConversationState] = useState<ConversationState>('idle');
  const [showTextInput, setShowTextInput] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [autoListenEnabled, setAutoListenEnabled] = useState(true);
  const [subtitleText, setSubtitleText] = useState('');

  const flatListRef = useRef<FlatList>(null);
  const islamicAI = useRef(new IslamicAI()).current;
  const isMountedRef = useRef(true);
  const maxRecordTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Stale closure sorununu önlemek için state'i ref ile de tutar
  const conversationStateRef = useRef<ConversationState>('idle');

  // Orb animasyonlari
  const orbScale = useRef(new RNAnimated.Value(1)).current;
  const orbOpacity = useRef(new RNAnimated.Value(0.6)).current;
  const orbGlow = useRef(new RNAnimated.Value(0)).current;
  const ring1Scale = useRef(new RNAnimated.Value(1)).current;
  const ring1Opacity = useRef(new RNAnimated.Value(0)).current;
  const ring2Scale = useRef(new RNAnimated.Value(1)).current;
  const ring2Opacity = useRef(new RNAnimated.Value(0)).current;
  const ring3Scale = useRef(new RNAnimated.Value(1)).current;
  const ring3Opacity = useRef(new RNAnimated.Value(0)).current;
  const subtitleOpacity = useRef(new RNAnimated.Value(0)).current;
  const orbAnimRef = useRef<RNAnimated.CompositeAnimation | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    initializeSession();
    startIdleBreathing();
    // Sayfa açılınca kısa bir gecikmeyle otomatik dinlemeye başla
    const autoStartTimer = setTimeout(() => {
      if (isMountedRef.current) {
        startListening();
      }
    }, 1200);
    return () => {
      isMountedRef.current = false;
      clearTimeout(autoStartTimer);
      stopAllAnimations();
      audioService.cleanup();
    };
  }, []);

  useEffect(() => {
    updateOrbForState(conversationState);
  }, [conversationState]);

  // ========== SESSION ==========

  const initializeSession = async () => {
    try {
      await databaseService.initialize();
      const sessionId = await databaseService.createChatSession('Akilli Sohbet');
      setCurrentSessionId(sessionId);
      showSubtitle('Mikrofona dokunun, sohbet baslasin...');
    } catch (error) {
      console.error('Session init error:', error);
      // Database başarısız olsa bile çalışmaya devam et
      setCurrentSessionId(Date.now().toString());
      showSubtitle('Mikrofona dokunun, sohbet baslasin...');
    }
  };

  // ========== MESAJ YONETIMI ==========

  const addAIMessage = (text: string) => {
    const msg: Message = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
  };

  const addUserMessage = (text: string) => {
    const msg: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
  };

  // ========== ALT YAZI ==========

  const showSubtitle = (text: string) => {
    setSubtitleText(text);
    RNAnimated.timing(subtitleOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const hideSubtitle = () => {
    RNAnimated.timing(subtitleOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setSubtitleText(''));
  };

  // ========== ORB ANIMASYONLARI ==========

  const stopAllAnimations = () => {
    orbAnimRef.current?.stop();
    orbScale.stopAnimation();
    orbOpacity.stopAnimation();
    orbGlow.stopAnimation();
    ring1Scale.stopAnimation();
    ring1Opacity.stopAnimation();
    ring2Scale.stopAnimation();
    ring2Opacity.stopAnimation();
    ring3Scale.stopAnimation();
    ring3Opacity.stopAnimation();
  };

  const startIdleBreathing = () => {
    orbAnimRef.current = RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 1.05, duration: 2000, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 0.7, duration: 2000, useNativeDriver: true }),
        ]),
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 0.95, duration: 2000, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 0.5, duration: 2000, useNativeDriver: true }),
        ]),
      ])
    );
    orbAnimRef.current.start();
  };

  const startListeningAnimation = () => {
    stopAllAnimations();
    orbAnimRef.current = RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 1.15, duration: 500, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        ]),
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 0.9, duration: 500, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 0.7, duration: 500, useNativeDriver: true }),
        ]),
      ])
    );
    orbAnimRef.current.start();

    const createRingAnim = (scale: RNAnimated.Value, opacity: RNAnimated.Value, delay: number) =>
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.delay(delay),
          RNAnimated.parallel([
            RNAnimated.timing(scale, { toValue: 2.2, duration: 1500, useNativeDriver: true }),
            RNAnimated.sequence([
              RNAnimated.timing(opacity, { toValue: 0.5, duration: 300, useNativeDriver: true }),
              RNAnimated.timing(opacity, { toValue: 0, duration: 1200, useNativeDriver: true }),
            ]),
          ]),
          RNAnimated.parallel([
            RNAnimated.timing(scale, { toValue: 1, duration: 0, useNativeDriver: true }),
            RNAnimated.timing(opacity, { toValue: 0, duration: 0, useNativeDriver: true }),
          ]),
        ])
      );

    createRingAnim(ring1Scale, ring1Opacity, 0).start();
    createRingAnim(ring2Scale, ring2Opacity, 500).start();
    createRingAnim(ring3Scale, ring3Opacity, 1000).start();
  };

  const startProcessingAnimation = () => {
    stopAllAnimations();
    orbAnimRef.current = RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(orbGlow, { toValue: 1, duration: 800, useNativeDriver: true }),
        RNAnimated.timing(orbGlow, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    );
    orbAnimRef.current.start();
    RNAnimated.timing(orbScale, { toValue: 0.85, duration: 400, useNativeDriver: true }).start();
    RNAnimated.timing(orbOpacity, { toValue: 0.9, duration: 400, useNativeDriver: true }).start();
  };

  const startSpeakingAnimation = () => {
    stopAllAnimations();
    orbAnimRef.current = RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 1.2, duration: 350, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        ]),
        RNAnimated.parallel([
          RNAnimated.timing(orbScale, { toValue: 1.0, duration: 350, useNativeDriver: true }),
          RNAnimated.timing(orbOpacity, { toValue: 0.75, duration: 350, useNativeDriver: true }),
        ]),
      ])
    );
    orbAnimRef.current.start();
  };

  const updateOrbForState = (state: ConversationState) => {
    switch (state) {
      case 'listening':
        startListeningAnimation();
        break;
      case 'processing':
        startProcessingAnimation();
        break;
      case 'speaking':
        startSpeakingAnimation();
        break;
      default:
        stopAllAnimations();
        startIdleBreathing();
        break;
    }
  };

  // ========== ORB RENKLERI ==========

  const getOrbColors = (): [string, string, string] => {
    switch (conversationState) {
      case 'listening':
        return ['#FF4B6E', '#FF2D55', '#E91E63'];
      case 'processing':
        return ['#FFB74D', '#FF9800', '#F57C00'];
      case 'speaking':
        return ['#4ECDC4', '#26A69A', '#00897B'];
      default:
        return ['#667eea', '#764ba2', '#6B73FF'];
    }
  };

  // ========== SES ISLEMLERI ==========

  const setStateAndRef = (state: ConversationState) => {
    conversationStateRef.current = state;
    setConversationState(state);
  };

  const startListening = async () => {
    // Ref kullan: stale closure sorununu önler
    if (conversationStateRef.current !== 'idle') {
      console.log('startListening atlandı, mevcut state:', conversationStateRef.current);
      return;
    }

    try {
      // Önce izin kontrol et
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        showSubtitle('Mikrofon izni gerekli! Ayarlardan izin verin.');
        return;
      }

      // Dinlemeyi başlat (on-device STT birincil, API fallback)
      const started = await audioService.beginListening((partialText) => {
        // Canlı partial transcript göster
        if (isMountedRef.current && conversationStateRef.current === 'listening') {
          showSubtitle('🎤 ' + partialText);
        }
      });
      if (!started) {
        showSubtitle('Mikrofon başlatılamadı. Tekrar deneyin.');
        return;
      }

      setStateAndRef('listening');
      showSubtitle('🎤 Dinliyorum... Durdurmak için dokunun');

      if (Platform.OS !== 'web') {
        Vibration.vibrate(100);
      }

      // Maksimum 30 saniye sonra otomatik durdur (güvenlik)
      maxRecordTimerRef.current = setTimeout(() => {
        if (isMountedRef.current && audioService.getIsRecording()) {
          finishListening();
        }
      }, 30000);
    } catch (error) {
      console.error('Listening error:', error);
      if (isMountedRef.current) {
        setStateAndRef('idle');
        showSubtitle('Bir hata olustu.');
      }
    }
  };

  // Dinlemeyi bitir ve transkript et
  const finishListening = async () => {
    if (maxRecordTimerRef.current) {
      clearTimeout(maxRecordTimerRef.current);
      maxRecordTimerRef.current = null;
    }

    try {
      setStateAndRef('processing');
      showSubtitle('Sesiniz işleniyor...');

      if (Platform.OS !== 'web') {
        Vibration.vibrate(50);
      }

      const transcribedText = await audioService.finishListeningAndTranscribe();

      if (!isMountedRef.current) return;

      if (transcribedText && transcribedText.trim()) {
        showSubtitle('"' + transcribedText.trim() + '"');
        await processUserInput(transcribedText.trim());
      } else {
        setStateAndRef('idle');

        // Hata tipine göre uygun mesaj göster
        const errCode: TranscriptionErrorCode | null = audioService.getLastTranscriptionError();
        const errMsg = getTranscriptionErrorMessage(errCode);
        showSubtitle(errMsg);

        // Kalıcı hatalar (API key yok, izin yok) → otomatik dinleme YAPMA
        const permanentErrors: TranscriptionErrorCode[] = ['NO_API_KEY', 'PERMISSION_DENIED'];
        const isPermanent = errCode !== null && permanentErrors.includes(errCode);

        if (!isPermanent && autoListenEnabled && !showTextInput) {
          setTimeout(() => {
            if (isMountedRef.current && conversationStateRef.current === 'idle') {
              showSubtitle('Sizi dinliyorum...');
              startListening();
            }
          }, 2500);
        } else {
          setTimeout(() => {
            if (isMountedRef.current) hideSubtitle();
          }, isPermanent ? 6000 : 2500);
        }
      }
    } catch (error) {
      console.error('finishListening error:', error);
      if (isMountedRef.current) {
        setStateAndRef('idle');
        showSubtitle('Bir hata oluştu.');
      }
    }
  };

  const stopListening = async () => {
    if (maxRecordTimerRef.current) {
      clearTimeout(maxRecordTimerRef.current);
      maxRecordTimerRef.current = null;
    }
    try {
      await audioService.cancelRecording();
      setStateAndRef('idle');
      showSubtitle('Mikrofona dokunun...');
    } catch (error) {
      console.error('Stop listening error:', error);
      setStateAndRef('idle');
    }
  };

  const processUserInput = async (text: string) => {
    addUserMessage(text);
    setStateAndRef('processing');
    showSubtitle('Dusunuyorum...');

    try {
      await databaseService.saveChatMessage({
        text,
        isUser: true,
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId,
      });
    } catch (e) {
      /* ignore */
    }

    try {
      const aiResponse = await islamicAI.processQuery(text);

      if (!isMountedRef.current) return;

      addAIMessage(aiResponse.text);
      const shortResponse =
        aiResponse.text.length > 150 ? aiResponse.text.slice(0, 150) + '...' : aiResponse.text;
      showSubtitle(shortResponse);

      try {
        await databaseService.saveChatMessage({
          text: aiResponse.text,
          isUser: false,
          timestamp: new Date().toISOString(),
          sessionId: currentSessionId,
        });
      } catch (e) {
        /* ignore */
      }

      setStateAndRef('speaking');
      try {
        const voiceSettings: VoiceSettings = {
          language: 'tr-TR',
          speed: 0.85,
          pitch: 1.0,
        };
        await audioService.speak(aiResponse.text, voiceSettings);
      } catch (e) {
        console.error('Speech error:', e);
      }

      if (isMountedRef.current) {
        if (autoListenEnabled && !showTextInput) {
          // Önce idle'a geç, sonra dinlemeye başla
          setStateAndRef('idle');
          showSubtitle('Sizi dinliyorum...');
          setTimeout(() => {
            if (isMountedRef.current && conversationStateRef.current === 'idle') {
              startListening();
            }
          }, 600);
        } else {
          setStateAndRef('idle');
          showSubtitle('Mikrofona dokunun...');
        }
      }
    } catch (error) {
      console.error('AI Error:', error);
      if (isMountedRef.current) {
        addAIMessage('Uzgunum, bir hata olustu. Lutfen tekrar deneyin.');
        setStateAndRef('idle');
        showSubtitle('Bir hata olustu.');
      }
    }
  };

  const sendTextMessage = async () => {
    const text = inputText.trim();
    if (!text || conversationState === 'processing') return;
    setInputText('');
    setShowTextInput(false);
    await processUserInput(text);
  };

  const stopSpeaking = async () => {
    try {
      await audioService.stopSpeaking();
      setStateAndRef('idle');
      showSubtitle('Mikrofona dokunun...');
    } catch (error) {
      console.error('Stop speaking error:', error);
      setStateAndRef('idle');
    }
  };

  const handleOrbPress = () => {
    if (conversationState === 'listening') {
      // Dinlemeyi bitir ve transkript et
      finishListening();
    } else if (conversationState === 'speaking') {
      interruptAndListen();
    } else if (conversationState === 'idle') {
      startListening();
    }
  };

  const interruptAndListen = async () => {
    try {
      await audioService.stopSpeaking();
      // Önce idle'a geç, sonra dinlemeye başla
      setStateAndRef('idle');
      showSubtitle('Sizi dinliyorum...');
      setTimeout(() => {
        if (isMountedRef.current && conversationStateRef.current === 'idle') {
          startListening();
        }
      }, 300);
    } catch (error) {
      console.error('Interrupt error:', error);
      setStateAndRef('idle');
    }
  };

  // ========== DURUM METNI ==========

  const getTranscriptionErrorMessage = (errCode: TranscriptionErrorCode | null): string => {
    switch (errCode) {
      case 'PERMISSION_DENIED':
        return '🔒 Mikrofon izni verilmemiş. Ayarlardan mikrofon iznini açın.';
      case 'RECORD_FAILED':
        return '⚠️ Kayıt başlatılamadı. Uygulamayı yeniden açıp deneyin.';
      case 'TOO_SHORT':
        return 'Çok kısa konuştunuz. Biraz daha uzun konuşun.';
      case 'SILENT':
        return '🔇 Mikrofon ses almıyor. Mikrofonu kontrol edin veya yakınında konuşun.';
      case 'NO_FILE':
      case 'FILE_TOO_SMALL':
        return '⚠️ Ses kaydı oluşturulamadı. Başka bir uygulama mikrofonu kullanıyor olabilir.';
      case 'NO_API_KEY':
        return '⚠️ API key girilmemiş! Ayarlardan Gemini veya Groq API key ekleyin.';
      case 'GEMINI_ERROR':
        return '⚠️ Gemini API hatası. Key ve internet bağlantınızı kontrol edin.';
      case 'GROQ_ERROR':
        return '⚠️ Groq API hatası. Key ve internet bağlantınızı kontrol edin.';
      case 'NO_SPEECH':
        return 'Konuşma algılanamadı. Daha net ve yakından konuşmayı deneyin.';
      case 'TIMEOUT':
        return '⏱️ Bağlantı zaman aşımı. İnternet bağlantınızı kontrol edin.';
      case 'SPEECH_ENGINE_ERROR':
        return '⚠️ Konuşma motoru hatası. Uygulamayı yeniden başlatın veya Google uygulamasını güncelleyin.';
      default:
        return 'Ses algılanamadı. Tekrar deneyin.';
    }
  };

  const getStatusLabel = () => {
    switch (conversationState) {
      case 'listening':
        return 'Dinleniyor';
      case 'processing':
        return 'Dusunuluyor';
      case 'speaking':
        return 'Konusuluyor';
      default:
        return 'Hazir';
    }
  };

  const copyMessageText = async (text: string) => {
    try {
      await Clipboard.setStringAsync(text);
      if (Platform.OS !== 'web') Vibration.vibrate(50);
      showSubtitle('Metin kopyalandı!');
      setTimeout(() => { if (isMountedRef.current) hideSubtitle(); }, 1500);
    } catch (_e) {
      // ignore
    }
  };

  // ========== TRANSCRIPT RENDER ==========

  const renderTranscriptMessage = ({ item }: { item: Message }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onLongPress={() => copyMessageText(item.text)}
      delayLongPress={400}
    >
      <View style={[st.transcriptMsg, item.isUser ? st.transcriptUser : st.transcriptAI]}>
      <ThemedText
        style={[st.transcriptText, item.isUser ? st.transcriptUserText : st.transcriptAIText]}
      >
        {item.text}
      </ThemedText>
      <ThemedText style={st.transcriptTime}>
        {item.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
      </ThemedText>
    </View>
    </TouchableOpacity>
  );

  // ========== ANA RENDER ==========

  const orbColors = getOrbColors();

  // Konusma gecmisi gorunumu
  if (showTranscript) {
    return (
      <SafeAreaView style={st.container}>
        <View style={st.transcriptHeader}>
          <TouchableOpacity onPress={() => setShowTranscript(false)} style={st.headerBtn}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <ThemedText style={st.transcriptTitle}>Konusma Gecmisi</ThemedText>
          <View style={{ width: 38 }} />
        </View>
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderTranscriptMessage}
          keyExtractor={(item) => item.id}
          style={st.transcriptList}
          contentContainerStyle={st.transcriptContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />
        <TouchableOpacity style={st.backToOrbBtn} onPress={() => setShowTranscript(false)}>
          <Ionicons name="radio-button-on" size={18} color="#667eea" />
          <ThemedText style={st.backToOrbText}>Sohbete Don</ThemedText>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Ana gorunum
  return (
    <SafeAreaView style={st.container}>
      {/* Ust Bar */}
      <View style={st.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={st.headerBtn}>
          <Ionicons name="close" size={24} color="rgba(255,255,255,0.7)" />
        </TouchableOpacity>

        <View style={st.statusPill}>
          <View style={[st.statusDot, { backgroundColor: orbColors[0] }]} />
          <ThemedText style={st.statusLabel}>{getStatusLabel()}</ThemedText>
        </View>

        <View style={st.topBarRight}>
          <TouchableOpacity
            onPress={() => setAutoListenEnabled(!autoListenEnabled)}
            style={[st.headerBtn, autoListenEnabled && st.headerBtnActive]}
          >
            <Ionicons
              name={autoListenEnabled ? 'repeat' : 'repeat-outline'}
              size={18}
              color={autoListenEnabled ? '#4ECDC4' : 'rgba(255,255,255,0.5)'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowTranscript(true)} style={st.headerBtn}>
            <Ionicons name="chatbubbles-outline" size={18} color="rgba(255,255,255,0.5)" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Orb Alani */}
      <View style={st.orbContainer}>
        {/* Yayilan halkalar */}
        <RNAnimated.View
          style={[
            st.orbRing,
            {
              transform: [{ scale: ring1Scale }],
              opacity: ring1Opacity,
              borderColor: orbColors[0],
            },
          ]}
        />
        <RNAnimated.View
          style={[
            st.orbRing,
            {
              transform: [{ scale: ring2Scale }],
              opacity: ring2Opacity,
              borderColor: orbColors[1],
            },
          ]}
        />
        <RNAnimated.View
          style={[
            st.orbRing,
            {
              transform: [{ scale: ring3Scale }],
              opacity: ring3Opacity,
              borderColor: orbColors[2],
            },
          ]}
        />

        {/* Dis glow */}
        <RNAnimated.View
          style={[
            st.orbGlow,
            {
              opacity: RNAnimated.add(
                orbOpacity.interpolate({ inputRange: [0, 1], outputRange: [0, 0.15] }),
                orbGlow.interpolate({ inputRange: [0, 1], outputRange: [0, 0.3] })
              ),
              transform: [
                {
                  scale: orbScale.interpolate({
                    inputRange: [0.85, 1.2],
                    outputRange: [1.05, 1.4],
                    extrapolate: 'clamp',
                  }),
                },
              ],
              backgroundColor: orbColors[0],
            },
          ]}
        />

        {/* Ana orb */}
        <TouchableOpacity
          onPress={handleOrbPress}
          disabled={conversationState === 'processing'}
          activeOpacity={0.8}
        >
          <RNAnimated.View style={{ transform: [{ scale: orbScale }], opacity: orbOpacity }}>
            <LinearGradient
              colors={orbColors}
              style={st.orb}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons
                name={
                  conversationState === 'listening'
                    ? 'radio'
                    : conversationState === 'speaking'
                    ? 'volume-high'
                    : conversationState === 'processing'
                    ? 'ellipsis-horizontal'
                    : 'mic'
                }
                size={ORB_SIZE * 0.3}
                color="rgba(255,255,255,0.9)"
              />
            </LinearGradient>
          </RNAnimated.View>
        </TouchableOpacity>

        {/* Durum ipucu */}
        <ThemedText style={st.orbHint}>
          {conversationState === 'listening'
            ? 'Durdurmak icin dokunun'
            : conversationState === 'speaking'
            ? 'Araya girmek icin dokunun'
            : conversationState === 'processing'
            ? ''
            : 'Konusmak icin dokunun'}
        </ThemedText>
      </View>

      {/* Alt Yazi Alani */}
      <RNAnimated.View style={[st.subtitleArea, { opacity: subtitleOpacity }]}>
        <ThemedText style={st.subtitleText} numberOfLines={4}>
          {subtitleText}
        </ThemedText>
      </RNAnimated.View>

      {/* Alt Kontrol Cubugu */}
      <View style={st.bottomBar}>
        {showTextInput ? (
          <View style={st.textInputRow}>
            <TextInput
              style={st.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Sorunuzu yazin..."
              placeholderTextColor="rgba(255,255,255,0.3)"
              multiline
              maxLength={1000}
              editable={conversationState !== 'processing'}
              onSubmitEditing={sendTextMessage}
            />
            <TouchableOpacity
              style={[st.sendBtn, { opacity: inputText.trim() ? 1 : 0.3 }]}
              onPress={sendTextMessage}
              disabled={!inputText.trim() || conversationState === 'processing'}
            >
              <Ionicons name="send" size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowTextInput(false)} style={st.closeInputBtn}>
              <Ionicons name="close-circle" size={22} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={st.bottomActions}>
            <TouchableOpacity onPress={() => setShowTextInput(true)} style={st.bottomActionBtn}>
              <Ionicons name="keypad-outline" size={22} color="rgba(255,255,255,0.5)" />
              <ThemedText style={st.bottomBtnLabel}>Yaz</ThemedText>
            </TouchableOpacity>

            {conversationState === 'speaking' && (
              <TouchableOpacity onPress={stopSpeaking} style={st.bottomActionBtn}>
                <Ionicons name="stop-circle-outline" size={22} color="#FF4B6E" />
                <ThemedText style={[st.bottomBtnLabel, { color: '#FF4B6E' }]}>Durdur</ThemedText>
              </TouchableOpacity>
            )}

            {messages.length > 0 && (
              <TouchableOpacity onPress={() => setShowTranscript(true)} style={st.bottomActionBtn}>
                <Ionicons name="document-text-outline" size={22} color="rgba(255,255,255,0.5)" />
                <ThemedText style={st.bottomBtnLabel}>Gecmis</ThemedText>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

// ============= STILLER =============

const st = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },

  // Ust Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerBtn: {
    padding: 8,
    borderRadius: 20,
  },
  headerBtnActive: {
    backgroundColor: 'rgba(78,205,196,0.15)',
  },
  topBarRight: {
    flexDirection: 'row',
    gap: 4,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },

  // Orb Alani
  orbContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbRing: {
    position: 'absolute',
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    borderWidth: 1.5,
    borderColor: '#667eea',
  },
  orbGlow: {
    position: 'absolute',
    width: ORB_SIZE * 1.5,
    height: ORB_SIZE * 1.5,
    borderRadius: ORB_SIZE * 0.75,
    opacity: 0.15,
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  orbHint: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.35)',
    marginTop: 24,
    letterSpacing: 0.5,
  },

  // Alt Yazi
  subtitleArea: {
    paddingHorizontal: 32,
    paddingBottom: 12,
    minHeight: 80,
    justifyContent: 'center',
  },
  subtitleText: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    fontWeight: '400',
  },

  // Alt Kontrol
  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 16 : 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
  },
  bottomActionBtn: {
    alignItems: 'center',
    gap: 4,
  },
  bottomBtnLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
  },
  textInputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 12,
    maxHeight: 100,
    fontSize: 15,
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  sendBtn: {
    backgroundColor: '#667eea',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeInputBtn: {
    paddingVertical: 10,
  },

  // Transcript
  transcriptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  transcriptTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
  },
  transcriptList: {
    flex: 1,
  },
  transcriptContent: {
    padding: 16,
  },
  transcriptMsg: {
    marginBottom: 12,
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
  },
  transcriptUser: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(102,126,234,0.25)',
    borderBottomRightRadius: 4,
  },
  transcriptAI: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderBottomLeftRadius: 4,
  },
  transcriptText: {
    fontSize: 14,
    lineHeight: 20,
  },
  transcriptUserText: {
    color: '#B3C4FF',
  },
  transcriptAIText: {
    color: 'rgba(255,255,255,0.8)',
  },
  transcriptTime: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.3)',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  backToOrbBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  backToOrbText: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '500',
  },
});
