# İslam Rehberi AI - Conversational Islamic Guide

🌙 **İslam Rehberi AI**, modern yapay zeka teknolojisiyle İslami bilgileri öğreten ve sesli etkileşim imkanı sunan kapsamlı bir mobil ve web uygulamasıdır.

## ✨ Özellikler

### 🗣️ Gelişmiş Sesli Konuşma
- **Çoklu Ses Seçenekleri**: Erkek/kadın, farklı tonlarda sesler
- **Ses Tanıma**: Konuşarak soru sorabilme
- **Özelleştirilebilir Ses Ayarları**: Hız, ton, tını ayarları
- **Otomatik Sesli Yanıt**: AI yanıtlarını otomatik okuma

### 🤖 Akıllı Conversational AI
- **Bağlamsal Sohbet**: Konuşma geçmişini hatırlar
- **Kişiselleştirilmiş Deneyim**: Kullanıcı tercihlerini öğrenir
- **Farklı Soru Türleri**: Genel, kişisel, felsefi sorulara uygun yanıtlar
- **İlgili Soru Önerileri**: Her yanıt sonrası konuyla ilgili öneriler

### 📱 Platform Desteği
- **iOS**: Native iOS uygulaması
- **Android**: Native Android uygulaması  
- **Web**: Progressive Web App (PWA) desteği
- **Offline Çalışma**: İnternet olmadan temel özellikler

### 🎨 Kullanıcı Deneyimi
- **Sohbet Geçmişi**: Tüm konuşmaları kaydetme ve görüntüleme
- **Ayarlar Menüsü**: Kapsamlı özelleştirme seçenekleri
- **Tema Seçenekleri**: Açık, koyu ve otomatik tema
- **Responsive Tasarım**: Tüm ekran boyutlarına uyum

## 🚀 Teknoloji Stack

### Frontend
- **React Native**: Cross-platform mobil geliştirme
- **Expo**: Geliştirme ve deployment framework
- **TypeScript**: Type-safe geliştirme
- **Expo Router**: File-based navigation

### Services & APIs
- **Expo Speech**: Text-to-speech (TTS) desteği
- **Expo AV**: Audio recording ve playback
- **Expo SQLite**: Yerel veri saklama
- **Web Speech API**: Browser tabanlı ses tanıma

### UI/UX
- **React Native Reanimated**: Gelişmiş animasyonlar
- **Expo Vector Icons**: Icon library
- **Custom Theming**: Özelleştirilmiş tema sistemi

## 📦 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+
- Expo CLI
- iOS Simulator / Android Emulator (geliştirme için)

### Kurulum
```bash
# Bağımlılıkları yükle
npm install

# iOS için çalıştır
npm run ios

# Android için çalıştır  
npm run android

# Web için çalıştır
npm run web

# Geliştirme sunucusunu başlat
npm start
```

## 🏗️ Proje Yapısı

```
app/
├── (tabs)/              # Tab-based sayfalar
│   ├── index.tsx        # Ana sayfa  
│   └── explore.tsx      # Chat sayfası
├── _layout.tsx          # Root layout
├── modal.tsx           # Ayarlar sayfası
└── history.tsx         # Sohbet geçmişi

components/
├── ui/                 # UI bileşenleri
├── pwa-wrapper.tsx     # PWA özellikleri
└── themed-*.tsx        # Tema destekli bileşenler

services/
├── audio.ts           # Ses servisleri
├── database.ts        # Veritabanı yönetimi
└── islamicAI.ts       # AI mantık katmanı

hooks/
├── use-platform.ts    # Platform-specific utilities
└── use-*.ts           # Custom hooks

data/
└── islamicKnowledge.ts # İslami bilgi tabanı
```

## 🌟 Ana Özellikler Detayı

### 🎙️ Ses Özellikleri
- **Gerçek Zamanlı Ses Kaydı**: Mikrofon ile soru sorma
- **Ses Tanıma**: Konuşmaları yazıya çevirme (Web ve mobil)
- **TTS Desteği**: Metinleri doğal sesle okuma
- **Ses Ayarları**: Hız, ton ve ses tipi özelleştirme

### 🧠 AI Yetenekleri  
- **Contextual Understanding**: Sohbet bağlamını anlama
- **Islamic Knowledge Base**: Geniş İslami bilgi tabanı
- **Conversation Flow**: Akıllı sohbet akışı yönetimi
- **Learning System**: Kullanıcı tercihlerini öğrenme

### 💾 Veri Yönetimi
- **SQLite Database**: Yerel veri saklama
- **Chat History**: Sohbet geçmişi yönetimi
- **User Settings**: Kullanıcı ayarları
- **Offline Support**: Çevrimdışı veri erişimi

## 🔧 Yapılandırma

### Ses Ayarları
```typescript
// Audio service konfigürasyonu
const voiceSettings: VoiceSettings = {
  language: 'tr-TR',
  speed: 0.8,
  pitch: 1.0,
  voice: 'tr-TR-female-1'
};
```

### Database Schema
```sql
-- Chat Sessions
CREATE TABLE chat_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

-- User Settings  
CREATE TABLE user_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  voiceEnabled INTEGER DEFAULT 1,
  voiceType TEXT DEFAULT 'tr-TR',
  voiceSpeed REAL DEFAULT 0.8,
  voicePitch REAL DEFAULT 1.0,
  theme TEXT DEFAULT 'auto'
);
```

## 🚀 Deployment

### Web (PWA)
```bash
# Web build oluştur
npx expo export --platform web

# PWA özellikleri otomatik aktif
```

### Mobil
```bash
# iOS build
npx expo build:ios

# Android APK
npx expo build:android
```

## 🤝 Katkıda Bulunma

1. Repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'ınızı push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 🙏 Teşekkürler

- İslami bilgi kaynakları için islam.tc
- Ses teknolojileri için Expo team
- UI/UX ilhamı için Islamic design patterns

---

**İslam Rehberi AI** - Modern teknoloji ile İslami bilgileri öğrenmenin en güzel yolu 🌙✨
