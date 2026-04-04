import * as SQLite from 'expo-sqlite';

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

export interface UserKnowledge {
  id?: number;
  question: string;
  answer: string;
  category: string;
  keywords: string;
  createdAt: string;
  updatedAt: string;
}

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async initialize() {
    if (this.db) return true; // Zaten başlatılmış
    try {
      this.db = await SQLite.openDatabaseAsync('islamicAI.db');
      
      // Tables oluştur
      await this.createTables();
      
      // Default ayarları ekle
      await this.initializeDefaultSettings();
      
      console.log('Database initialized successfully');
      return true;
    } catch (error) {
      console.error('Database initialization failed:', error);
      return false;
    }
  }

  private async createTables() {
    if (!this.db) return;

    // Chat sessions tablosu
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
    `);

    // Chat messages tablosu
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        isUser INTEGER NOT NULL,
        timestamp TEXT NOT NULL,
        sessionId TEXT NOT NULL,
        audioUrl TEXT
      );
    `);

    // User settings tablosu
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS user_settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        voiceEnabled INTEGER DEFAULT 1,
        voiceType TEXT DEFAULT 'tr-TR',
        voiceSpeed REAL DEFAULT 0.8,
        voicePitch REAL DEFAULT 1.0,
        theme TEXT DEFAULT 'auto',
        autoSpeech INTEGER DEFAULT 1,
        fontSize INTEGER DEFAULT 16,
        language TEXT DEFAULT 'tr',
        geminiApiKey TEXT DEFAULT '',
        groqApiKey TEXT DEFAULT ''
      );
    `);

    // geminiApiKey kolonu yoksa ekle (mevcut veritabanları için migrasyon)
    try {
      await this.db.execAsync(`ALTER TABLE user_settings ADD COLUMN geminiApiKey TEXT DEFAULT ''`);
    } catch (_e) {
      // Kolon zaten varsa hata verir, sorun değil
    }

    // groqApiKey kolonu yoksa ekle (mevcut veritabanları için migrasyon)
    try {
      await this.db.execAsync(`ALTER TABLE user_settings ADD COLUMN groqApiKey TEXT DEFAULT ''`);
    } catch (_e) {
      // Kolon zaten varsa hata verir, sorun değil
    }

    // User knowledge tablosu - Kullanıcının sohbet sırasında öğrettiği bilgiler
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS user_knowledge (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        category TEXT DEFAULT 'genel',
        keywords TEXT DEFAULT '',
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
    `);
  }

  private async initializeDefaultSettings() {
    if (!this.db) return;

    const result = await this.db.getFirstAsync('SELECT COUNT(*) as count FROM user_settings');
    if (result && (result as any).count === 0) {
      await this.db.runAsync(`
        INSERT INTO user_settings (voiceEnabled, voiceType, voiceSpeed, voicePitch, theme, autoSpeech, fontSize, language, geminiApiKey, groqApiKey)
        VALUES (1, 'tr-TR', 0.8, 1.0, 'auto', 1, 16, 'tr', '', '')
      `);
    }
  }

  // Chat Sessions
  async createChatSession(title: string): Promise<string> {
    const sessionId = Date.now().toString();
    const now = new Date().toISOString();

    if (!this.db) return sessionId;

    await this.db.runAsync(
      'INSERT INTO chat_sessions (title, createdAt, updatedAt) VALUES (?, ?, ?)',
      [title, now, now]
    );

    return sessionId;
  }

  async getChatSessions(): Promise<ChatSession[]> {
    if (!this.db) return [];

    const result = await this.db.getAllAsync('SELECT * FROM chat_sessions ORDER BY updatedAt DESC');
    return result as ChatSession[];
  }

  async deleteChatSession(sessionId: string) {
    if (!this.db) return;

    await this.db.runAsync('DELETE FROM chat_sessions WHERE id = ?', [sessionId]);
    await this.db.runAsync('DELETE FROM chat_messages WHERE sessionId = ?', [sessionId]);
  }

  // Chat Messages
  async saveChatMessage(message: ChatMessage) {
    if (!this.db) return;

    await this.db.runAsync(
      'INSERT INTO chat_messages (text, isUser, timestamp, sessionId, audioUrl) VALUES (?, ?, ?, ?, ?)',
      [message.text, message.isUser ? 1 : 0, message.timestamp, message.sessionId, message.audioUrl || null]
    );
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    if (!this.db) return [];

    const result = await this.db.getAllAsync(
      'SELECT * FROM chat_messages WHERE sessionId = ? ORDER BY timestamp ASC',
      [sessionId]
    );

    return result.map((row: any) => ({
      ...row,
      isUser: row.isUser === 1
    })) as ChatMessage[];
  }

  // User Settings
  async getUserSettings(): Promise<UserSettings> {
    if (!this.db) {
      return {
        voiceEnabled: true,
        voiceType: 'tr-TR',
        voiceSpeed: 0.8,
        voicePitch: 1.0,
        theme: 'auto',
        autoSpeech: true,
        fontSize: 16,
        language: 'tr',
        geminiApiKey: '',
        groqApiKey: ''
      };
    }

    const result = await this.db.getFirstAsync('SELECT * FROM user_settings LIMIT 1');
    
    if (!result) {
      return {
        voiceEnabled: true,
        voiceType: 'tr-TR',
        voiceSpeed: 0.8,
        voicePitch: 1.0,
        theme: 'auto',
        autoSpeech: true,
        fontSize: 16,
        language: 'tr',
        geminiApiKey: '',
        groqApiKey: ''
      };
    }

    const settings = result as any;
    return {
      id: settings.id,
      voiceEnabled: settings.voiceEnabled === 1,
      voiceType: settings.voiceType,
      voiceSpeed: settings.voiceSpeed,
      voicePitch: settings.voicePitch,
      theme: settings.theme,
      autoSpeech: settings.autoSpeech === 1,
      fontSize: settings.fontSize,
      language: settings.language,
      geminiApiKey: settings.geminiApiKey || '',
      groqApiKey: settings.groqApiKey || ''
    };
  }

  async updateUserSettings(settings: Partial<UserSettings>) {
    if (!this.db) return;

    const currentSettings = await this.getUserSettings();
    const updatedSettings = { ...currentSettings, ...settings };

    await this.db.runAsync(`
      UPDATE user_settings SET 
        voiceEnabled = ?,
        voiceType = ?,
        voiceSpeed = ?,
        voicePitch = ?,
        theme = ?,
        autoSpeech = ?,
        fontSize = ?,
        language = ?,
        geminiApiKey = ?,
        groqApiKey = ?
      WHERE id = 1
    `, [
      updatedSettings.voiceEnabled ? 1 : 0,
      updatedSettings.voiceType,
      updatedSettings.voiceSpeed,
      updatedSettings.voicePitch,
      updatedSettings.theme,
      updatedSettings.autoSpeech ? 1 : 0,
      updatedSettings.fontSize,
      updatedSettings.language,
      updatedSettings.geminiApiKey || '',
      updatedSettings.groqApiKey || ''
    ]);
  }

  async clearAllData() {
    if (!this.db) return;

    await this.db.execAsync('DELETE FROM chat_messages');
    await this.db.execAsync('DELETE FROM chat_sessions');
    await this.db.execAsync('DELETE FROM user_settings');
    await this.db.execAsync('DELETE FROM user_knowledge');
    await this.initializeDefaultSettings();
  }

  // ═══ USER KNOWLEDGE (Kullanıcının Öğrettiği Bilgiler) ═══

  async saveUserKnowledge(knowledge: Omit<UserKnowledge, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    if (!this.db) return -1;

    const now = new Date().toISOString();
    
    // Aynı soru zaten varsa güncelle
    const existing = await this.db.getFirstAsync(
      'SELECT id FROM user_knowledge WHERE question = ?',
      [knowledge.question]
    );
    
    if (existing) {
      await this.db.runAsync(
        'UPDATE user_knowledge SET answer = ?, category = ?, keywords = ?, updatedAt = ? WHERE id = ?',
        [knowledge.answer, knowledge.category, knowledge.keywords, now, (existing as any).id]
      );
      return (existing as any).id;
    }

    const result = await this.db.runAsync(
      'INSERT INTO user_knowledge (question, answer, category, keywords, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
      [knowledge.question, knowledge.answer, knowledge.category, knowledge.keywords, now, now]
    );
    return result.lastInsertRowId;
  }

  async searchUserKnowledge(query: string): Promise<(UserKnowledge & { score: number; matchRatio: number })[]> {
    if (!this.db) return [];

    const q = query.toLowerCase();
    const stopWords = ['bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında',
      'bilgi', 'ver', 'söyle', 'anlat', 'bana', 'bize', 'ne', 'var', 'mı', 'mi',
      'bu', 'şu', 'da', 'de', 'ki', 'ise', 've', 'veya', 'ama', 'fakat', 'çünkü',
      'olan', 'olarak', 'daha', 'çok', 'her', 'bazı', 'kadar', 'sonra', 'önce',
      'hangisi', 'hangi', 'kaç', 'nerde', 'nerede', 'kim', 'kimin'];
    const words = q.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));
    
    if (words.length === 0) return [];

    // Tüm kullanıcı bilgilerini çek ve kelime bazlı skorla
    const allKnowledge = await this.db.getAllAsync(
      'SELECT * FROM user_knowledge ORDER BY updatedAt DESC'
    ) as UserKnowledge[];

    const scored = allKnowledge.map(k => {
      let score = 0;
      let questionMatchCount = 0;
      const questionLower = k.question.toLowerCase();
      const keywordsLower = k.keywords.toLowerCase();

      for (const w of words) {
        if (questionLower.includes(w)) {
          score += 5;
          questionMatchCount++;
        }
        if (keywordsLower.includes(w)) score += 3;
      }

      // Tam soru eşleşmesi bonus
      if (questionLower.includes(q) || q.includes(questionLower)) score += 20;

      // Soru kelimelerinin eşleşme oranı (0-1)
      const matchRatio = words.length > 0 ? questionMatchCount / words.length : 0;

      return { ...k, score, matchRatio };
    }).filter(k => {
      // En az %50 kelime eşleşmesi veya tam soru eşleşmesi gerekli
      return k.matchRatio >= 0.5 || k.score >= 20;
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 5);
  }

  async getAllUserKnowledge(): Promise<UserKnowledge[]> {
    if (!this.db) return [];
    
    const result = await this.db.getAllAsync(
      'SELECT * FROM user_knowledge ORDER BY updatedAt DESC'
    );
    return result as UserKnowledge[];
  }

  async deleteUserKnowledge(id: number): Promise<void> {
    if (!this.db) return;
    await this.db.runAsync('DELETE FROM user_knowledge WHERE id = ?', [id]);
  }

  async getUserKnowledgeCount(): Promise<number> {
    if (!this.db) return 0;
    const result = await this.db.getFirstAsync('SELECT COUNT(*) as count FROM user_knowledge');
    return result ? (result as any).count : 0;
  }
}

export const databaseService = new DatabaseService();