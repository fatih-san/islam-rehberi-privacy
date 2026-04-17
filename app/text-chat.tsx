import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { databaseService } from '@/services/database';
import { IslamicAI } from '@/services/islamicAI';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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

const LOADING_MESSAGES = [
  'Yanıt hazırlanıyor',
  'Kaynaklara bakılıyor',
  'Düşünülüyor',
  'Cevap oluşturuluyor',
  'Bilgiler derleniyor',
  'Kaynaklar taranıyor',
];

function AnimatedLoadingIndicator() {
  const [messageIndex, setMessageIndex] = useState(0);
  const dot1 = useRef(new RNAnimated.Value(0.3)).current;
  const dot2 = useRef(new RNAnimated.Value(0.3)).current;
  const dot3 = useRef(new RNAnimated.Value(0.3)).current;
  const textOpacity = useRef(new RNAnimated.Value(1)).current;

  useEffect(() => {
    // Dot pulsing animation
    const animateDot = (dot: RNAnimated.Value, delay: number) =>
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.delay(delay),
          RNAnimated.timing(dot, { toValue: 1, duration: 400, useNativeDriver: true }),
          RNAnimated.timing(dot, { toValue: 0.3, duration: 400, useNativeDriver: true }),
        ])
      );
    const a1 = animateDot(dot1, 0);
    const a2 = animateDot(dot2, 200);
    const a3 = animateDot(dot3, 400);
    a1.start(); a2.start(); a3.start();
    return () => { a1.stop(); a2.stop(); a3.stop(); };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out → change text → fade in
      RNAnimated.timing(textOpacity, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => {
        setMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
        RNAnimated.timing(textOpacity, { toValue: 1, duration: 250, useNativeDriver: true }).start();
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.loadingContainer}>
      <View style={styles.typingDots}>
        <RNAnimated.View style={[styles.dot, { opacity: dot1 }]} />
        <RNAnimated.View style={[styles.dot, { opacity: dot2 }]} />
        <RNAnimated.View style={[styles.dot, { opacity: dot3 }]} />
      </View>
      <RNAnimated.Text style={[styles.loadingText, { opacity: textOpacity }]}>
        {LOADING_MESSAGES[messageIndex]}...
      </RNAnimated.Text>
    </View>
  );
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function TextChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Selamu aleyküm! Yazılı sohbete hoş geldiniz. İslam hakkında merak ettiğiniz her şeyi yazarak sorabilirsiniz. Kuran, Hadis ve İslam fıkhı kaynaklarından yanıt vereceğim.',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');

  const flatListRef = useRef<FlatList>(null);
  const islamicAI = useRef(new IslamicAI()).current;

  useEffect(() => {
    initializeSession();
  }, []);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const initializeSession = async () => {
    try {
      await databaseService.initialize();
      const sessionId = await databaseService.createChatSession('Yazılı Sohbet');
      setCurrentSessionId(sessionId);
    } catch (error) {
      console.error('Session init error:', error);
      setCurrentSessionId(Date.now().toString());
    }
  };

  const sendMessage = async () => {
    const text = inputText.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Kullanıcı mesajını kaydet
    try {
      await databaseService.saveChatMessage({
        text,
        isUser: true,
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId,
      });
    } catch (e) { /* ignore */ }

    try {
      const aiResponse = await islamicAI.processQuery(text);

      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, responseMessage]);

      // AI yanıtını kaydet
      try {
        await databaseService.saveChatMessage({
          text: aiResponse.text,
          isUser: false,
          timestamp: new Date().toISOString(),
          sessionId: currentSessionId,
        });
      } catch (e) { /* ignore */ }
    } catch (error) {
      console.error('AI Error:', error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyMessageText = async (text: string) => {
    try {
      await Clipboard.setStringAsync(text);
      if (Platform.OS !== 'web') Vibration.vibrate(50);
      Alert.alert('', 'Metin kopyalandı!', [{ text: 'Tamam' }], { cancelable: true });
    } catch (_e) { /* ignore */ }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onLongPress={() => copyMessageText(item.text)}
      delayLongPress={400}
    >
    <View style={[styles.msgContainer, item.isUser ? styles.userMsg : styles.aiMsg]}>
      {!item.isUser && (
        <View style={styles.aiAvatar}>
          <Ionicons name="moon" size={14} color="white" />
        </View>
      )}
      <View style={[styles.msgBubble, item.isUser ? styles.userBubble : styles.aiBubble]}>
        <ThemedText style={[styles.msgText, item.isUser ? styles.userMsgText : styles.aiMsgText]}>
          {item.text}
        </ThemedText>
        <ThemedText style={[styles.timestamp, item.isUser && { color: 'rgba(255,255,255,0.7)' }]}>
          {item.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
        </ThemedText>
      </View>
    </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Ionicons name="chatbubble-ellipses" size={22} color="#0A7B4C" />
          <ThemedText style={styles.headerTitle}>Yazılı Sohbet</ThemedText>
        </View>
        <View style={{ width: 40 }} />
      </ThemedView>

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Mesajlar */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Loading */}
        {isLoading && <AnimatedLoadingIndicator />}

        {/* Input */}
        <ThemedView style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="İslam hakkında sorunuzu yazın..."
            multiline
            maxLength={1000}
            editable={!isLoading}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity
            style={[styles.sendBtn, { opacity: inputText.trim() && !isLoading ? 1 : 0.4 }]}
            onPress={sendMessage}
            disabled={!inputText.trim() || isLoading}
          >
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </ThemedView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10,123,76,0.1)',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  backBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(10,123,76,0.1)',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0A7B4C',
  },
  chatContainer: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 8,
  },
  msgContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  userMsg: {
    justifyContent: 'flex-end',
  },
  aiMsg: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#0A7B4C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  msgBubble: {
    maxWidth: '78%',
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: '#0A7B4C',
    borderBottomRightRadius: 4,
    marginLeft: 'auto',
  },
  aiBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(10,123,76,0.15)',
  },
  msgText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userMsgText: {
    color: 'white',
  },
  aiMsgText: {
    color: '#1a1a1a',
  },
  timestamp: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 8,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A7B4C',
  },
  loadingText: {
    fontStyle: 'italic',
    color: '#666',
    fontSize: 13,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: 'rgba(10,123,76,0.1)',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(10,123,76,0.25)',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 120,
    fontSize: 15,
    backgroundColor: '#F5F7FA',
  },
  sendBtn: {
    backgroundColor: '#0A7B4C',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
