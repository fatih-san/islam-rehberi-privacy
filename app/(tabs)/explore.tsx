import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { audioService, VoiceSettings } from '@/services/audio';
import { databaseService, UserSettings } from '@/services/database';
import { IslamicAI } from '@/services/islamicAI';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Animated as RNAnimated,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Vibration,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  audioUrl?: string;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Selamu aleyküm! Ben İslam Rehberi yapay zekasıyım. Size koşulsuz şartsız hizmet edeceğim. İslam hakkında her türlü sorunuzu yanıtlarım. Ayrıca sesli konuşabiliriz! Nasıl yardımcı olabilirim?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [userSettings, setUserSettings] = useState<UserSettings>({
    voiceEnabled: true,
    voiceType: 'tr-TR',
    voiceSpeed: 0.8,
    voicePitch: 1.0,
    theme: 'auto',
    autoSpeech: true,
    fontSize: 16,
    language: 'tr'
  });

  const flatListRef = useRef<FlatList>(null);
  const islamicAI = new IslamicAI();
  const recordingAnimation = useRef(new RNAnimated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      initializeChat();
      return () => {
        cleanupResources();
      };
    }, [])
  );

  useEffect(() => {
    loadUserSettings();
  }, []);

  const initializeChat = async () => {
    try {
      const sessionId = await databaseService.createChatSession('Yeni Sohbet');
      setCurrentSessionId(sessionId);
    } catch (error) {
      console.error('Error initializing chat:', error);
    }
  };

  const loadUserSettings = async () => {
    try {
      const settings = await databaseService.getUserSettings();
      setUserSettings(settings);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const cleanupResources = async () => {
    try {
      await audioService.cleanup();
    } catch (error) {
      console.error('Error cleaning up resources:', error);
    }
  };

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputText.trim();
    if (textToSend === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Save user message to database
    try {
      await databaseService.saveChatMessage({
        text: textToSend,
        isUser: true,
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId
      });
    } catch (error) {
      console.error('Error saving message:', error);
    }

    try {
      // AI'dan yanıt al
      const aiResponse = await islamicAI.processQuery(textToSend);
      
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, responseMessage]);
      setIsLoading(false);

      // Save AI response to database
      await databaseService.saveChatMessage({
        text: aiResponse.text,
        isUser: false,
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId
      });
      
      // Yapay zeka cevabını sesli oku (ayarlara göre)
      if (userSettings.voiceEnabled && userSettings.autoSpeech) {
        await speakText(aiResponse.text);
      }
      
    } catch (error) {
      console.error('AI Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  const speakText = async (text: string) => {
    try {
      setIsSpeaking(true);
      const voiceSettings: VoiceSettings = {
        language: userSettings.voiceType,
        speed: userSettings.voiceSpeed,
        pitch: userSettings.voicePitch
      };
      
      await audioService.speak(text, voiceSettings);
      setIsSpeaking(false);
    } catch (error) {
      console.error('Speech error:', error);
      setIsSpeaking(false);
    }
  };

  const toggleRecording = async () => {
    try {
      if (isRecording || isListening) {
        // İptal et
        await audioService.cancelRecording();
        setIsRecording(false);
        setIsListening(false);
        stopRecordingAnimation();
        return;
      }

      // Önce izin kontrol et
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Mikrofon İzni', 'Ses tanıma için mikrofon iznine ihtiyaç var. Lütfen ayarlardan mikrofon iznini verin.');
        return;
      }

      // Konuşma tanımayı doğrudan başlat
      setIsRecording(true);
      setIsListening(true);
      startRecordingAnimation();

      if (Platform.OS !== 'web') {
        Vibration.vibrate(100);
      }

      const transcribedText = await audioService.recognizeSpeech(5000);
      setIsRecording(false);
      setIsListening(false);
      stopRecordingAnimation();

      if (transcribedText && transcribedText.trim()) {
        await sendMessage(transcribedText.trim());
      } else {
        Alert.alert('Bilgi', 'Ses tanınamadı. Lütfen mikrofona yakın ve net konuşun, ardından tekrar deneyin.');
      }
    } catch (error) {
      console.error('Recording error:', error);
      setIsRecording(false);
      setIsListening(false);
      stopRecordingAnimation();
    }
  };

  const startRecordingAnimation = () => {
    RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(recordingAnimation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        RNAnimated.timing(recordingAnimation, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  };

  const stopRecordingAnimation = () => {
    recordingAnimation.stopAnimation();
    recordingAnimation.setValue(0);
  };

  const stopSpeaking = async () => {
    try {
      await audioService.stopSpeaking();
      setIsSpeaking(false);
    } catch (error) {
      console.error('Stop speaking error:', error);
    }
  };

  const speakMessage = async (text: string) => {
    if (isSpeaking) {
      await stopSpeaking();
    } else {
      await speakText(text);
    }
  };

  const clearChat = () => {
    Alert.alert(
      'Sohbeti Temizle',
      'Mevcut sohbet temizlenecek. Devam etmek istediğinize emin misiniz?',
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Temizle',
          style: 'destructive',
          onPress: () => {
            setMessages([
              {
                id: '1',
                text: 'Selamu aleyküm! Yeni bir sohbet başlattık. Size nasıl yardımcı olabilirim?',
                isUser: false,
                timestamp: new Date(),
              },
            ]);
            initializeChat(); // Yeni session oluştur
          },
        },
      ]
    );
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageContainer, item.isUser ? styles.userMessage : styles.aiMessage]}>
      <ThemedText 
        style={[
          styles.messageText, 
          { fontSize: userSettings.fontSize },
          item.isUser ? styles.userMessageText : styles.aiMessageText
        ]}
      >
        {item.text}
      </ThemedText>
      
      <View style={styles.messageFooter}>
        <ThemedText style={styles.timestamp}>
          {item.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
        </ThemedText>
        
        {!item.isUser && userSettings.voiceEnabled && (
          <TouchableOpacity 
            onPress={() => speakMessage(item.text)}
            style={styles.speakButton}
          >
            <Ionicons 
              name={isSpeaking ? "stop" : "volume-high"} 
              size={16} 
              color={isSpeaking ? "#dc3545" : "#0A7B4C"} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const recordingScale = recordingAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  const recordingOpacity = recordingAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.6],
  });

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/history')} style={styles.headerButton}>
          <Ionicons name="time-outline" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Ionicons name="moon" size={24} color="#0A7B4C" />
          <ThemedText type="subtitle" style={styles.headerTitle}>İslam Rehberi AI</ThemedText>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={clearChat} style={styles.headerButton}>
            <Ionicons name="refresh-outline" size={24} color="#0A7B4C" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/modal')} style={styles.headerButton}>
            <Ionicons name="settings-outline" size={24} color="#0A7B4C" />
          </TouchableOpacity>
        </View>
      </ThemedView>

      <KeyboardAvoidingView 
        style={styles.chatContainer} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          style={styles.messagesList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        />

        {/* Loading Indicator */}
        {isLoading && (
          <View style={styles.loadingContainer}>
            <View style={styles.typingIndicator}>
              <View style={[styles.typingDot, { animationDelay: '0ms' }]} />
              <View style={[styles.typingDot, { animationDelay: '150ms' }]} />
              <View style={[styles.typingDot, { animationDelay: '300ms' }]} />
            </View>
            <ThemedText style={styles.loadingText}>AI düşünüyor...</ThemedText>
          </View>
        )}

        {/* Listening Indicator */}
        {isListening && (
          <View style={styles.loadingContainer}>
            <ThemedText style={styles.loadingText}>Ses işleniyor...</ThemedText>
          </View>
        )}

        {/* Input Container */}
        <ThemedView style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.textInput, { fontSize: userSettings.fontSize }]}
              value={inputText}
              onChangeText={setInputText}
              placeholder="İslam hakkında sorunuzu yazın veya ses kaydı yapın..."
              multiline
              maxLength={1000}
            />
            
            <View style={styles.actionButtons}>
              {/* Voice Recording Button */}
              <RNAnimated.View style={[
                styles.recordButton,
                {
                  transform: [{ scale: recordingScale }],
                  opacity: recordingOpacity,
                  backgroundColor: isRecording ? '#dc3545' : '#0A7B4C'
                }
              ]}>
                <TouchableOpacity
                  onPress={toggleRecording}
                  style={styles.recordButtonInner}
                  disabled={isLoading}
                >
                  <Ionicons 
                    name={isRecording ? "stop" : "mic"} 
                    size={20} 
                    color="white" 
                  />
                </TouchableOpacity>
              </RNAnimated.View>

              {/* Send Button */}
              <TouchableOpacity 
                style={[
                  styles.sendButton, 
                  { opacity: inputText.trim() ? 1 : 0.5 }
                ]}
                onPress={() => sendMessage()}
                disabled={!inputText.trim() || isLoading || isRecording}
              >
                <Ionicons name="send" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Voice Status Indicator */}
          {(isSpeaking || isRecording || isListening) && (
            <View style={styles.voiceStatus}>
              {isSpeaking && (
                <View style={styles.statusItem}>
                  <Ionicons name="volume-high" size={16} color="#0A7B4C" />
                  <ThemedText style={styles.statusText}>Konuşuyor...</ThemedText>
                  <TouchableOpacity onPress={stopSpeaking}>
                    <Ionicons name="stop-circle" size={20} color="#dc3545" />
                  </TouchableOpacity>
                </View>
              )}
              
              {isRecording && (
                <View style={styles.statusItem}>
                  <Ionicons name="mic" size={16} color="#dc3545" />
                  <ThemedText style={styles.statusText}>Kaydediyor...</ThemedText>
                  <ThemedText style={styles.statusHint}>Durdurmak için tekrar basın</ThemedText>
                </View>
              )}
              
              {isListening && (
                <View style={styles.statusItem}>
                  <Ionicons name="ear" size={16} color="#0A7B4C" />
                  <ThemedText style={styles.statusText}>Dinliyor...</ThemedText>
                </View>
              )}
            </View>
          )}
        </ThemedView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: Platform.OS === 'android' ? 20 : 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10, 123, 76, 0.1)',
    backgroundColor: '#FFFFFF',
    elevation: Platform.OS === 'android' ? 4 : 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  headerTitle: {
    color: '#0A7B4C',
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: Platform.OS === 'android' ? '#FAFAFA' : 'transparent',
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginVertical: 6,
    maxWidth: '85%',
    padding: 14,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#0A7B4C',
    borderBottomRightRadius: 6,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(10, 123, 76, 0.1)',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: 'white',
  },
  aiMessageText: {
    color: '#0A7B4C',
  },
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  timestamp: {
    fontSize: 11,
    opacity: 0.6,
  },
  speakButton: {
    padding: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
  },
  loadingContainer: {
    padding: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A7B4C',
    opacity: 0.6,
  },
  loadingText: {
    fontStyle: 'italic',
    opacity: 0.6,
    color: '#0A7B4C',
  },
  inputContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(10, 123, 76, 0.1)',
    backgroundColor: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  textInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: 'rgba(10, 123, 76, 0.2)',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    maxHeight: 120,
    backgroundColor: '#FAFAFA',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  recordButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  recordButtonInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0A7B4C',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  voiceStatus: {
    marginTop: 12,
    padding: 12,
    backgroundColor: 'rgba(10, 123, 76, 0.05)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0A7B4C',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    flex: 1,
    color: '#0A7B4C',
    fontWeight: '500',
  },
  statusHint: {
    fontSize: 12,
    opacity: 0.6,
    fontStyle: 'italic',
  },
});
