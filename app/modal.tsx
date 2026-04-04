import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { audioService } from '@/services/audio';
import { databaseService, UserSettings } from '@/services/database';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Switch,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const [settings, setSettings] = useState<UserSettings>({
    voiceEnabled: true,
    voiceType: 'tr-TR',
    voiceSpeed: 0.8,
    voicePitch: 1.0,
    theme: 'auto',
    autoSpeech: true,
    fontSize: 16,
    language: 'tr'
  });

  const [availableVoices, setAvailableVoices] = useState<any[]>([]);

  useEffect(() => {
    loadSettings();
    loadAvailableVoices();
  }, []);

  const loadSettings = async () => {
    try {
      const userSettings = await databaseService.getUserSettings();
      setSettings(userSettings);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const loadAvailableVoices = async () => {
    try {
      const voices = await audioService.getAvailableVoices();
      setAvailableVoices(voices);
    } catch (error) {
      console.error('Error loading voices:', error);
    }
  };

  const updateSetting = async (key: keyof UserSettings, value: any) => {
    try {
      const newSettings = { ...settings, [key]: value };
      setSettings(newSettings);
      await databaseService.updateUserSettings({ [key]: value });
    } catch (error) {
      console.error('Error updating setting:', error);
    }
  };

  const testVoice = async () => {
    try {
      await audioService.speak('Merhaba! Bu bir ses testi. Ses ayarlarınız nasıl duyuluyor?', {
        language: settings.voiceType,
        speed: settings.voiceSpeed,
        pitch: settings.voicePitch
      });
    } catch (error) {
      console.error('Voice test error:', error);
    }
  };

  const clearChatHistory = () => {
    Alert.alert(
      'Sohbet Geçmişini Temizle',
      'Tüm sohbet geçmişiniz silinecek. Bu işlem geri alınamaz. Devam etmek istediğinize emin misiniz?',
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Temizle',
          style: 'destructive',
          onPress: async () => {
            try {
              await databaseService.clearAllData();
              Alert.alert('Başarılı', 'Sohbet geçmişi temizlendi.');
            } catch (error) {
              Alert.alert('Hata', 'Sohbet geçmişi temizlenirken bir hata oluştu.');
            }
          },
        },
      ]
    );
  };

  const voiceOptions = audioService.getVoiceOptions(settings.language);

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>Ayarlar</ThemedText>
        <View style={styles.placeholder} />
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Yapay Zeka Bilgi */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="sparkles" size={20} color="#0A7B4C" /> Yapay Zeka Motoru
          </ThemedText>
          
          <ThemedView style={styles.aiStatusRow}>
            <Ionicons name="checkmark-circle" size={18} color="#28a745" />
            <ThemedText style={[styles.aiStatusText, { color: '#28a745' }]}>
              Bağımsız İslami AI aktif — Kuran, Hadis, Ansiklopedi veritabanı yüklü
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Ses Ayarları */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="volume-high" size={20} color="#0A7B4C" /> Ses Ayarları
          </ThemedText>
          
          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Sesli Yanıt</ThemedText>
              <ThemedText style={styles.settingDesc}>Yapay zeka yanıtlarını sesli oku</ThemedText>
            </ThemedView>
            <Switch
              value={settings.voiceEnabled}
              onValueChange={(value) => updateSetting('voiceEnabled', value)}
              trackColor={{ false: '#767577', true: '#0A7B4C' }}
            />
          </ThemedView>

          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Otomatik Konuşma</ThemedText>
              <ThemedText style={styles.settingDesc}>Yanıtları otomatik olarak seslendir</ThemedText>
            </ThemedView>
            <Switch
              value={settings.autoSpeech}
              onValueChange={(value) => updateSetting('autoSpeech', value)}
              trackColor={{ false: '#767577', true: '#0A7B4C' }}
            />
          </ThemedView>

          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Ses Türü</ThemedText>
              <ThemedText style={styles.settingDesc}>Kullanılacak ses tipini seçin</ThemedText>
            </ThemedView>
            <TouchableOpacity style={styles.selectButton}>
              <ThemedText style={styles.selectText}>
                {voiceOptions.find(v => v.value === settings.voiceType)?.name || 'Standart'}
              </ThemedText>
              <Ionicons name="chevron-down" size={20} color="#0A7B4C" />
            </TouchableOpacity>
          </ThemedView>

          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Konuşma Hızı</ThemedText>
              <ThemedText style={styles.settingDesc}>
                {settings.voiceSpeed === 0.5 ? 'Çok Yavaş' : 
                 settings.voiceSpeed === 0.7 ? 'Yavaş' :
                 settings.voiceSpeed === 0.8 ? 'Normal' :
                 settings.voiceSpeed === 1.0 ? 'Hızlı' : 'Çok Hızlı'}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.speedControls}>
              <TouchableOpacity 
                onPress={() => updateSetting('voiceSpeed', Math.max(0.5, settings.voiceSpeed - 0.1))}
                style={styles.speedButton}
              >
                <Ionicons name="remove" size={20} color="#0A7B4C" />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => updateSetting('voiceSpeed', Math.min(1.5, settings.voiceSpeed + 0.1))}
                style={styles.speedButton}
              >
                <Ionicons name="add" size={20} color="#0A7B4C" />
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.settingItem}>
            <TouchableOpacity style={styles.testButton} onPress={testVoice}>
              <Ionicons name="play" size={20} color="white" />
              <ThemedText style={styles.testButtonText}>Ses Testi</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>

        {/* Görünüm Ayarları */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="color-palette" size={20} color="#0A7B4C" /> Görünüm
          </ThemedText>
          
          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Tema</ThemedText>
              <ThemedText style={styles.settingDesc}>
                {settings.theme === 'light' ? 'Açık' : 
                 settings.theme === 'dark' ? 'Koyu' : 'Otomatik'}
              </ThemedText>
            </ThemedView>
            <TouchableOpacity style={styles.selectButton}>
              <ThemedText style={styles.selectText}>
                {settings.theme === 'light' ? 'Açık' : 
                 settings.theme === 'dark' ? 'Koyu' : 'Otomatik'}
              </ThemedText>
              <Ionicons name="chevron-down" size={20} color="#0A7B4C" />
            </TouchableOpacity>
          </ThemedView>

          <ThemedView style={styles.settingItem}>
            <ThemedView style={styles.settingInfo}>
              <ThemedText style={styles.settingLabel}>Yazı Boyutu</ThemedText>
              <ThemedText style={styles.settingDesc}>
                {settings.fontSize <= 14 ? 'Küçük' :
                 settings.fontSize <= 16 ? 'Normal' :
                 settings.fontSize <= 18 ? 'Büyük' : 'Çok Büyük'}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.speedControls}>
              <TouchableOpacity 
                onPress={() => updateSetting('fontSize', Math.max(12, settings.fontSize - 2))}
                style={styles.speedButton}
              >
                <Ionicons name="remove" size={20} color="#0A7B4C" />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => updateSetting('fontSize', Math.min(24, settings.fontSize + 2))}
                style={styles.speedButton}
              >
                <Ionicons name="add" size={20} color="#0A7B4C" />
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Veri Yönetimi */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="server" size={20} color="#0A7B4C" /> Veri Yönetimi
          </ThemedText>
          
          <TouchableOpacity style={styles.dangerButton} onPress={clearChatHistory}>
            <Ionicons name="trash" size={20} color="white" />
            <ThemedText style={styles.dangerButtonText}>Sohbet Geçmişini Temizle</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Uygulama Bilgileri */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="information-circle" size={20} color="#0A7B4C" /> Uygulama
          </ThemedText>
          
          <ThemedView style={styles.infoItem}>
            <ThemedText style={styles.infoLabel}>Versiyon</ThemedText>
            <ThemedText style={styles.infoValue}>1.0.0</ThemedText>
          </ThemedView>
          
          <ThemedView style={styles.infoItem}>
            <ThemedText style={styles.infoLabel}>Platform</ThemedText>
            <ThemedText style={styles.infoValue}>{Platform.OS}</ThemedText>
          </ThemedView>

          <TouchableOpacity style={styles.aboutButton} onPress={() => router.push('/about')}>
            <Ionicons name="information-circle-outline" size={20} color="#0A7B4C" />
            <ThemedText style={styles.aboutButtonText}>Hakkında & Gizlilik Politikası</ThemedText>
            <Ionicons name="chevron-forward" size={16} color="#0A7B4C" />
          </TouchableOpacity>
        </ThemedView>

        <View style={styles.bottomSpacer} />
      </ScrollView>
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
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
    borderRadius: 12,
    padding: 16,
    backgroundColor: 'rgba(10, 123, 76, 0.05)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0A7B4C',
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10, 123, 76, 0.1)',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0A7B4C',
  },
  settingDesc: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 2,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    borderRadius: 8,
    minWidth: 120,
  },
  selectText: {
    fontSize: 14,
    color: '#0A7B4C',
    marginRight: 8,
  },
  speedControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speedButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A7B4C',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'center',
  },
  testButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  dangerButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 16,
    color: '#0A7B4C',
  },
  infoValue: {
    fontSize: 16,
    opacity: 0.7,
  },
  bottomSpacer: {
    height: 100,
  },
  aiStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  aiStatusText: {
    fontSize: 13,
    marginLeft: 6,
    fontWeight: '500',
  },
  aboutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(10, 123, 76, 0.1)',
    borderRadius: 8,
    gap: 8,
  },
  aboutButtonText: {
    flex: 1,
    fontSize: 15,
    color: '#0A7B4C',
    fontWeight: '500',
  },
});
