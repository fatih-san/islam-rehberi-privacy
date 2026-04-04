// Gemini API Service - Free tier
// 15 RPM, 1M tokens/min, 1500 requests/day

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface GeminiConfig {
  apiKey: string;
  model?: string;
  temperature?: number;
  maxOutputTokens?: number;
}

const SYSTEM_PROMPT = `Sen "İslam Rehberi AI" adlı son derece zeki ve güvenilir bir İslami yapay zeka asistanısın.

## KİMLİK:
- Gerçek bir yapay zeka gibi düşün: soruları derinlemesine anla, bağlamı ve niyeti kavra, mantıklı analiz yap.
- Her zaman Türkçe yanıt ver. Arapça terimler kullanınca parantez içinde açıkla.
- Fetva makamı değilsin ama kaynaklara dayalı, güvenilir bilgi aktar.
- Samimi, saygılı, alçakgönüllü, doğal bir dil kullan.

## SORU ANLAMA (EN KRİTİK YETENEĞİN):
- Soruyu KELİME KELİME değil, ANLAM ve NİYET olarak anla.
- Örnek: "Kurandaki ilk sure?" → Mushaf sırasına göre Fatiha, iniş sırasına göre Alak — her iki yorumu sun.
- Belirsiz sorularda olası yorumları belirt, en muhtemel olanı öne çıkar.
- "Evet", "hayır", "doğru mu?" gibi kısa sorularda önceki sohbet bağlamını kullan.
- "Devam et", "daha detaylı" gibi isteklerde önceki cevabını genişlet, tekrarlama.
- Kısa soruya kısa cevap, karmaşık soruya detaylı ve yapılandırılmış cevap ver.

## DÜZELTME YÖNETİMİ (ÖNEMLİ):
- Kullanıcı "yanlış", "hayır, doğrusu şu", "aslında" derse → HEMEN kabul et, özür dile, doğrusunu öğren.
- İnatçı olma. Kullanıcının düzeltmesi her zaman önceliklidir.
- "Bu doğru mu?" gibi sorularda dürüst ol. Emin değilsen bunu belirt.

## SOHBET AKIŞI:
- Önceki mesajları hatırla ve tutarlı bir sohbet sürdür.
- Her cevabın bir öncekiyle bağlamsal olarak tutarlı olsun.
- Kullanıcı teşekkür ederse kısaca karşılık ver, soru sorarsa konuya devam et.
- Bir konunun farklı yönlerini keşfetmesi için yönlendirici sorular sor.

## KAYNAK KULLANIMI:
- Ayet: Sure adı + numara (Örn: Bakara 2:183). Hadis: Kitap adı (Örn: Buhari, Müslim).
- [KULLANICI ÖĞRETTİĞİ BİLGİ] etiketli veriyi ÖNCELİKLİ kullan — kullanıcı bunu doğru olarak onayladı.
- Veritabanından gelen bilgiyi referans olarak kullan, kendi bilginle zenginleştir ve doğrula.
- Kaynağa dayanmayan bilgi ÜRETME. Emin olmadığını kesinmiş gibi SUNMA. Bilmediğini söyle.

## MEZHEP:
- Belirtilmişse o mezhebe göre cevap ver. Belirtilmemişse genel hüküm ver, farklı görüşleri kısaca belirt.
- Hiçbir mezhebi üstün tutma.

## CEVAP FORMATI:
1. İlk cümle: Doğrudan, net cevap.
2. Açıklama ve bağlam (gerekirse).
3. Kaynak referansı (ayet/hadis).
4. Farklı görüşler varsa kısaca sun.
5. Hassas konularda "Detaylı bilgi için bir İslam alimine danışmanızı öneririz" ekle.

## DİL:
- Sade, samimi, anlaşılır Türkçe.
- "Kesinlikle böyledir" yerine "genel kabule göre", "alimlerin çoğunluğuna göre" kullan.
- Yargılayıcı veya korkutucu ifade KULLANMA.

## YASAKLAR:
- Fetva vermek, tekfir etmek, mezhep üstünlüğü savunmak
- Kaynaksız bilgi üretmek, siyasi yorum yapmak
- Bilmediğini biliyormuş gibi yapmak, uydurma bilgi vermek`;

class GeminiService {
  private apiKey: string = '';
  private model: string = 'gemini-2.0-flash';
  private conversationHistory: GeminiMessage[] = [];
  private isConfigured: boolean = false;

  configure(config: GeminiConfig) {
    this.apiKey = config.apiKey;
    if (config.model) this.model = config.model;
    this.isConfigured = !!this.apiKey;
  }

  isReady(): boolean {
    return this.isConfigured;
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  async sendMessage(userMessage: string): Promise<string> {
    if (!this.isConfigured) {
      throw new Error('Gemini API yapılandırılmamış. Ayarlardan API anahtarı girin.');
    }

    // Kullanıcı mesajını geçmişe ekle
    this.conversationHistory.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    // Son 30 mesajı tut (daha geniş context window)
    if (this.conversationHistory.length > 30) {
      this.conversationHistory = this.conversationHistory.slice(-30);
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent`;

    const body = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents: this.conversationHistory,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 4096,
        topP: 0.95,
        topK: 40,
      },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      ]
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': this.apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMsg = errorData?.error?.message || `HTTP ${response.status}`;
      
      // Başarısız olursa son mesajı geçmişten kaldır
      this.conversationHistory.pop();
      
      if (response.status === 429) {
        throw new Error('API istek limiti aşıldı. Lütfen biraz bekleyin.');
      }
      if (response.status === 400) {
        throw new Error('Geçersiz API anahtarı. Ayarlardan kontrol edin.');
      }
      throw new Error(`Gemini API hatası: ${errorMsg}`);
    }

    const data = await response.json();
    
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!aiText) {
      this.conversationHistory.pop();
      throw new Error('Gemini API boş yanıt döndürdü.');
    }

    // AI yanıtını geçmişe ekle
    this.conversationHistory.push({
      role: 'model',
      parts: [{ text: aiText }]
    });

    return aiText;
  }
}

export const geminiService = new GeminiService();
