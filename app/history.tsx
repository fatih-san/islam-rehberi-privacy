import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ChatSession, databaseService } from '@/services/database';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatHistoryScreen() {
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadChatSessions();
    }, [])
  );

  const loadChatSessions = async () => {
    try {
      setLoading(true);
      const sessions = await databaseService.getChatSessions();
      setChatSessions(sessions);
    } catch (error) {
      console.error('Error loading chat sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteChatSession = (sessionId: string, title: string) => {
    Alert.alert(
      'Sohbeti Sil',
      `"${title}" adlı sohbeti silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`,
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            try {
              await databaseService.deleteChatSession(sessionId);
              await loadChatSessions();
            } catch (error) {
              Alert.alert('Hata', 'Sohbet silinirken bir hata oluştu.');
            }
          },
        },
      ]
    );
  };

  const openChatSession = (sessionId: string) => {
    // Burada mevcut chat sayfasına sessionId ile yönlendirme yapılacak
    router.push('/(tabs)/explore');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return 'Bugün';
    } else if (diffDays === 2) {
      return 'Dün';
    } else if (diffDays <= 7) {
      return `${diffDays - 1} gün önce`;
    } else {
      return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  };

  const renderChatSession = ({ item }: { item: ChatSession }) => (
    <TouchableOpacity
      style={styles.sessionItem}
      onPress={() => openChatSession(item.id?.toString() || '')}
    >
      <ThemedView style={styles.sessionContent}>
        <ThemedView style={styles.sessionIcon}>
          <Ionicons name="chatbubbles" size={20} color="#0A7B4C" />
        </ThemedView>
        
        <ThemedView style={styles.sessionInfo}>
          <ThemedText style={styles.sessionTitle} numberOfLines={2}>
            {item.title}
          </ThemedText>
          <ThemedText style={styles.sessionDate}>
            {formatDate(item.updatedAt)}
          </ThemedText>
        </ThemedView>
        
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteChatSession(item.id?.toString() || '', item.title)}
        >
          <Ionicons name="trash-outline" size={20} color="#dc3545" />
        </TouchableOpacity>
      </ThemedView>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyState}>
      <Ionicons name="chatbubbles-outline" size={64} color="rgba(10, 123, 76, 0.3)" />
      <ThemedText style={styles.emptyTitle}>Henüz sohbet yok</ThemedText>
      <ThemedText style={styles.emptyDesc}>
        İlk sohbetinizi başlatmak için chat sayfasına gidin
      </ThemedText>
      <TouchableOpacity 
        style={styles.startChatButton}
        onPress={() => router.push('/(tabs)/explore')}
      >
        <Ionicons name="add" size={20} color="white" />
        <ThemedText style={styles.startChatText}>Yeni Sohbet</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Sohbet Geçmişi
        </ThemedText>
        <TouchableOpacity
          style={styles.newChatButton}
          onPress={() => router.push('/(tabs)/explore')}
        >
          <Ionicons name="add" size={24} color="#0A7B4C" />
        </TouchableOpacity>
      </ThemedView>

      {loading ? (
        <ThemedView style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>Sohbetler yükleniyor...</ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={chatSessions}
          renderItem={renderChatSession}
          keyExtractor={(item) => item.id?.toString() || ''}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10, 123, 76, 0.1)',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#0A7B4C',
    fontSize: 18,
    fontWeight: '600',
  },
  newChatButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    opacity: 0.6,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  sessionItem: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 123, 76, 0.05)',
    overflow: 'hidden',
  },
  sessionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  sessionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0A7B4C',
    marginBottom: 4,
  },
  sessionDate: {
    fontSize: 14,
    opacity: 0.6,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0A7B4C',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 16,
    opacity: 0.6,
    textAlign: 'center',
    marginBottom: 32,
  },
  startChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A7B4C',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  startChatText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
});