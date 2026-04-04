// Web-specific database service using localStorage (no expo-sqlite dependency)

export interface ChatMessage {
  id?: number;
  text: string;
  isUser: boolean;
  timestamp: string;
  sessionId: string;
  audioUrl?: string;
}

export interface ChatSession {
  id?: number;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserSettings {
  id?: number;
  voiceEnabled: boolean;
  voiceType: string;
  voiceSpeed: number;
  voicePitch: number;
  theme: string;
  autoSpeech: boolean;
  fontSize: number;
  language: string;
  geminiApiKey?: string;
  groqApiKey?: string;
}

const DEFAULT_SETTINGS: UserSettings = {
  voiceEnabled: true,
  voiceType: 'tr-TR',
  voiceSpeed: 0.8,
  voicePitch: 1.0,
  theme: 'auto',
  autoSpeech: true,
  fontSize: 16,
  language: 'tr'
};

class DatabaseService {
  async initialize() {
    console.log('Web environment detected, using localStorage');
    return true;
  }

  private setItem(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  private getItem(key: string) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }

  // Chat Sessions
  async createChatSession(title: string): Promise<string> {
    const sessionId = Date.now().toString();
    const now = new Date().toISOString();
    const sessions = this.getItem('chat_sessions') || [];
    sessions.push({ id: sessionId, title, createdAt: now, updatedAt: now });
    this.setItem('chat_sessions', sessions);
    return sessionId;
  }

  async getChatSessions(): Promise<ChatSession[]> {
    return this.getItem('chat_sessions') || [];
  }

  async deleteChatSession(sessionId: string) {
    let sessions = this.getItem('chat_sessions') || [];
    sessions = sessions.filter((s: any) => s.id !== sessionId);
    this.setItem('chat_sessions', sessions);

    let messages = this.getItem('chat_messages') || [];
    messages = messages.filter((m: any) => m.sessionId !== sessionId);
    this.setItem('chat_messages', messages);
  }

  // Chat Messages
  async saveChatMessage(message: ChatMessage) {
    const messages = this.getItem('chat_messages') || [];
    messages.push({ ...message, id: Date.now() });
    this.setItem('chat_messages', messages);
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    const messages = this.getItem('chat_messages') || [];
    return messages.filter((m: any) => m.sessionId === sessionId);
  }

  // User Settings
  async getUserSettings(): Promise<UserSettings> {
    return this.getItem('user_settings') || { ...DEFAULT_SETTINGS };
  }

  async updateUserSettings(settings: Partial<UserSettings>) {
    const currentSettings = this.getItem('user_settings') || { ...DEFAULT_SETTINGS };
    const updatedSettings = { ...currentSettings, ...settings };
    this.setItem('user_settings', updatedSettings);
  }

  async clearAllData() {
    localStorage.removeItem('chat_sessions');
    localStorage.removeItem('chat_messages');
    localStorage.removeItem('user_settings');
  }
}

export const databaseService = new DatabaseService();
