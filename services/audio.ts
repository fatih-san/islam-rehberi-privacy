import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import * as Speech from 'expo-speech';
import { databaseService } from './database';

export interface VoiceSettings {
  language: string;
  speed: number;
  pitch: number;
  voice?: string;
}

export interface RecordingResult {
  uri: string;
  duration: number;
}

export class AudioService {
  private recording: Audio.Recording | null = null;
  private sound: Audio.Sound | null = null;
  private isRecording: boolean = false;
  private isSpeaking: boolean = false;

  // Farklı ses seçenekleri
  private voiceOptions = {
    'tr-TR': [
      { name: 'Erkek Ses (Standart)', value: 'tr-TR-male-1' },
      { name: 'Kadın Ses (Standart)', value: 'tr-TR-female-1' },
      { name: 'Erkek Ses (Derin)', value: 'tr-TR-male-2' },
      { name: 'Kadın Ses (Yumuşak)', value: 'tr-TR-female-2' },
    ],
    'en-US': [
      { name: 'Male Voice (Standard)', value: 'en-US-male-1' },
      { name: 'Female Voice (Standard)', value: 'en-US-female-1' },
      { name: 'Male Voice (Deep)', value: 'en-US-male-2' },
      { name: 'Female Voice (Clear)', value: 'en-US-female-2' },
    ]
  };

  constructor() {
    this.initializeAudio();
  }

  private async initializeAudio() {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.error('Audio initialization error:', error);
    }
  }

  // Ses kaydetme başlatma
  async startRecording(): Promise<boolean> {
    try {
      // Mevcut kaydı durdur
      if (this.recording) {
        await this.stopRecording();
      }

      // Yeni kayıt başlat
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      this.recording = recording;
      this.isRecording = true;
      
      console.log('Recording started');
      return true;
    } catch (error) {
      console.error('Failed to start recording:', error);
      return false;
    }
  }

  // Ses kaydını durdurma
  async stopRecording(): Promise<RecordingResult | null> {
    try {
      if (!this.recording || !this.isRecording) {
        return null;
      }

      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      const status = await this.recording.getStatusAsync();
      
      this.isRecording = false;
      const result: RecordingResult = {
        uri: uri || '',
        duration: status.durationMillis || 0,
      };

      this.recording = null;
      console.log('Recording stopped:', result);
      return result;
    } catch (error) {
      console.error('Failed to stop recording:', error);
      this.isRecording = false;
      return null;
    }
  }

  // Kaydı iptal etme
  async cancelRecording(): Promise<void> {
    try {
      if (this.recording && this.isRecording) {
        await this.recording.stopAndUnloadAsync();
        this.recording = null;
        this.isRecording = false;
      }
    } catch (error) {
      console.error('Failed to cancel recording:', error);
    }
  }

  // Ses çalma
  async playSound(uri: string): Promise<boolean> {
    try {
      const { sound } = await Audio.Sound.createAsync({ uri });
      this.sound = sound;
      await sound.playAsync();
      
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          this.unloadSound();
        }
      });
      
      return true;
    } catch (error) {
      console.error('Failed to play sound:', error);
      return false;
    }
  }

  // Ses dosyasını serbest bırakma
  private async unloadSound() {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }
    } catch (error) {
      console.error('Failed to unload sound:', error);
    }
  }

  // Text-to-Speech
  async speak(text: string, settings: VoiceSettings): Promise<void> {
    try {
      // Mevcut konuşmayı durdur
      if (this.isSpeaking) {
        await Speech.stop();
      }

      this.isSpeaking = true;

      // Mobil için expo-speech kullan
      await Speech.speak(text, {
        language: settings.language,
        pitch: settings.pitch,
        rate: settings.speed,
        onStart: () => {
          this.isSpeaking = true;
        },
        onDone: () => {
          this.isSpeaking = false;
        },
        onStopped: () => {
          this.isSpeaking = false;
        },
        onError: (error) => {
          console.error('Speech error:', error);
          this.isSpeaking = false;
        },
      });
    } catch (error) {
      console.error('Failed to speak:', error);
      this.isSpeaking = false;
    }
  }

  // Konuşmayı durdur
  async stopSpeaking(): Promise<void> {
    try {
      await Speech.stop();
      this.isSpeaking = false;
    } catch (error) {
      console.error('Failed to stop speaking:', error);
    }
  }

  // Ses tanıma - kayıt yap ve Gemini API ile transkript et
  async recognizeSpeech(durationMs: number = 5000): Promise<string | null> {
    try {
      // 1) İzin kontrolü
      const permissionResponse = await Audio.requestPermissionsAsync();
      if (!permissionResponse.granted) {
        console.error('Mikrofon izni verilmedi');
        return null;
      }

      // 2) Audio modunu kayıt için ayarla (her seferinde)
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });

      // 3) Mevcut kaydı temizle
      if (this.recording) {
        try { await this.recording.stopAndUnloadAsync(); } catch (_) {}
        this.recording = null;
        this.isRecording = false;
      }

      // 4) Yeni kayıt başlat
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      this.recording = recording;
      this.isRecording = true;
      console.log('Ses kaydı başladı, süre:', durationMs, 'ms');

      // 5) Belirtilen süre kadar dinle
      await new Promise(resolve => setTimeout(resolve, durationMs));

      // 6) Kaydı durdur
      if (!this.recording || !this.isRecording) {
        console.log('Kayıt zaten durdurulmuş (iptal edildi)');
        return null;
      }
      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.recording = null;
      this.isRecording = false;

      if (!uri) {
        console.error('Kayıt URI alınamadı');
        return null;
      }
      console.log('Ses kaydı tamamlandı, URI:', uri);

      // 7) Audio modunu tekrar dinleme moduna al
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });

      // 8) Ses dosyasını base64'e çevir
      const base64Audio = await FileSystem.readAsStringAsync(uri, {
        encoding: 'base64',
      });

      if (!base64Audio || base64Audio.length < 100) {
        console.error('Ses verisi çok kısa veya boş');
        return null;
      }

      // 9) Gemini API key'i al
      const settings = await databaseService.getUserSettings();
      const apiKey = settings.geminiApiKey;
      if (!apiKey) {
        console.error('Gemini API key ayarlanmamış');
        return null;
      }

      // 10) Gemini API ile transkripsiyon
      const ext = uri.split('.').pop()?.toLowerCase();
      const mimeType = ext === 'm4a' ? 'audio/mp4' : ext === 'wav' ? 'audio/wav' : 'audio/mp4';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const body = {
        contents: [{
          parts: [
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Audio,
              }
            },
            {
              text: 'Bu ses kaydını Türkçe olarak düz yazı şeklinde transkript et. Sadece konuşulan metni yaz, başka bir şey ekleme. Eğer sessizlik varsa veya anlaşılmıyorsa boş döndür.'
            }
          ]
        }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 512,
        },
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Gemini transkripsiyon hatası:', response.status, errText);
        return null;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      console.log('Transkripsiyon sonucu:', text);
      return text?.trim() || null;
    } catch (error) {
      console.error('Ses tanıma hatası:', error);
      // Kayıt durumunu temizle
      this.recording = null;
      this.isRecording = false;
      return null;
    }
  }

  // Durum kontrolleri
  getIsRecording(): boolean {
    return this.isRecording;
  }

  getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  // Ses seçeneklerini getir
  getVoiceOptions(language: string = 'tr-TR') {
    return this.voiceOptions[language as keyof typeof this.voiceOptions] || this.voiceOptions['tr-TR'];
  }

  // Mevcut sesleri getir
  async getAvailableVoices(): Promise<any[]> {
    return [];
  }

  // Temizleme
  async cleanup(): Promise<void> {
    try {
      await this.stopSpeaking();
      await this.cancelRecording();
      await this.unloadSound();
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }
}

export const audioService = new AudioService();