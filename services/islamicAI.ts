import { getSurah } from '../data/quran/quranIndex';
import { searchSurahByName } from '../data/quran/quranMeta';
import { databaseService } from './database';
import { composeLocalResponse, multiProvider } from './multiProvider';
import { smartSearch } from './smartSearch';
import { searchWebFallback, searchWebWithGemini } from './webSearch';

export interface AIResponse {
  text: string;
  source?: string;
  confidence: number;
  relatedQuestions?: string[];
  conversationContext?: ConversationContext;
  pendingKnowledgeSave?: boolean;  // Kullanıcıdan onay bekliyor
}

export interface ConversationContext {
  topic: string;
  subtopic?: string;
  previousQuestions: string[];
  userPreferences?: UserPreferences;
  conversationFlow: ConversationStep[];
}

interface UserPreferences {
  language: string;
  responseLength: 'short' | 'medium' | 'detailed';
  interactionStyle: 'formal' | 'friendly' | 'scholarly';
  topics: string[];
}

interface ConversationStep {
  question: string;
  answer: string;
  timestamp: Date;
  topic: string;
}

// ═══ SORU ANALİZ SİSTEMİ ═══
interface QueryAnalysis {
  mainTopic: string;            // namaz, oruç, iman, hac, zekat, fıkıh, akaid, ahlak, siyer, kuran, hadis, genel
  subtopic: string | null;
  intent: 'bilgi' | 'fetva' | 'karsilastirma' | 'suphe' | 'pratik' | 'genel';
  sensitivityLevel: 'normal' | 'hassas' | 'cok_hassas';
  mezhepSpecified: string | null;  // Hanefi, Şafii, Hanbeli, Maliki, Caferi veya null
  isAmbiguous: boolean;
  keywords: string[];
}

export class IslamicAI {
  private conversationHistory: ConversationStep[] = [];
  private currentContext: ConversationContext = {
    topic: 'general',
    previousQuestions: [],
    conversationFlow: []
  };
  
  // ═══ ÖĞRENME SİSTEMİ STATE'LERİ ═══
  // Kullanıcı düzeltme yaptığında kaydetme onayı beklemek için
  private pendingKnowledge: { question: string; answer: string; category: string; keywords: string } | null = null;
  // Son sorulan soruyu tutmak (düzeltme geldiğinde referans olarak kullanılacak)
  private lastAskedQuestion: string | null = null;
  
  // Son AI cevabını tutmak (düzeltme geldiğinde referans olarak)
  private lastAIResponse: string | null = null;

  // API anahtarları yüklendi mi?
  private _apiKeysLoaded = false;

  constructor() {}

  // API anahtarlarını veritabanından yükle ve multiProvider'a aktar
  private async loadApiKeys(): Promise<void> {
    if (this._apiKeysLoaded) return;
    this._apiKeysLoaded = true;
    try {
      const settings = await databaseService.getUserSettings();
      if (settings.geminiApiKey) {
        multiProvider.configureGemini(settings.geminiApiKey);
      }
      if (settings.groqApiKey) {
        multiProvider.configureGroq(settings.groqApiKey);
      }
    } catch (e) {
      console.warn('API anahtarları yüklenemedi:', e);
    }
  }

  // ═══ PROFESYONEL SORU ANALİZ SİSTEMİ ═══
  private analyzeQuery(query: string): QueryAnalysis {
    const q = query.toLowerCase();
    const words = q.split(/\s+/).filter(w => w.length > 2);
    
    // 1) Ana konu belirleme
    let mainTopic = 'genel';
    let subtopic: string | null = null;
    
    const topicMap: Record<string, string[]> = {
      namaz: ['namaz', 'salat', 'kılmak', 'rekat', 'vakit', 'cemaat', 'cuma', 'teravih', 'vitir', 'sünnet namaz', 'kaza namaz'],
      oruç: ['oruç', 'ramazan', 'iftar', 'sahur', 'fidye', 'kefaret'],
      hac: ['hac', 'umre', 'kabe', 'ihram', 'tavaf', 'say', 'arafat', 'mina'],
      zekat: ['zekat', 'sadaka', 'fitre', 'öşür', 'nisab'],
      iman: ['iman', 'akaid', 'inanç', 'kelime-i', 'tevhid', 'şehadet', 'melek', 'kader', 'ahiret', 'cennet', 'cehennem', 'şirk', 'küfür'],
      kuran: ['kuran', 'sure', 'ayet', 'meal', 'tefsir', 'mushaf', 'kıraat', 'tecvid'],
      hadis: ['hadis', 'sünnet', 'rivayet', 'buhari', 'müslim', 'tirmizi', 'sahih'],
      ahlak: ['ahlak', 'edeb', 'adab', 'güzel ahlak', 'karakter', 'sabr', 'tevekkül', 'şükür', 'kanaat'],
      siyer: ['peygamber', 'muhammed', 'siyer', 'sahabe', 'hicret', 'mekke', 'medine'],
      fikih: ['fıkıh', 'hüküm', 'helal', 'haram', 'mekruh', 'mübah', 'vacip', 'farz', 'sünnet', 'abdest', 'gusül', 'nikah', 'talak', 'miras'],
      tasavvuf: ['tasavvuf', 'tarikat', 'zikir', 'murakabe', 'tezkiye', 'nefis', 'kalp'],
      mezhep: ['mezhep', 'hanefi', 'şafii', 'maliki', 'hanbeli', 'caferi', 'imam azam', 'ebu hanife', 'imam şafii'],
    };
    
    for (const [topic, keywords] of Object.entries(topicMap)) {
      if (keywords.some(k => q.includes(k))) {
        mainTopic = topic;
        break;
      }
    }
    
    // 2) Alt konu belirleme
    const subtopicMap: Record<string, Record<string, string[]>> = {
      namaz: {
        vakitler: ['vakit', 'saat', 'sabah', 'öğle', 'ikindi', 'akşam', 'yatsı'],
        'nasıl kılınır': ['nasıl', 'kılmak', 'kılınır', 'tarif', 'rekat'],
        şartları: ['şart', 'farz', 'vacip'],
        sünnetleri: ['sünnet', 'müstehab'],
        'özel namazlar': ['cenaze', 'bayram', 'cuma', 'teravih', 'vitir', 'kuşluk', 'tahajjüd'],
        'dua ve zikir': ['dua', 'zikir', 'tehiyyat', 'tahiyyat', 'salli', 'barik', 'sübhaneke'],
      },
      oruç: {
        'oruç çeşitleri': ['çeşit', 'tür', 'nafile', 'kaza'],
        'bozanlar': ['bozan', 'bozar', 'bozulur'],
        fidye: ['fidye', 'kefaret'],
      },
      fikih: {
        temizlik: ['abdest', 'gusül', 'teyemmüm', 'boy abdesti', 'necaset'],
        nikah: ['nikah', 'evlilik', 'düğün', 'mehr'],
        ticaret: ['faiz', 'riba', 'alışveriş', 'ticaret', 'kazanç'],
      }
    };
    
    if (mainTopic in subtopicMap) {
      for (const [sub, keywords] of Object.entries(subtopicMap[mainTopic])) {
        if (keywords.some(k => q.includes(k))) {
          subtopic = sub;
          break;
        }
      }
    }
    
    // 3) Niyet belirleme
    let intent: QueryAnalysis['intent'] = 'bilgi';
    
    // Fetva benzeri soru tespiti
    if (/\b(günah|mı|mi|caiz|mi|haram|mı|helal|mi|yasak|mı|sevap|mı|olur mu|sakıncalı|yapılır mı|yiyebilir|içebilir|dokunabilir|bozulur mu)\b/i.test(q)) {
      intent = 'fetva';
    }
    // Karşılaştırma tespiti
    if (/\b(fark|ayrı|karşılaştır|hangi mezhep|mezheplere göre|görüşleri|arasındaki)\b/i.test(q)) {
      intent = 'karsilastirma';
    }
    // Şüphe/tereddüt tespiti
    if (/\b(neden|niçin|niye|mantık|şüphe|tereddüt|inanmak zor|anlamı yok|çelişki)\b/i.test(q)) {
      intent = 'suphe';
    }
    // Pratik soru tespiti
    if (/\b(nasıl|ne zaman|kaç|hangi|nerede|ne yapmalı|nasıl yapılır|tarif|adım)\b/i.test(q)) {
      intent = 'pratik';
    }
    
    // 4) Hassasiyet analizi
    let sensitivityLevel: QueryAnalysis['sensitivityLevel'] = 'normal';
    const hassasKelimeler = ['günah', 'cehennem', 'azap', 'ceza', 'lanet', 'küfür', 'şirk', 'mürted', 'tekfir', 'kafir', 'münafık'];
    const cokHassasKelimeler = ['tekfir', 'mürted', 'irtidat', 'recm', 'ölüm cezası', 'cihat', 'savaş'];
    
    if (cokHassasKelimeler.some(k => q.includes(k))) {
      sensitivityLevel = 'cok_hassas';
    } else if (hassasKelimeler.some(k => q.includes(k))) {
      sensitivityLevel = 'hassas';
    }
    
    // 5) Mezhep tespiti
    let mezhepSpecified: string | null = null;
    if (q.includes('hanefi') || q.includes('ebu hanife') || q.includes('imam azam') || q.includes('imam-ı azam')) mezhepSpecified = 'Hanefi';
    else if (q.includes('şafii') || q.includes('imam şafii')) mezhepSpecified = 'Şafii';
    else if (q.includes('maliki') || q.includes('imam malik')) mezhepSpecified = 'Maliki';
    else if (q.includes('hanbeli') || q.includes('ahmed bin hanbel') || q.includes('imam ahmed')) mezhepSpecified = 'Hanbeli';
    else if (q.includes('caferi') || q.includes('cafer')) mezhepSpecified = 'Caferi';
    
    // 6) Belirsizlik tespiti
    const isAmbiguous = words.length <= 2 && !mainTopic;
    
    return { mainTopic, subtopic, intent, sensitivityLevel, mezhepSpecified, isAmbiguous, keywords: words };
  }

  async processQuery(query: string): Promise<AIResponse> {
    // Genel zaman aşımı: 25 saniye içinde cevap döndürülmezse fallback
    const timeoutPromise = new Promise<AIResponse>((resolve) => {
      setTimeout(() => {
        resolve({
          text: 'Yanıt oluşturulurken zaman aşımına uğradı. İnternet bağlantınızı kontrol edip tekrar deneyin.\n\n💡 Şu konularda size yardımcı olabilirim:\n• Kuran-ı Kerim ve Hadis\n• İbadetler ve Fıkıh\n• İslam Tarihi ve Siyer',
          confidence: 0.3,
          relatedQuestions: ['Namaz nasıl kılınır?', 'Fatiha suresi', 'Oruç nedir?'],
          conversationContext: this.currentContext
        });
      }, 25000);
    });

    return Promise.race([this._processQueryInternal(query), timeoutPromise]);
  }

  private async _processQueryInternal(query: string): Promise<AIResponse> {
    // BM25 indekslerini başlat (ilk çağrıda tembel yükleme)
    smartSearch.initialize();

    // API anahtarlarını yükle (ilk çağrıda)
    await this.loadApiKeys();

    // Sohbet geçmişini güncelle
    this.updateConversationHistory(query);
    
    // Context'i analiz et ve güncelle
    this.analyzeAndUpdateContext(query);
    
    // ═══ PROFESYONEL SORU ANALİZİ ═══
    const analysis = this.analyzeQuery(query);
    
    const q = query.toLowerCase().trim();

    // ═══ ÖĞRENME SİSTEMİ: Her soruyu lastAskedQuestion olarak kaydet ═══
    const isCorrectionOrConfirmLike = /^(evet|kaydet|tamam|olur|hayır|vazgeç|iptal|cevap\s*:|doğrusu|doğru\s+cevap|aslında|yanlış|hayır,)/i.test(q);
    if (!isCorrectionOrConfirmLike && !this.pendingKnowledge) {
      this.lastAskedQuestion = query;
    }

    // ═══ ÖĞRENME SİSTEMİ: ONAY KONTROLÜ ═══
    if (this.pendingKnowledge) {
      const confirmPatterns = /^(evet|kaydet|tamam|olur|kaydedebilirsin|kaydet bunu|evet kaydet|tabi|tabii|lütfen|lütfen kaydet|onaylıyorum|onayla|yes|ok|olur kaydet)/i;
      const rejectPatterns = /^(hayır|vazgeç|iptal|gerek yok|istemiyorum|yok|olmaz|boşver|bırak|cancel|no)/i;
      
      if (confirmPatterns.test(q)) {
        const knowledge = this.pendingKnowledge;
        this.pendingKnowledge = null;
        
        try {
          await databaseService.saveUserKnowledge({
            question: knowledge.question,
            answer: knowledge.answer,
            category: knowledge.category,
            keywords: knowledge.keywords
          });
          
          const count = await databaseService.getUserKnowledgeCount();
          return {
            text: `✅ Bilgi başarıyla kaydedildi!\n\n📝 Soru: "${knowledge.question}"\n💡 Cevap: "${knowledge.answer}"\n\nArtık bu soruya doğru cevap verebileceğim. Toplam öğrendiğim bilgi sayısı: ${count}\n\nBaşka bir şey öğretmek ister misiniz?`,
            confidence: 1.0,
            relatedQuestions: ['Başka bir bilgi öğret', 'Öğrendiğin bilgileri listele'],
            conversationContext: this.currentContext
          };
        } catch (error) {
          console.error('Bilgi kaydetme hatası:', error);
          return {
            text: '❌ Bilgiyi kaydederken bir hata oluştu. Lütfen tekrar deneyin.',
            confidence: 0.5,
            conversationContext: this.currentContext
          };
        }
      } else if (rejectPatterns.test(q)) {
        this.pendingKnowledge = null;
        return {
          text: 'Tamam, bilgi kaydedilmedi. Size başka nasıl yardımcı olabilirim?',
          confidence: 1.0,
          conversationContext: this.currentContext
        };
      }
      this.pendingKnowledge = null;
    }

    // ═══ ÖĞRENME SİSTEMİ: DÜZELTME ALGILAMA ═══
    const correctionResult = this.detectCorrection(query);
    if (correctionResult) {
      const keywords = this.extractKeywords(correctionResult.question + ' ' + correctionResult.answer);
      const category = this.analyzeQuery(correctionResult.question).mainTopic;
      
      this.pendingKnowledge = {
        question: correctionResult.question,
        answer: correctionResult.answer,
        category,
        keywords: keywords.join(',')
      };
      
      return {
        text: `📝 Anladım! Şu bilgiyi öğrenmemi istiyorsunuz:\n\n❓ Soru: "${correctionResult.question}"\n💡 Cevap: "${correctionResult.answer}"\n\nBu bilgiyi veritabanıma kaydedeyim mi?`,
        confidence: 1.0,
        pendingKnowledgeSave: true,
        relatedQuestions: ['Evet, kaydet', 'Hayır, vazgeç'],
        conversationContext: this.currentContext
      };
    }

    // ═══ ÖĞRENME SİSTEMİ: "ÖĞRENME KOMUTLARI" ═══
    if (q.startsWith('öğrendiğin bilgileri listele') || q.startsWith('ne öğrendin') || q.startsWith('öğrendiklerini göster') || q.startsWith('bilgi listesi')) {
      return this.listLearnedKnowledge();
    }
    
    // Selamlama kontrolü
    const isOnlyGreeting = /^(selam[uü]?\s*aleyküm|merhaba|hoş\s*geldin|nasılsın|selam)[\s!.?]*$/i.test(q);
    if (isOnlyGreeting) {
      this.lastAskedQuestion = null;
      return this.handleGreeting();
    }

    // ═══ TEŞEKKÜR / TAKDİR KONTROLÜ ═══
    const isThankYou = /^(teşekkür|sağ\s*ol|allah\s*razı\s*olsun|eyvallah|çok\s*teşekkür|teşekkürler|sağolun|minnettarım|jazak|cezak|hayırlı\s*günler|allah\s*razı)[\s!.?]*$/i.test(q);
    if (isThankYou) {
      const thankResponses = [
        'Rica ederim! Size yardımcı olabildiysem ne mutlu. Başka sorunuz olursa her zaman buradayım. 🤲',
        'Ne demek, yardımcı olabildiysem sevindim! Başka bir konuda da sorularınızı beklerim.',
        'Rica ederim! Allah ilminizi artırsın. Merak ettiğiniz başka bir konu varsa sormaktan çekinmeyin.'
      ];
      return {
        text: thankResponses[Math.floor(Math.random() * thankResponses.length)],
        confidence: 1.0,
        relatedQuestions: ['İslam\'ın beş şartı nelerdir?', 'Günlük dualar nelerdir?', 'Namaz nasıl kılınır?'],
        conversationContext: this.currentContext
      };
    }

    // ═══ DEVAM / DETAY İSTEME KONTROLÜ ═══
    const isContinuation = /^(devam\s*et|daha\s*detaylı|detaylı\s*anlat|açıkla|daha\s*fazla|evet\s*devam|devam|daha\s*fazla\s*bilgi|genişlet|ayrıntı|detay\s*ver|sürdür|daha\s*ayrıntılı)[\s!.?]*$/i.test(q);
    if (isContinuation && this.lastAIResponse && this.lastAskedQuestion) {
      // Aynı konu hakkında daha geniş arama yap
      const expandedResults = await this.buildSmartResponse(this.lastAskedQuestion, analysis, true);
      if (expandedResults) {
        this.lastAIResponse = expandedResults;
        return {
          text: expandedResults,
          confidence: 0.9,
          relatedQuestions: this.generateSmartFollowUps(this.lastAskedQuestion, analysis),
          conversationContext: this.currentContext
        };
      }
    }

    // ═══ AKILLI YEREL CEVAP MOTORU ═══
    const response = await this.generateIntelligentResponse(query, analysis);
    this.lastAIResponse = response.text;
    this.lastAskedQuestion = query;
    return response;
  }

  // ═══ ANA ZEKA MOTORU: BM25 + Çoklu AI Sağlayıcı Pipeline ═══
  private async generateIntelligentResponse(query: string, analysis: QueryAnalysis): Promise<AIResponse> {
    const q = query.toLowerCase().trim();

    // 0) Kullanıcının öğrettiği bilgilerde ara (en yüksek öncelik)
    const userKnowledgeResults = await databaseService.searchUserKnowledge(query);
    if (userKnowledgeResults.length > 0) {
      const best = userKnowledgeResults[0];
      if (best.matchRatio >= 0.6 || best.score >= 20) {
        return {
          text: `${best.answer}\n\n📝 _Bu bilgi daha önce bana öğretilmiştir._`,
          confidence: 0.95,
          relatedQuestions: this.generateSmartFollowUps(query, analysis),
          conversationContext: this.currentContext
        };
      }
    }

    // 1) Sure/Ayet sorgusu — spesifik sure isteniyorsa
    const surahNum = this.extractSurahNumber(q);
    if (surahNum) {
      const surah = getSurah(surahNum);
      if (surah) {
        return this.formatSurahResponse(surah, q);
      }
    }
    
    // Sure ismiyle arama
    const surahResults = searchSurahByName(query);
    if (surahResults.length > 0 && (q.includes('sure') || q.includes('kuran') || q.includes('ayet') || q.includes('meal') || q.includes('oku'))) {
      const fullSurah = getSurah(surahResults[0].number);
      if (fullSurah) {
        return this.formatSurahResponse(fullSurah, q);
      }
    }

    // 2) BM25 ile akıllı arama — tüm kaynakları tara
    const searchResults = await smartSearch.searchAll(query, 12);

    // 3) QA Cache yüksek eşleşme → anında cevap (API çağrısı yok)
    const qaHit = searchResults.find(r => r.type === 'qaCache' && r.score > 4);
    if (qaHit) {
      let text = qaHit.content;
      if (analysis.intent === 'fetva') {
        text += '\n\n⚠️ Bu bilgi genel amaçlıdır. Detaylı fetva için bir İslam alimine danışmanızı tavsiye ederiz.';
      }
      return {
        text,
        source: qaHit.source,
        confidence: 0.95,
        relatedQuestions: this.generateSmartFollowUps(query, analysis),
        conversationContext: this.currentContext
      };
    }

    // 4) Multi-Provider LLM ile cevap üret (Gemini → Groq → Yerel)
    if (multiProvider.hasAnyProvider() && searchResults.length > 0) {
      try {
        const result = await multiProvider.generate(query, searchResults);
        let text = result.text;
        if (analysis.intent === 'fetva') {
          text += '\n\n⚠️ Bu bilgi genel amaçlıdır. Detaylı fetva için bir İslam alimine danışmanızı tavsiye ederiz.';
        }
        return {
          text,
          source: `AI: ${result.provider}`,
          confidence: result.fromCache ? 0.95 : 0.9,
          relatedQuestions: this.generateSmartFollowUps(query, analysis),
          conversationContext: this.currentContext
        };
      } catch (e) {
        console.warn('LLM hatası, yerel cevaba geçiliyor:', e);
      }
    }

    // 5) Yerel cevap — BM25 arama sonuçlarından compose et
    if (searchResults.length > 0) {
      let text = composeLocalResponse(query, searchResults);
      if (analysis.intent === 'fetva') {
        text += '\n\n⚠️ Bu bilgi genel amaçlıdır. Detaylı fetva için bir İslam alimine danışmanızı tavsiye ederiz.';
      }
      return {
        text,
        confidence: 0.85,
        relatedQuestions: this.generateSmartFollowUps(query, analysis),
        conversationContext: this.currentContext
      };
    }

    // 6) Hiçbir kaynak bulunamadı → web'den ara
    try {
      // Önce Gemini grounding (Google Search) dene
      const webResult = await searchWebWithGemini(query);
      if (webResult) {
        return {
          text: webResult + '\n\n🌐 _Bu bilgi web kaynaklarından derlenmiştir._',
          source: 'Web Arama',
          confidence: 0.7,
          relatedQuestions: this.generateSmartFollowUps(query, analysis),
          conversationContext: this.currentContext
        };
      }

      // Grounding çalışmazsa düz Gemini fallback
      const fallbackResult = await searchWebFallback(query);
      if (fallbackResult) {
        return {
          text: fallbackResult,
          source: 'AI Genel Bilgi',
          confidence: 0.6,
          relatedQuestions: this.generateSmartFollowUps(query, analysis),
          conversationContext: this.currentContext
        };
      }
    } catch (e) {
      console.warn('Web arama fallback hatası:', e);
    }

    // 7) Hiçbir şey bulunamadı
    return {
      text: `Bu konuda veritabanımda yeterli bilgi bulunamadı. Sorunuzu farklı kelimelerle tekrar deneyebilirsiniz.\n\n💡 Şu konularda size yardımcı olabilirim:\n• Kuran-ı Kerim (114 sure, 6236 ayet)\n• Hadis-i Şerif (Kütüb-i Sitte, 30.000+ hadis)\n• İbadetler (namaz, oruç, hac, zekat)\n• İslam İlmihali ve Fıkıh\n• İslam Tarihi ve Siyer\n• Ahlak ve Tasavvuf`,
      confidence: 0.3,
      relatedQuestions: ['İslam\'ın beş şartı nelerdir?', 'Namaz nasıl kılınır?', 'Fatiha suresi'],
      conversationContext: this.currentContext
    };
  }

  // ═══ SURE FORMATLAYICI ═══
  private formatSurahResponse(surah: { name: string; turkishName: string; totalVerses: number; revelationType: string; verses: Array<{ number: number; arabic: string; turkish: string }> }, q: string): AIResponse {
    const showVerses = q.includes('ayet') || q.includes('meal') || q.includes('oku') || q.includes('anlamı');
    
    let text = `📖 ${surah.turkishName} Suresi (${surah.name})\n`;
    text += `📍 ${surah.totalVerses} ayet | ${surah.revelationType === 'Meccan' ? 'Mekki' : 'Medeni'}\n\n`;
    
    if (showVerses || surah.totalVerses <= 10) {
      const versesToShow = surah.verses.slice(0, showVerses ? 20 : 7);
      for (const v of versesToShow) {
        text += `${v.number}. 🕌 ${v.arabic}\n   📝 ${v.turkish}\n\n`;
      }
      if (surah.verses.length > versesToShow.length) {
        text += `... ve ${surah.verses.length - versesToShow.length} ayet daha. "${surah.turkishName} suresi devam" yazarak devamını görebilirsiniz.`;
      }
    } else {
      // Sadece ilk 3 ayeti göster
      for (const v of surah.verses.slice(0, 3)) {
        text += `${v.number}. 🕌 ${v.arabic}\n   📝 ${v.turkish}\n\n`;
      }
      text += `... ve ${surah.totalVerses - 3} ayet daha. Tüm ayetleri görmek için "${surah.turkishName} suresi ayetleri" yazın.`;
    }

    return {
      text,
      source: `Kuran-ı Kerim, ${surah.turkishName} Suresi`,
      confidence: 1.0,
      relatedQuestions: [
        `${surah.turkishName} suresi ayetleri`,
        'En faziletli sureler hangileridir?',
        'Kuran kaç sureden oluşur?'
      ],
      conversationContext: this.currentContext
    };
  }

  // ═══ DEVAM / GENİŞLETME İÇİN AKILLI YANIT (BM25 ile) ═══
  private async buildSmartResponse(query: string, _analysis: QueryAnalysis, expanded: boolean): Promise<string | null> {
    const limit = expanded ? 15 : 8;
    const results = await smartSearch.searchAll(query, limit);
    if (results.length === 0) return null;
    return composeLocalResponse(query, results);
  }

  // ═══ AKILLI TAKİP SORULARI ═══
  private generateSmartFollowUps(query: string, analysis: QueryAnalysis): string[] {
    const followUps: string[] = [];
    const q = query.toLowerCase();
    
    // Konu bazlı zengin öneri havuzu
    const topicFollowUps: Record<string, string[]> = {
      namaz: ['Namazın farzları nelerdir?', 'Namazda okunan dualar nelerdir?', 'Cemaatle namaz nasıl kılınır?', 'Sünnet namazlar nelerdir?', 'Namazın vacipleri nelerdir?', 'Sehiv secdesi ne zaman yapılır?'],
      oruç: ['Orucu bozan durumlar nelerdir?', 'Ramazan\'ın fazileti nedir?', 'Kefaret orucu nedir?', 'Oruç tutamayanlar ne yapar?', 'İtikaf nedir?'],
      kuran: ['En faziletli sureler hangileridir?', 'Kuran okuma adabı nedir?', 'Kuran kaç cüzden oluşur?', 'Kuran\'ın toplanma süreci nasıldır?'],
      hadis: ['Sahih hadis ne demektir?', 'Kütüb-i Sitte nedir?', 'En çok hadis rivayet eden sahabe kimdir?', 'Hadis uydurma kriteri nedir?'],
      iman: ['İmanın şartları nelerdir?', 'Tevhid ne demektir?', 'Büyük günahlar nelerdir?', 'Kader ve irade ilişkisi nedir?'],
      hac: ['Haccın farzları nelerdir?', 'Umre nasıl yapılır?', 'Hac ile umre farkı nedir?', 'İhram yasakları nelerdir?'],
      zekat: ['Zekat kimlere verilir?', 'Zekat nisabı nedir?', 'Fitre ne zaman verilir?', 'Sadaka ile zekat farkı nedir?'],
      fikih: ['Abdest nasıl alınır?', 'Gusül abdesti nasıl alınır?', 'Farz ve vacip farkı nedir?', 'Teyemmüm ne zaman alınır?'],
      ahlak: ['İslam\'da güzel ahlak nedir?', 'Sabır hakkında ayetler nelerdir?', 'Tevazu ne demektir?', 'Hak ve adalet kavramı'],
      siyer: ['Hz. Muhammed\'in hayatı hakkında', 'Hicret nedir?', 'İlk Müslümanlar kimlerdir?', 'Bedir Savaşı hakkında bilgi'],
      mezhep: ['Dört büyük mezhep nelerdir?', 'Mezhep nedir?', 'Hanefi mezhebi hakkında bilgi', 'Mezhep taklidi nedir?'],
      tasavvuf: ['Tasavvuf nedir?', 'Zikir çeşitleri nelerdir?', 'Nefis tezkiyesi ne demektir?', 'Tarikat ve mezhep farkı nedir?'],
    };

    const topicSuggestions = topicFollowUps[analysis.mainTopic] || topicFollowUps['iman'];
    
    // Soruda geçen kelimelere göre filtreleme — zaten sorulmuş konuları önerme
    const queryWords = q.split(/\s+/).filter(w => w.length > 3);
    const filteredSuggestions = topicSuggestions.filter(s => 
      !queryWords.some(w => s.toLowerCase().includes(w))
    );
    
    followUps.push(...(filteredSuggestions.length > 0 ? filteredSuggestions : topicSuggestions).slice(0, 2));
    
    // Genel bir devam önerisi ekle
    if (analysis.mainTopic !== 'genel') {
      followUps.push('Bu konuda daha detaylı bilgi ver');
    } else {
      followUps.push('Konuyla ilgili ayet ve hadisler nelerdir?');
    }

    return followUps.slice(0, 3);
  }

  private updateConversationHistory(query: string) {
    this.currentContext.previousQuestions.push(query);
    
    // Son 10 soruyu tut
    if (this.currentContext.previousQuestions.length > 10) {
      this.currentContext.previousQuestions = this.currentContext.previousQuestions.slice(-10);
    }
  }

  private analyzeAndUpdateContext(query: string) {
    const lowercaseQuery = query.toLowerCase();
    
    // Topic detection
    if (lowercaseQuery.includes('namaz') || lowercaseQuery.includes('salat')) {
      this.currentContext.topic = 'namaz';
    } else if (lowercaseQuery.includes('kuran') || lowercaseQuery.includes('ayet')) {
      this.currentContext.topic = 'kuran';
    } else if (lowercaseQuery.includes('hadis') || lowercaseQuery.includes('sünnet')) {
      this.currentContext.topic = 'hadis';
    } else if (lowercaseQuery.includes('peygamber') || lowercaseQuery.includes('muhammed')) {
      this.currentContext.topic = 'siyer';
    } else if (lowercaseQuery.includes('oruç') || lowercaseQuery.includes('ramazan')) {
      this.currentContext.topic = 'oruç';
    }
    
    // Subtopic detection
    if (this.currentContext.topic === 'namaz') {
      if (lowercaseQuery.includes('vakit')) {
        this.currentContext.subtopic = 'vakitler';
      } else if (lowercaseQuery.includes('nasıl') || lowercaseQuery.includes('kılmak')) {
        this.currentContext.subtopic = 'nasıl kılınır';
      }
    }
  }


  private extractSurahNumber(query: string): number | null {
    const patterns = [
      /(\d+)\.\s*sure/i,
      /sure\s*(\d+)/i,
      /sure\s*no\s*(\d+)/i,
      /(\d+)\s*numaralı\s*sure/i,
    ];
    for (const p of patterns) {
      const m = query.match(p);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n >= 1 && n <= 114) return n;
      }
    }
    return null;
  }



  private async handleGreeting(): Promise<AIResponse> {
    const greetings = [
      'Ve aleykümselam ve rahmetullahi ve berekâtüh! Size İslami konularda güvenilir bilgi sunmaktan mutluluk duyarım.',
      'Merhaba! İslam Rehberi olarak Kur\'an, hadis ve fıkıh kaynaklarına dayalı bilgi sunabilirim.',
      'Hoş geldiniz! İslam\'ın güzel öğretileri hakkında güvenilir kaynaklara dayanarak bilgi paylaşabilirim.'
    ];
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    
    return {
      text: `${randomGreeting}\n\nSize nasıl yardımcı olabilirim? İbadet, inanç, ahlak, Kur'an, hadis veya fıkıh gibi konularda sorularınızı bekliyorum.`,
      confidence: 1.0,
      relatedQuestions: [
        'İslam\'ın beş şartı nelerdir?',
        'Namaz nasıl kılınır?',
        'Kuran-ı Kerim hakkında bilgi ver',
        'Oruç hakkında bilgi ver'
      ],
      conversationContext: this.currentContext
    };
  }

  // Sohbet geçmişini temizle
  clearConversationHistory() {
    this.conversationHistory = [];
    this.currentContext = {
      topic: 'general',
      previousQuestions: [],
      conversationFlow: []
    };
  }

  // Kullanıcı tercihlerini ayarla
  setUserPreferences(preferences: UserPreferences) {
    this.currentContext.userPreferences = preferences;
  }

  // Conversation summary
  getConversationSummary(): string {
    const topicCounts = this.conversationHistory.reduce((acc, step) => {
      acc[step.topic] = (acc[step.topic] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const mainTopics = Object.keys(topicCounts)
      .sort((a, b) => topicCounts[b] - topicCounts[a])
      .slice(0, 3);

    return `Bu sohbette şu konuları ele aldık: ${mainTopics.join(', ')}. Toplam ${this.conversationHistory.length} soru cevapladık.`;
  }

  // ═══ ÖĞRENME SİSTEMİ METODLARı ═══

  /**
   * Kullanıcının düzeltme yapıp yapmadığını algılar.
   * Kalıplar:
   *  - "bu sorunun cevabı ..."
   *  - "doğrusu şu: ..."
   *  - "aslında cevap ..."
   *  - "hayır, ... doğru cevap ..."
   *  - "yanlış, doğrusu ..."
   *  - "şunu öğren: soru: ... cevap: ..."
   */
  private detectCorrection(query: string): { question: string; answer: string } | null {
    const q = query.trim();
    const qLower = q.toLowerCase();
    
    // Kalıp 1: "bu sorunun cevabı ..." veya "bunun cevabı ..."
    let match = q.match(/(?:bu\s+sorunun|bunun|sorunun)\s+cevab[ıi]\s+(.+)/i);
    if (match) {
      const answer = match[1].replace(/^[:\-–—=]\s*/, '').trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 2: "doğrusu şu: ..." veya "doğru cevap ..."
    match = q.match(/(?:doğrusu|doğru\s+cevap)\s*[:\-–—]?\s*(.+)/i);
    if (match) {
      const answer = match[1].trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 3: "aslında ..." veya "aslında cevap ..."
    match = q.match(/^asl[ıi]nda\s+(?:cevap\s+)?(.+)/i);
    if (match) {
      const answer = match[1].replace(/^[:\-–—=]\s*/, '').trim();
      if (answer.length > 5) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 4: "yanlış, doğrusu ..." veya "hayır, doğru cevap ..."
    match = q.match(/^(?:yanlış|yanlis|hata|hayır)[,;.!\s]+(?:doğrusu|doğru\s+cevap|cevab[ıi])\s*[:\-–—]?\s*(.+)/i);
    if (match) {
      const answer = match[1].trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 5: Açık format — "şunu öğren: soru: ... cevap: ..."
    match = q.match(/(?:şunu\s+öğren|bunu\s+öğren|öğren)[:\-–—\s]+(?:soru\s*[:\-–—]\s*)(.+?)(?:cevap\s*[:\-–—]\s*)(.+)/i);
    if (match) {
      const question = match[1].trim();
      const answer = match[2].trim();
      if (question.length > 2 && answer.length > 2) {
        return { question, answer };
      }
    }

    // Kalıp 6: "soru: ... cevap: ..." (doğrudan öğretme)
    match = q.match(/^soru\s*[:\-–—]\s*(.+?)(?:\s+cevap\s*[:\-–—]\s*)(.+)/i);
    if (match) {
      const question = match[1].trim();
      const answer = match[2].trim();
      if (question.length > 2 && answer.length > 2) {
        return { question, answer };
      }
    }

    // Kalıp 7: "... bilgisini kaydet" veya "... olarak öğren"
    match = q.match(/(.+?)\s+(?:bilgisini\s+kaydet|olarak\s+öğren|diye\s+kaydet)/i);
    if (match) {
      const content = match[1].trim();
      // İçeriğin soru-cevap formatında olup olmadığını kontrol et
      if (content.length > 5) {
        return {
          question: this.lastAskedQuestion || 'Kullanıcının öğrettiği bilgi',
          answer: content
        };
      }
    }

    // Kalıp 8: "cevap: ..." veya "cevap : ..." (doğrudan düzeltme)
    match = q.match(/^cevap\s*[:\-–—=]\s*(.+)/i);
    if (match) {
      const answer = match[1].trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 9: "düzeltme: ..." veya "düzeltme : ..."
    match = q.match(/^düzeltme\s*[:\-–—=]\s*(.+)/i);
    if (match) {
      const answer = match[1].trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 10: "yanlış verdin/cevapladın, ..." veya "bu doğru değil, ..."
    match = q.match(/^(?:yanlış\s+(?:verdin|cevapladın|söyledin|bilgi)|bu\s+doğru\s+değil|hatalı\s+cevap|yanlış\s+cevap)[,;.!\s]+(.+)/i);
    if (match) {
      const answer = match[1].replace(/^(?:doğrusu|cevabı|doğru\s+cevap)\s*[:\-–—=]?\s*/i, '').trim();
      if (answer.length > 2) {
        return {
          question: this.lastAskedQuestion || this.getLastQuestionFromHistory(),
          answer
        };
      }
    }

    // Kalıp 11: "hayır, ..." (kısa düzeltme - cevap niteliğinde)
    match = q.match(/^hayır[,;.!\s]+(.+)/i);
    if (match) {
      const rest = match[1].trim();
      // "hayır" sonrası en az bir cümle uzunluğunda cevap varsa düzeltme say
      if (rest.length > 10 && this.lastAskedQuestion) {
        return {
          question: this.lastAskedQuestion,
          answer: rest
        };
      }
    }

    return null;
  }

  /**
   * Metinden anahtar kelimeleri çıkarır
   */
  private extractKeywords(text: string): string[] {
    const stopWords = ['bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında', 
      'bilgi', 'ver', 'söyle', 'anlat', 'bana', 'bize', 'ne', 'var', 'mı', 'mi', 
      'bu', 'şu', 'da', 'de', 'ki', 'ise', 've', 'veya', 'ama', 'fakat', 'çünkü',
      'olan', 'olarak', 'daha', 'çok', 'her', 'bazı', 'kadar', 'sonra', 'önce',
      'doğrusu', 'cevabı', 'aslında', 'yanlış', 'doğru', 'cevap', 'soru'];
    
    return text.toLowerCase()
      .split(/\s+/)
      .filter(w => w.length > 2 && !stopWords.includes(w))
      .filter((w, i, arr) => arr.indexOf(w) === i) // unique
      .slice(0, 10);
  }

  /**
   * Konuşma geçmişinden son soruyu alır
   */
  private getLastQuestionFromHistory(): string {
    const questions = this.currentContext.previousQuestions;
    // Son soru düzeltme mesajı olabilir, ondan bir öncekine bak
    if (questions.length >= 2) {
      return questions[questions.length - 2];
    }
    if (questions.length >= 1) {
      return questions[questions.length - 1];
    }
    return 'Genel bilgi';
  }

  /**
   * Kullanıcının öğrettiği bilgileri listeler
   */
  private async listLearnedKnowledge(): Promise<AIResponse> {
    try {
      const allKnowledge = await databaseService.getAllUserKnowledge();
      
      if (allKnowledge.length === 0) {
        return {
          text: 'Henüz bana öğretilmiş bir bilgi yok. Sohbet sırasında bana yeni bilgiler öğretebilirsiniz!\n\nÖrnek kullanım:\n• "Bu sorunun cevabı ..."\n• "Doğrusu şu: ..."\n• "Soru: ... Cevap: ..."\n• "Şunu öğren: soru: ... cevap: ..."',
          confidence: 1.0,
          relatedQuestions: ['İslam\'ın beş şartı nelerdir?', 'Namaz nasıl kılınır?'],
          conversationContext: this.currentContext
        };
      }

      const items = allKnowledge.slice(0, 10).map((k, i) => 
        `${i + 1}. ❓ ${k.question}\n   💡 ${k.answer.length > 100 ? k.answer.slice(0, 100) + '...' : k.answer}`
      );

      const moreText = allKnowledge.length > 10 ? `\n\n... ve ${allKnowledge.length - 10} bilgi daha.` : '';

      return {
        text: `📚 Öğrendiğim Bilgiler (Toplam: ${allKnowledge.length}):\n\n${items.join('\n\n')}${moreText}`,
        confidence: 1.0,
        relatedQuestions: ['Yeni bilgi öğret', 'Tüm bilgileri sil'],
        conversationContext: this.currentContext
      };
    } catch (error) {
      return {
        text: 'Bilgileri listelerken bir hata oluştu.',
        confidence: 0.5,
        conversationContext: this.currentContext
      };
    }
  }
}
