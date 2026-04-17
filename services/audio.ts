// ═══════════════════════════════════════════════════════════════
// SESLİ SOHBET SERVİSİ
// On-device STT (@react-native-voice/voice) birincil
// API-tabanlı STT (Groq Whisper / Gemini) yedek
// TTS: expo-speech
// ═══════════════════════════════════════════════════════════════

import Voice, { SpeechErrorEvent, SpeechResultsEvent } from '@react-native-voice/voice';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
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

export type TranscriptionErrorCode =
  | 'PERMISSION_DENIED'
  | 'RECORD_FAILED'
  | 'TOO_SHORT'
  | 'SILENT'
  | 'NO_FILE'
  | 'FILE_TOO_SMALL'
  | 'NO_API_KEY'
  | 'GEMINI_ERROR'
  | 'GROQ_ERROR'
  | 'NO_SPEECH'
  | 'TIMEOUT'
  | 'SPEECH_ENGINE_ERROR'
  | 'UNKNOWN';

// Konuşma için optimize edilmiş kayıt ayarları (yedek STT için)
const SPEECH_RECORDING_OPTIONS: Audio.RecordingOptions = {
  isMeteringEnabled: true,
  android: {
    extension: '.m4a',
    outputFormat: Audio.AndroidOutputFormat.MPEG_4,
    audioEncoder: Audio.AndroidAudioEncoder.AAC,
    sampleRate: 16000,
    numberOfChannels: 1,
    bitRate: 64000,
  },
  ios: {
    extension: '.m4a',
    outputFormat: Audio.IOSOutputFormat.MPEG4AAC,
    audioQuality: Audio.IOSAudioQuality.HIGH,
    sampleRate: 16000,
    numberOfChannels: 1,
    bitRate: 64000,
    linearPCMBitDepth: 16,
    linearPCMIsBigEndian: false,
    linearPCMIsFloat: false,
  },
  web: {
    mimeType: 'audio/webm',
    bitsPerSecond: 64000,
  },
};

export class AudioService {
  private sound: Audio.Sound | null = null;
  private isSpeaking: boolean = false;
  private isListening: boolean = false;
  private lastTranscriptionError: TranscriptionErrorCode | null = null;

  // On-device STT state
  private voiceAvailable: boolean = false;
  private finalTranscript: string = '';
  private partialTranscript: string = '';
  private onPartialResult: ((text: string) => void) | null = null;
  private listenResolve: ((text: string | null) => void) | null = null;
  private listenStartTime: number = 0;

  // Yedek kayıt (API tabanlı STT fallback)
  private recording: Audio.Recording | null = null;
  private isRecordingFallback: boolean = false;
  private meterReadings: number[] = [];
  private meterInterval: ReturnType<typeof setInterval> | null = null;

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
    this.initializeVoice();
  }

  // ═══════════════════════════════════════════════════
  // ON-DEVICE STT KURULUMU (@react-native-voice/voice)
  // ═══════════════════════════════════════════════════

  private async initializeVoice() {
    try {
      // Event listener'ları bağla
      Voice.onSpeechStart = this.onSpeechStart.bind(this);
      Voice.onSpeechEnd = this.onSpeechEnd.bind(this);
      Voice.onSpeechResults = this.onSpeechResults.bind(this);
      Voice.onSpeechPartialResults = this.onSpeechPartialResults.bind(this);
      Voice.onSpeechError = this.onSpeechError.bind(this);

      // Voice servisinin kullanılabilirliğini kontrol et
      const available = await Voice.isAvailable();
      this.voiceAvailable = !!available;
      console.log('[STT] On-device Voice available:', this.voiceAvailable);

      // Audio modunu hazırla
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          playThroughEarpieceAndroid: false,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });
      } catch (e) {
        console.warn('[STT] Audio mode ayarlanamadı:', e);
      }
    } catch (error) {
      console.warn('[STT] Voice init hatası, fallback kullanılacak:', error);
      this.voiceAvailable = false;
    }
  }

  // ═══ Voice Event Handlers ═══

  private onSpeechStart() {
    console.log('[STT] onSpeechStart — konuşma algılandı');
  }

  private onSpeechEnd() {
    console.log('[STT] onSpeechEnd — konuşma sona erdi');
    // Android'de onSpeechEnd geldiğinde henüz final results gelmemiş olabilir
    // Bu yüzden burada resolve etmiyoruz — onSpeechResults'ı bekliyoruz
  }

  private onSpeechResults(event: SpeechResultsEvent) {
    const results = event?.value;
    console.log('[STT] onSpeechResults:', JSON.stringify(results));
    if (results && results.length > 0 && results[0]) {
      this.finalTranscript = results[0];
    }
    // Dinleme bitti, sonucu döndür
    this.resolveListening();
  }

  private onSpeechPartialResults(event: SpeechResultsEvent) {
    const results = event?.value;
    if (results && results.length > 0 && results[0]) {
      this.partialTranscript = results[0];
      // Partial callback varsa çağır (UI'da canlı transcript göstermek için)
      if (this.onPartialResult) {
        this.onPartialResult(results[0]);
      }
    }
  }

  private onSpeechError(event: SpeechErrorEvent) {
    const errorCode = event?.error?.code;
    const errorMsg = event?.error?.message;
    console.error('[STT] onSpeechError:', errorCode, errorMsg);

    // Android error kodları:
    // 1 = ERROR_NETWORK_TIMEOUT, 2 = ERROR_NETWORK, 3 = ERROR_AUDIO
    // 4 = ERROR_SERVER, 5 = ERROR_CLIENT, 6 = ERROR_SPEECH_TIMEOUT
    // 7 = ERROR_NO_MATCH, 8 = ERROR_RECOGNIZER_BUSY, 9 = ERROR_INSUFFICIENT_PERMISSIONS

    if (errorCode === '9' || errorCode === 'permissions') {
      this.lastTranscriptionError = 'PERMISSION_DENIED';
    } else if (errorCode === '6' || errorCode === '7') {
      // Timeout veya no-match → konuşma algılanamadı
      this.lastTranscriptionError = 'NO_SPEECH';
    } else {
      this.lastTranscriptionError = 'SPEECH_ENGINE_ERROR';
    }

    this.resolveListening();
  }

  private resolveListening() {
    this.isListening = false;
    if (this.listenResolve) {
      const result = this.finalTranscript.trim() || null;
      const resolve = this.listenResolve;
      this.listenResolve = null;
      resolve(result);
    }
  }

  // ═══════════════════════════════════════════════════
  // ANA DİNLEME API'Sİ
  // ═══════════════════════════════════════════════════

  getLastTranscriptionError(): TranscriptionErrorCode | null {
    return this.lastTranscriptionError;
  }

  /**
   * Dinlemeye başla. On-device STT birincil, başarısız olursa API fallback.
   * @param onPartial - Canlı partial transcript callback (opsiyonel)
   */
  async beginListening(onPartial?: (text: string) => void): Promise<boolean> {
    this.lastTranscriptionError = null;
    this.finalTranscript = '';
    this.partialTranscript = '';
    this.onPartialResult = onPartial || null;

    // Mikrofon izni
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        console.error('[STT] Mikrofon izni verilmedi');
        this.lastTranscriptionError = 'PERMISSION_DENIED';
        return false;
      }
    } catch (e) {
      console.error('[STT] İzin kontrolü hatası:', e);
      this.lastTranscriptionError = 'PERMISSION_DENIED';
      return false;
    }

    // On-device STT kullanılabilir mi?
    if (this.voiceAvailable && Platform.OS !== 'web') {
      try {
        // Önceki oturumu temizle
        try { await Voice.stop(); } catch (_) {}
        try { await Voice.destroy(); } catch (_) {}

        // Yeniden event listener bağla (destroy sonrası gerekli)
        Voice.onSpeechStart = this.onSpeechStart.bind(this);
        Voice.onSpeechEnd = this.onSpeechEnd.bind(this);
        Voice.onSpeechResults = this.onSpeechResults.bind(this);
        Voice.onSpeechPartialResults = this.onSpeechPartialResults.bind(this);
        Voice.onSpeechError = this.onSpeechError.bind(this);

        await Voice.start('tr-TR');
        this.isListening = true;
        this.listenStartTime = Date.now();
        console.log('[STT] On-device dinleme başladı (tr-TR)');
        return true;
      } catch (error) {
        console.warn('[STT] On-device başlatılamadı, fallback kullanılacak:', error);
        this.voiceAvailable = false;
        // Fallback'e düş
      }
    }

    // Fallback: expo-av ile kayıt (sonra API ile transkripsiyon)
    return this.beginFallbackRecording();
  }

  /**
   * Dinlemeyi bitir ve transcript döndür.
   * On-device STT kullanılıyorsa Voice.stop() çağırılır ve sonuç beklenir.
   * Fallback modundaysa kayıt durdurulup API'ye gönderilir.
   */
  async finishListeningAndTranscribe(): Promise<string | null> {
    this.lastTranscriptionError = null;

    // On-device STT aktifse
    if (this.isListening && this.voiceAvailable && !this.isRecordingFallback) {
      return new Promise<string | null>((resolve) => {
        // Timeout: 8 saniye içinde sonuç gelmezse null döndür
        const timeout = setTimeout(() => {
          console.warn('[STT] On-device timeout (8s)');
          this.isListening = false;
          this.listenResolve = null;
          if (!this.lastTranscriptionError) this.lastTranscriptionError = 'TIMEOUT';
          Voice.stop().catch(() => {});
          // Partial transcript varsa onu kullan
          const partial = this.partialTranscript.trim();
          resolve(partial || null);
        }, 8000);

        this.listenResolve = (result) => {
          clearTimeout(timeout);
          if (result && result.trim()) {
            console.log('[STT] On-device sonuç:', result);
            resolve(result);
          } else if (this.partialTranscript.trim()) {
            // Final boş geldi ama partial var → partial kullan
            console.log('[STT] Final boş, partial kullanılıyor:', this.partialTranscript);
            resolve(this.partialTranscript.trim());
          } else {
            if (!this.lastTranscriptionError) this.lastTranscriptionError = 'NO_SPEECH';
            resolve(null);
          }
        };

        // Voice.stop() ile konuşma bitirme sinyali gönder
        Voice.stop().catch((err) => {
          console.warn('[STT] Voice.stop() hatası:', err);
          clearTimeout(timeout);
          this.isListening = false;
          this.listenResolve = null;
          if (!this.lastTranscriptionError) this.lastTranscriptionError = 'SPEECH_ENGINE_ERROR';
          const partial = this.partialTranscript.trim();
          resolve(partial || null);
        });
      });
    }

    // Fallback: API tabanlı transkripsiyon
    if (this.isRecordingFallback) {
      return this.finishFallbackAndTranscribe();
    }

    // Ne on-device ne fallback aktif
    this.lastTranscriptionError = 'RECORD_FAILED';
    return null;
  }

  /**
   * Dinlemeyi iptal et.
   */
  async cancelRecording(): Promise<void> {
    this.isListening = false;
    this.listenResolve = null;
    this.onPartialResult = null;

    // On-device STT durdur
    try { await Voice.stop(); } catch (_) {}
    try { await Voice.destroy(); } catch (_) {}

    // Fallback kayıt durdur
    this.stopMeterPolling();
    if (this.recording) {
      try { await this.recording.stopAndUnloadAsync(); } catch (_) {}
      this.recording = null;
    }
    this.isRecordingFallback = false;
    this.meterReadings = [];
  }

  getIsRecording(): boolean { return this.isListening || this.isRecordingFallback; }
  getIsSpeaking(): boolean { return this.isSpeaking; }

  getRecordingDurationMs(): number {
    if (!this.listenStartTime) return 0;
    return Date.now() - this.listenStartTime;
  }

  getPartialTranscript(): string { return this.partialTranscript; }

  // ═══════════════════════════════════════════════════
  // FALLBACK: expo-av KAYIT + API TRANSKRİPSİYON
  // ═══════════════════════════════════════════════════

  private async beginFallbackRecording(): Promise<boolean> {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });

      if (this.recording) {
        try { await this.recording.stopAndUnloadAsync(); } catch (_) {}
        this.recording = null;
      }

      const { recording } = await Audio.Recording.createAsync(SPEECH_RECORDING_OPTIONS);
      this.recording = recording;
      this.isRecordingFallback = true;
      this.listenStartTime = Date.now();
      this.meterReadings = [];
      this.startMeterPolling();

      console.log('[STT-FALLBACK] Kayıt başladı — mono 16kHz');
      return true;
    } catch (error) {
      console.error('[STT-FALLBACK] Kayıt başlatılamadı:', error);
      this.lastTranscriptionError = 'RECORD_FAILED';
      return false;
    }
  }

  private async finishFallbackAndTranscribe(): Promise<string | null> {
    this.stopMeterPolling();

    try {
      if (!this.recording || !this.isRecordingFallback) {
        this.lastTranscriptionError = 'RECORD_FAILED';
        return null;
      }

      const durationMs = this.getRecordingDurationMs();
      if (durationMs < 500) {
        await this.safeStopRecording();
        this.lastTranscriptionError = 'TOO_SHORT';
        return null;
      }

      // Ses seviyesi kontrolü
      const avgLevel = this.getAverageMeterLevel();
      if (avgLevel < -100 && this.meterReadings.length > 2) {
        await this.safeStopRecording();
        this.lastTranscriptionError = 'SILENT';
        return null;
      }

      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.recording = null;
      this.isRecordingFallback = false;
      this.meterReadings = [];

      if (!uri) {
        this.lastTranscriptionError = 'NO_FILE';
        return null;
      }

      // Dosya boyutu kontrolü
      const fileInfo = await FileSystem.getInfoAsync(uri);
      const fileSize = (fileInfo as any).size || 0;
      if (fileSize < 1000) {
        this.lastTranscriptionError = 'FILE_TOO_SMALL';
        return null;
      }

      // Audio modunu playback'e çevir
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });

      // API key al
      const settings = await databaseService.getUserSettings();
      const geminiKey = settings.geminiApiKey?.trim() || '';
      const groqKey = settings.groqApiKey?.trim() || '';

      if (!geminiKey && !groqKey) {
        this.lastTranscriptionError = 'NO_API_KEY';
        return null;
      }

      // Groq Whisper öncelikli
      if (groqKey) {
        const result = await this.transcribeWithGroqWhisper(uri, groqKey);
        if (result) return result;
      }

      // Gemini yedek
      if (geminiKey) {
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: 'base64' });
        if (base64 && base64.length > 500) {
          const ext = uri.split('.').pop()?.toLowerCase();
          const mime = ext === 'wav' ? 'audio/wav' : ext === 'webm' ? 'audio/webm' : 'audio/mp4';
          const result = await this.transcribeWithGemini(base64, mime, geminiKey);
          if (result) return result;
        }
      }

      if (!this.lastTranscriptionError) this.lastTranscriptionError = 'NO_SPEECH';
      return null;
    } catch (error) {
      console.error('[STT-FALLBACK] Hata:', error);
      await this.safeStopRecording();
      if (!this.lastTranscriptionError) this.lastTranscriptionError = 'UNKNOWN';
      return null;
    }
  }

  private startMeterPolling() {
    this.stopMeterPolling();
    this.meterInterval = setInterval(async () => {
      if (!this.recording || !this.isRecordingFallback) return;
      try {
        const status = await this.recording.getStatusAsync();
        if (status.isRecording && status.metering !== undefined) {
          this.meterReadings.push(status.metering);
        }
      } catch (_) {}
    }, 200);
  }

  private stopMeterPolling() {
    if (this.meterInterval) {
      clearInterval(this.meterInterval);
      this.meterInterval = null;
    }
  }

  private getAverageMeterLevel(): number {
    if (this.meterReadings.length === 0) return -160;
    return this.meterReadings.reduce((a, b) => a + b, 0) / this.meterReadings.length;
  }

  private async safeStopRecording() {
    if (this.recording) {
      try { await this.recording.stopAndUnloadAsync(); } catch (_) {}
      this.recording = null;
    }
    this.isRecordingFallback = false;
    this.meterReadings = [];
  }

  // ═══════════════════════════════════════════════════
  // API-TABANLI TRANSKRİPSİYON (YEDEK)
  // ═══════════════════════════════════════════════════

  private async transcribeWithGroqWhisper(uri: string, apiKey: string): Promise<string | null> {
    try {
      const formData = new FormData();
      const ext = uri.split('.').pop()?.toLowerCase() || 'm4a';
      const mimeType = ext === 'wav' ? 'audio/wav' : ext === 'webm' ? 'audio/webm' : 'audio/mp4';

      formData.append('file', { uri, name: `recording.${ext}`, type: mimeType } as any);
      formData.append('model', 'whisper-large-v3-turbo');
      formData.append('language', 'tr');
      formData.append('response_format', 'text');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: formData,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        console.error('[STT-FALLBACK] Groq HTTP hatası:', response.status);
        this.lastTranscriptionError = 'GROQ_ERROR';
        return null;
      }

      const text = (await response.text()).trim();
      if (!text || text.length < 2) {
        this.lastTranscriptionError = 'NO_SPEECH';
        return null;
      }
      return text;
    } catch (error: any) {
      this.lastTranscriptionError = error?.name === 'AbortError' ? 'TIMEOUT' : 'GROQ_ERROR';
      return null;
    }
  }

  private async transcribeWithGemini(base64Audio: string, mimeType: string, apiKey: string): Promise<string | null> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const body = {
      contents: [{ parts: [
        { inline_data: { mime_type: mimeType, data: base64Audio } },
        { text: 'Transcribe this audio recording in Turkish. Only output the spoken text, nothing else. If no speech is detected, output exactly: [NO_SPEECH]' },
      ]}],
      generationConfig: { temperature: 0.0, maxOutputTokens: 1024 },
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        this.lastTranscriptionError = 'GEMINI_ERROR';
        return null;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!text || text.includes('[NO_SPEECH]') || text.length < 2) {
        this.lastTranscriptionError = 'NO_SPEECH';
        return null;
      }
      return text;
    } catch (error: any) {
      clearTimeout(timeoutId);
      this.lastTranscriptionError = error?.name === 'AbortError' ? 'TIMEOUT' : 'GEMINI_ERROR';
      return null;
    }
  }

  // ═══════════════════════════════════════════════════
  // TEXT-TO-SPEECH
  // ═══════════════════════════════════════════════════

  async speak(text: string, settings: VoiceSettings): Promise<void> {
    try {
      if (this.isSpeaking) {
        await Speech.stop();
        await new Promise(r => setTimeout(r, 200));
      }
      this.isSpeaking = true;
      await new Promise<void>((resolve) => {
        Speech.speak(text, {
          language: settings.language,
          pitch: settings.pitch,
          rate: settings.speed,
          onStart: () => { this.isSpeaking = true; },
          onDone: () => { this.isSpeaking = false; resolve(); },
          onStopped: () => { this.isSpeaking = false; resolve(); },
          onError: () => { this.isSpeaking = false; resolve(); },
        });
      });
    } catch (error) {
      console.error('Failed to speak:', error);
      this.isSpeaking = false;
    }
  }

  async stopSpeaking(): Promise<void> {
    try {
      await Speech.stop();
      this.isSpeaking = false;
    } catch (error) {
      console.error('Failed to stop speaking:', error);
    }
  }

  // ═══════════════════════════════════════════════════
  // SES ÇALMA
  // ═══════════════════════════════════════════════════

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

  private async unloadSound() {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }
    } catch (_) {}
  }

  // ═══════════════════════════════════════════════════
  // UYUMLULUK + YARDIMCILAR
  // ═══════════════════════════════════════════════════

  async recognizeSpeech(durationMs: number = 5000): Promise<string | null> {
    const started = await this.beginListening();
    if (!started) return null;
    await new Promise(resolve => setTimeout(resolve, durationMs));
    return this.finishListeningAndTranscribe();
  }

  getVoiceOptions(language: string = 'tr-TR') {
    return this.voiceOptions[language as keyof typeof this.voiceOptions] || this.voiceOptions['tr-TR'];
  }

  async getAvailableVoices(): Promise<any[]> { return []; }

  async cleanup(): Promise<void> {
    try {
      await this.stopSpeaking();
      await this.cancelRecording();
      await this.unloadSound();
      // Voice listener'ları temizle
      Voice.removeAllListeners();
      try { await Voice.destroy(); } catch (_) {}
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }
}

export const audioService = new AudioService();