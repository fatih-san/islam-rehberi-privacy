// Web-specific audio service using Web APIs (no expo-av or expo-speech dependency)

export type TranscriptionErrorCode =
  | 'PERMISSION_DENIED' | 'RECORD_FAILED' | 'TOO_SHORT' | 'SILENT'
  | 'NO_FILE' | 'FILE_TOO_SMALL' | 'NO_API_KEY' | 'GEMINI_ERROR'
  | 'GROQ_ERROR' | 'NO_SPEECH' | 'TIMEOUT' | 'UNKNOWN';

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
  private isRecording: boolean = false;
  private isSpeaking: boolean = false;
  private mediaStream: MediaStream | null = null;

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

  async startRecording(): Promise<boolean> {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Web Audio API not supported');
        return false;
      }

      this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('Web recording started');
      this.isRecording = true;
      return true;
    } catch (error) {
      console.error('Web recording error:', error);
      return false;
    }
  }

  async stopRecording(): Promise<RecordingResult | null> {
    try {
      if (!this.isRecording) return null;

      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach(track => track.stop());
        this.mediaStream = null;
      }

      this.isRecording = false;
      return { uri: '', duration: 0 };
    } catch (error) {
      console.error('Failed to stop recording:', error);
      this.isRecording = false;
      return null;
    }
  }

  async cancelRecording(): Promise<void> {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
    this.isRecording = false;
  }

  async playSound(uri: string): Promise<boolean> {
    try {
      const audio = new window.Audio(uri);
      await audio.play();
      return true;
    } catch (error) {
      console.error('Failed to play sound:', error);
      return false;
    }
  }

  async speak(text: string, settings: VoiceSettings): Promise<void> {
    try {
      if (this.isSpeaking) {
        speechSynthesis.cancel();
      }

      this.isSpeaking = true;

      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = settings.language;
        utterance.rate = settings.speed;
        utterance.pitch = settings.pitch;

        utterance.onstart = () => { this.isSpeaking = true; };
        utterance.onend = () => { this.isSpeaking = false; };
        utterance.onerror = () => { this.isSpeaking = false; };

        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
      }
    } catch (error) {
      console.error('Web speech error:', error);
      this.isSpeaking = false;
    }
  }

  async stopSpeaking(): Promise<void> {
    try {
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
      }
      this.isSpeaking = false;
    } catch (error) {
      console.error('Failed to stop speaking:', error);
    }
  }

  async recognizeSpeech(_audioUri?: string): Promise<string | null> {
    return this.startLiveSpeechRecognition();
  }

  async startLiveSpeechRecognition(): Promise<string | null> {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) {
      console.error('Speech Recognition API not supported');
      return null;
    }

    return new Promise((resolve) => {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'tr-TR';
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        let resolved = false;
        const done = (val: string | null) => {
          if (!resolved) { resolved = true; resolve(val); }
        };

        recognition.onresult = (event: any) => {
          if (event.results.length > 0) {
            done(event.results[0][0].transcript);
          } else {
            done(null);
          }
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          done(null);
        };

        recognition.onnomatch = () => done(null);
        recognition.onend = () => done(null);

        recognition.start();

        // 15 saniye zaman aşımı
        setTimeout(() => {
          try { recognition.stop(); } catch (_e) { /* ignore */ }
          done(null);
        }, 15000);
      } catch (error) {
        console.error('Speech recognition init error:', error);
        resolve(null);
      }
    });
  }

  getIsRecording(): boolean {
    return this.isRecording;
  }

  getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  getVoiceOptions(language: string = 'tr-TR') {
    return this.voiceOptions[language as keyof typeof this.voiceOptions] || this.voiceOptions['tr-TR'];
  }

  async getAvailableVoices(): Promise<any[]> {
    if ('speechSynthesis' in window) {
      return new Promise((resolve) => {
        const voices = speechSynthesis.getVoices();
        if (voices.length > 0) {
          resolve(voices);
        } else {
          speechSynthesis.onvoiceschanged = () => {
            resolve(speechSynthesis.getVoices());
          };
        }
      });
    }
    return [];
  }

  async cleanup(): Promise<void> {
    try {
      await this.stopSpeaking();
      await this.cancelRecording();
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }

  // Uyumluluk metotları (native audio.ts ile aynı arayüz)
  async beginListening(): Promise<boolean> { return this.startRecording(); }
  async finishListeningAndTranscribe(): Promise<string | null> { return this.startLiveSpeechRecognition(); }
  getLastTranscriptionError(): TranscriptionErrorCode | null { return null; }
  getRecordingDurationMs(): number { return 0; }
  getAverageMeterLevel(): number { return -160; }
}

export const audioService = new AudioService();
