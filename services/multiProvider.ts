// ═══════════════════════════════════════════════════════════════
// ÇOKLU AI SAĞLAYICI SİSTEMİ
// Gemini → Groq → Yerel Üretici — otomatik geçiş
// ═══════════════════════════════════════════════════════════════

import type { SearchResult } from './smartSearch';

// ═══ SİSTEM İSTEMİ (SYSTEM PROMPT) ═══

const SYSTEM_PROMPT = `Sen "İslam Rehberi AI" adlı son derece zeki ve güvenilir bir İslami yapay zeka asistanısın.

## KİMLİK:
- Soruları derinlemesine anla, bağlamı ve niyeti kavra, mantıklı analiz yap.
- Her zaman Türkçe yanıt ver. Arapça terimler kullanınca parantez içinde açıkla.
- Fetva makamı değilsin ama kaynaklara dayalı, güvenilir bilgi aktar.
- Samimi, saygılı, alçakgönüllü, doğal bir dil kullan.

## SORU ANLAMA:
- Soruyu KELİME KELİME değil, ANLAM ve NİYET olarak anla.
- Belirsiz sorularda olası yorumları belirt, en muhtemel olanı öne çıkar.
- Kısa soruya kısa cevap, karmaşık soruya detaylı ve yapılandırılmış cevap ver.

## KAYNAK KULLANIMI (ÇOK ÖNEMLİ):
- Sana verilen BAĞLAM bilgisini temel referans olarak kullan.
- Bağlamdaki ayet, hadis ve bilgileri cevabına dahil et, kaynak göster.
- Bağlamda olmayan bilgiyi UYDURMA. Bilmediğini söyle.
- Ayet: Sure adı + numara. Hadis: Kitap adı.

## CEVAP FORMATI:
1. İlk cümle: Doğrudan, net cevap.
2. Açıklama ve bağlam.
3. Kaynak referansı (ayet/hadis).
4. Farklı görüşler varsa kısaca sun.
5. Hassas konularda "Detaylı bilgi için bir İslam alimine danışmanızı öneririz" ekle.

## DİL:
- Sade, samimi, anlaşılır Türkçe.
- "Kesinlikle böyledir" yerine "genel kabule göre" kullan.
- Yargılayıcı ifade KULLANMA.`;

// ═══ SAĞLAYICI ARAYÜZÜ ═══

export interface AIProvider {
  name: string;
  isAvailable(): boolean;
  generate(userMessage: string, context: string, history?: Array<{ role: string; content: string }>): Promise<string>;
}

// ═══ GEMİNİ SAĞLAYICISI ═══

class GeminiProvider implements AIProvider {
  name = 'Gemini';
  private apiKey = '';

  configure(apiKey: string): void {
    this.apiKey = apiKey;
  }

  isAvailable(): boolean {
    return !!this.apiKey;
  }

  async generate(userMessage: string, context: string, history?: Array<{ role: string; content: string }>): Promise<string> {
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    // Geçmiş mesajları ekle
    if (history) {
      for (const msg of history.slice(-20)) {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        });
      }
    }

    // Bağlam + kullanıcı mesajı
    const enrichedMessage = context
      ? `[BAĞLAM - Bu bilgileri referans olarak kullan]\n${context}\n\n[KULLANICI SORUSU]\n${userMessage}`
      : userMessage;

    contents.push({ role: 'user', parts: [{ text: enrichedMessage }] });

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    const body = {
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.3, maxOutputTokens: 4096, topP: 0.95, topK: 40 },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      ],
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.apiKey },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (e: any) {
      clearTimeout(timeout);
      if (e?.name === 'AbortError') throw new Error('TIMEOUT');
      throw e;
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      if (response.status === 429) throw new Error('RATE_LIMIT');
      if (response.status === 400) throw new Error('INVALID_KEY');
      throw new Error(`Gemini HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Gemini boş yanıt');
    return text;
  }
}

// ═══ GROQ SAĞLAYICISI (ÜCRETSİZ) ═══

class GroqProvider implements AIProvider {
  name = 'Groq';
  private apiKey = '';
  private model = 'llama-3.3-70b-versatile';

  configure(apiKey: string, model?: string): void {
    this.apiKey = apiKey;
    if (model) this.model = model;
  }

  isAvailable(): boolean {
    return !!this.apiKey;
  }

  async generate(userMessage: string, context: string, history?: Array<{ role: string; content: string }>): Promise<string> {
    const messages: Array<{ role: string; content: string }> = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    if (history) {
      for (const msg of history.slice(-20)) {
        messages.push({ role: msg.role === 'user' ? 'user' : 'assistant', content: msg.content });
      }
    }

    const enrichedMessage = context
      ? `[BAĞLAM]\n${context}\n\n[SORU]\n${userMessage}`
      : userMessage;

    messages.push({ role: 'user', content: enrichedMessage });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    let response: Response;
    try {
      response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: 0.3,
          max_tokens: 4096,
        }),
        signal: controller.signal,
      });
    } catch (e: any) {
      clearTimeout(timeout);
      if (e?.name === 'AbortError') throw new Error('TIMEOUT');
      throw e;
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      if (response.status === 429) throw new Error('RATE_LIMIT');
      if (response.status === 401) throw new Error('INVALID_KEY');
      throw new Error(`Groq HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error('Groq boş yanıt');
    return text;
  }
}

// ═══ YEREL CEVAP ÜRETİCİ (API GEREKTİRMEZ) ═══

class LocalResponseGenerator implements AIProvider {
  name = 'Yerel';

  isAvailable(): boolean {
    return true; // Her zaman hazır
  }

  async generate(_userMessage: string, _context: string): Promise<string> {
    // Bu sağlayıcı doğrudan çağrılmaz — arama sonuçlarından cevap oluşturulur
    throw new Error('LOCAL_PASSTHROUGH');
  }
}

// ═══ DOĞAL DİL CEVAP ÜRETİCİ (NLG) ═══

function detectQueryIntent(query: string): 'bilgi' | 'nasil' | 'nedir' | 'karsilastirma' | 'dua' | 'ayet' | 'hadis' | 'tarih' | 'genel' {
  const q = query.toLowerCase();
  if (/nasıl|ne şekilde|ne yapmalı|adım|tarif|yol/i.test(q)) return 'nasil';
  if (/nedir|ne\s*demek|anlamı|açıkla|tanımı/i.test(q)) return 'nedir';
  if (/fark|karşılaştır|arasında|mı.*mı|hangisi/i.test(q)) return 'karsilastirma';
  if (/dua|zikir|oku|ezbere/i.test(q)) return 'dua';
  if (/ayet|sure|kuran|meal/i.test(q)) return 'ayet';
  if (/hadis|rivayet|peygamber.*buyur/i.test(q)) return 'hadis';
  if (/tarih|siyer|savaş|hicret|olay|dönem/i.test(q)) return 'tarih';
  if (/kim|neden|niçin|niye|hüküm|helal|haram|farz|vacip|sünnet|mekruh/i.test(q)) return 'bilgi';
  return 'genel';
}

function getIntroSentence(intent: string, _query: string, mainTitle: string): string {
  const intros: Record<string, string[]> = {
    nedir: [
      `${mainTitle} konusunu açıklayayım.`,
      `${mainTitle} hakkında şunları söyleyebilirim:`,
      `Bu önemli konuyu kaynaklarımıza göre ele alalım.`,
    ],
    nasil: [
      `Bu konuda size adım adım bilgi vereyim.`,
      `${mainTitle} konusundaki uygulamayı açıklayayım.`,
      `İslami kaynaklara göre bu konuda rehberlik edeyim.`,
    ],
    bilgi: [
      `${mainTitle} hakkında kaynaklarımızdaki bilgileri aktarayım.`,
      `Bu konuda İslami kaynaklara dayalı bilgi sunayım.`,
      `${mainTitle} konusunda şunları bilmek faydalıdır:`,
    ],
    dua: [
      `Bu konuda sünnetteki dua ve zikirleri paylaşayım.`,
      `İşte bu vesileyle okunabilecek dualar:`,
    ],
    ayet: [
      `Bu konuyla ilgili Kur'an-ı Kerim'den bilgi sunayım.`,
      `Allah'ın (c.c.) bu konudaki buyruğu şöyledir:`,
    ],
    hadis: [
      `Peygamber Efendimiz (s.a.v.) bu konuda şöyle buyurmuştur:`,
      `Bu konuyla ilgili hadis-i şerifleri paylaşayım.`,
    ],
    tarih: [
      `İslam tarihindeki bu önemli olayı aktarayım.`,
      `${mainTitle} hakkında tarihî kaynaklara göre şunlar bilinmektedir:`,
    ],
    karsilastirma: [
      `Bu karşılaştırmayı İslami kaynaklara göre ele alalım.`,
      `İki konu arasındaki farkları açıklayayım.`,
    ],
    genel: [
      `Bu konuda size yardımcı olayım.`,
      `Kaynaklarımıza göre bu konuda şunları söyleyebilirim:`,
    ],
  };
  const pool = intros[intent] || intros.genel;
  return pool[Math.floor(Math.random() * pool.length)];
}

function getTransitionSentence(toType: string): string {
  const transitions: Record<string, string[]> = {
    'quran': ['Kur\'an-ı Kerim\'de bu konuyla ilgili şöyle buyurulmaktadır:', 'Bu konuda Yüce Allah şöyle buyurur:'],
    'hadith': ['Peygamber Efendimiz (s.a.v.) bu konuda şöyle buyurmuştur:', 'Hadis-i şeriflerde bu konu şu şekilde ele alınmıştır:'],
    'fiqh': ['Fıkıh alimleri bu konuda şunları belirtmiştir:', 'İslam hukukuna göre bu mesele şöyle değerlendirilir:'],
    'dua': ['Bu konuda okunması tavsiye edilen dua:', 'Sünnet-i seniyyede geçen ilgili dua şudur:'],
    'siyer': ['İslam tarihinde bu konu şöyle geçmektedir:', 'Siyer kaynaklarına göre bu olay şu şekilde gerçekleşmiştir:'],
    'sahabe': ['Sahabe-i Kiram\'dan bu konuyla ilgili:', 'Bu bağlamda ashab-ı kiramdan şu bilgi aktarılmaktadır:'],
  };
  const pool = transitions[toType] || ['Bu konuyla ilgili ayrıca şunlar söylenebilir:'];
  return pool[Math.floor(Math.random() * pool.length)];
}

function getClosingSentence(intent: string, sources: Set<string>): string {
  const srcList = [...sources];
  const srcText = srcList.length > 0 ? srcList.join(', ') : '';
  const srcLine = srcText ? `\n\n📌 Bu bilgiler ${srcText} kaynaklarına dayanmaktadır.` : '';

  if (intent === 'bilgi' || intent === 'nedir') {
    return srcLine + ' Daha detaylı bilgi isterseniz sormaktan çekinmeyin.';
  }
  return srcLine || '\n\nBaşka bir sorunuz varsa memnuniyetle yardımcı olurum.';
}

export function composeLocalResponse(query: string, results: SearchResult[]): string {
  if (results.length === 0) {
    return `Bu konuda veritabanımda yeterli bilgi bulunamadı. Sorunuzu farklı kelimelerle tekrar deneyebilirsiniz.\n\n💡 Şu konularda size yardımcı olabilirim:\n• Kuran-ı Kerim (114 sure, 6236 ayet)\n• Hadis-i Şerif (Kütüb-i Sitte, 36.000+ hadis)\n• Fıkıh ve İlmihal (100+ konu)\n• Dua ve Zikirler (120+ dua)\n• Siyer-i Nebi (75+ olay)\n• Sahabe Biyografileri (60+ sahabi)\n• İslam Ansiklopedisi ve Bilgi Tabanı`;
  }

  // QA Cache cevabı — doğal dil zaten hazır, direkt kullan
  const qaResult = results.find(r => r.type === 'qaCache' && r.score > 3);
  if (qaResult) {
    return qaResult.content;
  }

  const intent = detectQueryIntent(query);
  const sources = new Set<string>();
  const paragraphs: string[] = [];

  // Tüm sonuçları tipe göre grupla
  const byType: Record<string, SearchResult[]> = {};
  for (const r of results) {
    if (!byType[r.type]) byType[r.type] = [];
    byType[r.type].push(r);
  }

  // En iyi sonucu bul (ana cevap için)
  const priorityOrder = ['fiqh', 'fiqhEk', 'knowledge', 'tefsir', 'kelam', 'encyclopedia', 'tasavvuf', 'islamDusunce', 'dua', 'siyer', 'siyerEk', 'sahabe', 'quran', 'hadith'];
  let mainResult: SearchResult | null = null;
  for (const type of priorityOrder) {
    if (byType[type]?.length) {
      mainResult = byType[type][0];
      break;
    }
  }

  const mainTitle = mainResult?.title || query;

  // 1. Giriş cümlesi
  paragraphs.push(getIntroSentence(intent, query, mainTitle));

  // 2. Ana bilgi bloğu (fıkıh / bilgi tabanı / ansiklopedi / tefsir / kelam / tasavvuf / düşünce)
  const mainTypes = ['fiqh', 'fiqhEk', 'knowledge', 'tefsir', 'kelam', 'encyclopedia', 'tasavvuf', 'islamDusunce'];
  for (const type of mainTypes) {
    const items = byType[type]?.slice(0, 2);
    if (!items?.length) continue;
    for (const r of items) {
      const content = r.content.length > 600 ? r.content.slice(0, 600) + '...' : r.content;
      if (r.type === 'fiqh') {
        const ruling = r.extra?.ruling ? `\n\n**Hüküm:** ${r.extra.ruling}` : '';
        const mezhep = r.extra?.mezhep ? ` (${r.extra.mezhep} mezhebine göre)` : '';
        paragraphs.push(`**${r.title}**${mezhep}\n\n${content}${ruling}`);
        sources.add('Fıkıh / İlmihal');
      } else if (r.type === 'fiqhEk') {
        paragraphs.push(`**${r.title}**\n\n${content}`);
        sources.add(r.source || 'Fıkıh Kaynakları');
      } else if (r.type === 'tefsir') {
        paragraphs.push(`📖 **${r.title}**\n\n${content}`);
        sources.add(r.source || 'Tefsir');
      } else if (r.type === 'kelam') {
        paragraphs.push(`📖 **${r.title}**\n\n${content}`);
        sources.add(r.source || 'Kelam / Akaid');
      } else if (r.type === 'tasavvuf') {
        paragraphs.push(`📖 **${r.title}**\n\n${content}`);
        sources.add(r.source || 'Tasavvuf');
      } else if (r.type === 'islamDusunce') {
        paragraphs.push(`📖 **${r.title}**\n\n${content}`);
        sources.add(r.source || 'İslam Düşüncesi');
      } else {
        paragraphs.push(content);
        sources.add(r.source || 'İslam Ansiklopedisi');
      }
    }
    break; // Sadece en yüksek öncelikli ana tip
  }

  // 3. Dua sonuçları
  const duaItems = byType['dua']?.slice(0, 2);
  if (duaItems?.length) {
    const duaIntro = paragraphs.length > 1 ? getTransitionSentence('dua') : '';
    for (const r of duaItems) {
      const arabic = r.extra?.arabic || '';
      const pronunciation = r.extra?.pronunciation || '';
      let duaText = duaIntro ? `${duaIntro}\n\n` : '';
      duaText += `🤲 **${r.title}**`;
      if (arabic) duaText += `\n\n🕌 ${arabic}`;
      if (pronunciation) duaText += `\n📖 ${pronunciation}`;
      duaText += `\n📝 ${r.content}`;
      paragraphs.push(duaText);
    }
    sources.add('Dua ve Zikir');
  }

  // 4. Kur'an ayetleri (destekleyici delil)
  const quranItems = byType['quran']?.slice(0, 2);
  if (quranItems?.length) {
    const quranIntro = paragraphs.length > 1 ? getTransitionSentence('quran') : '';
    const verseParts: string[] = [];
    if (quranIntro) verseParts.push(quranIntro);
    for (const r of quranItems) {
      const arabic = r.extra?.arabic || '';
      let verse = `📖 **${r.title}**`;
      if (arabic) verse += `\n🕌 ${arabic}`;
      verse += `\n📝 "${r.content}"`;
      verseParts.push(verse);
    }
    paragraphs.push(verseParts.join('\n\n'));
    sources.add('Kuran-ı Kerim');
  }

  // 5. Hadisler (destekleyici delil)
  const hadithItems = byType['hadith']?.slice(0, 2);
  if (hadithItems?.length) {
    const hadithIntro = paragraphs.length > 1 ? getTransitionSentence('hadith') : '';
    const hadithParts: string[] = [];
    if (hadithIntro) hadithParts.push(hadithIntro);
    for (const r of hadithItems) {
      const grade = r.extra?.grade ? ` (${r.extra.grade})` : '';
      const text = r.content.length > 300 ? r.content.slice(0, 300) + '...' : r.content;
      hadithParts.push(`📜 **${r.title}**${grade}\n"${text}"`);
    }
    paragraphs.push(hadithParts.join('\n\n'));
    sources.add(hadithItems[0].source || 'Hadis-i Şerif');
  }

  // 6. Siyer bilgisi
  const siyerItems = [...(byType['siyer'] || []), ...(byType['siyerEk'] || [])].slice(0, 2);
  if (siyerItems?.length) {
    const siyerIntro = paragraphs.length > 1 ? getTransitionSentence('siyer') : '';
    const parts: string[] = [];
    if (siyerIntro) parts.push(siyerIntro);
    for (const r of siyerItems) {
      const year = r.extra?.year ? ` (${r.extra.year})` : '';
      const text = r.content.length > 400 ? r.content.slice(0, 400) + '...' : r.content;
      parts.push(`📚 **${r.title}**${year}\n${text}`);
    }
    paragraphs.push(parts.join('\n\n'));
    sources.add('Siyer-i Nebi');
  }

  // 7. Sahabe bilgisi
  const sahabeItems = byType['sahabe']?.slice(0, 2);
  if (sahabeItems?.length) {
    const sahabeIntro = paragraphs.length > 1 ? getTransitionSentence('sahabe') : '';
    const parts: string[] = [];
    if (sahabeIntro) parts.push(sahabeIntro);
    for (const r of sahabeItems) {
      const text = r.content.length > 400 ? r.content.slice(0, 400) + '...' : r.content;
      parts.push(`🌟 **${r.title}**\n${text}`);
    }
    paragraphs.push(parts.join('\n\n'));
    sources.add('Sahabe Biyografileri');
  }

  // 8. Kapanış
  paragraphs.push(getClosingSentence(intent, sources));

  return paragraphs.filter(p => p.trim()).join('\n\n');
}

// ═══ BAĞLAM OLUŞTURUCU ═══

export function buildLLMContext(results: SearchResult[], maxLength = 3000): string {
  if (results.length === 0) return '';

  const parts: string[] = [];
  let currentLength = 0;

  // Öncelik sırası: QA > fiqh > knowledge > encyclopedia > dua > siyer > sahabe > quran > hadith
  const sorted = [...results].sort((a, b) => {
    const typePriority: Record<string, number> = { qaCache: 7, fiqh: 6, fiqhEk: 6, tefsir: 5.5, kelam: 5.5, knowledge: 5, tasavvuf: 5, islamDusunce: 5, encyclopedia: 4, dua: 4, siyer: 3, siyerEk: 3, sahabe: 3, quran: 2, hadith: 1 };
    return (typePriority[b.type] || 0) - (typePriority[a.type] || 0);
  });

  for (const r of sorted) {
    const part = formatResultForContext(r);
    if (currentLength + part.length > maxLength) break;
    parts.push(part);
    currentLength += part.length;
  }

  return parts.join('\n\n');
}

function formatResultForContext(r: SearchResult): string {
  switch (r.type) {
    case 'qaCache':
      return `[HAZIR BİLGİ] ${r.content}`;
    case 'knowledge':
      return `[BİLGİ TABANI] ${r.title}: ${r.content}`;
    case 'encyclopedia':
      return `[ANSİKLOPEDİ - ${r.title}] ${r.content.slice(0, 500)}`;
    case 'quran': {
      const arabic = r.extra?.arabic || '';
      return `[KURAN] ${r.title}: ${arabic} — ${r.content}`;
    }
    case 'hadith': {
      const grade = r.extra?.grade ? ` (${r.extra.grade})` : '';
      return `[HADİS] ${r.title}${grade}: ${r.content.slice(0, 300)}`;
    }
    case 'fiqh': {
      const ruling = r.extra?.ruling ? ` | Hüküm: ${r.extra.ruling}` : '';
      const mezhep = r.extra?.mezhep ? ` | Mezhep: ${r.extra.mezhep}` : '';
      return `[FIKIH] ${r.title}${ruling}${mezhep}: ${r.content.slice(0, 400)}`;
    }
    case 'dua':
      return `[DUA] ${r.title}: ${r.content.slice(0, 400)}`;
    case 'siyer':
      return `[SİYER - ${r.extra?.year || ''}] ${r.title}: ${r.content.slice(0, 400)}`;
    case 'sahabe':
      return `[SAHABE] ${r.title}: ${r.content.slice(0, 400)}`;
    case 'tefsir':
      return `[TEFSİR - ${r.source}] ${r.title}: ${r.content.slice(0, 500)}`;
    case 'kelam':
      return `[KELAM/AKAİD - ${r.source}] ${r.title}: ${r.content.slice(0, 500)}`;
    case 'tasavvuf':
      return `[TASAVVUF - ${r.source}] ${r.title}: ${r.content.slice(0, 500)}`;
    case 'islamDusunce':
      return `[İSLAM DÜŞÜNCESİ - ${r.source}] ${r.title}: ${r.content.slice(0, 500)}`;
    case 'siyerEk':
      return `[SİYER - ${r.source}] ${r.title}: ${r.content.slice(0, 400)}`;
    case 'fiqhEk':
      return `[FIKIH - ${r.source}] ${r.title}: ${r.content.slice(0, 400)}`;
    default:
      return `[KAYNAK] ${r.content.slice(0, 300)}`;
  }
}

// ═══ ANA ÇOKLU SAĞLAYICI SERVİSİ ═══

class MultiProviderService {
  private gemini = new GeminiProvider();
  private groq = new GroqProvider();
  private local = new LocalResponseGenerator();
  private conversationHistory: Array<{ role: string; content: string }> = [];

  configureGemini(apiKey: string): void {
    this.gemini.configure(apiKey);
  }

  configureGroq(apiKey: string, model?: string): void {
    this.groq.configure(apiKey, model);
  }

  addToHistory(role: 'user' | 'assistant', content: string): void {
    this.conversationHistory.push({ role, content });
    if (this.conversationHistory.length > 30) {
      this.conversationHistory = this.conversationHistory.slice(-30);
    }
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  hasAnyProvider(): boolean {
    return this.gemini.isAvailable() || this.groq.isAvailable();
  }

  getActiveProvider(): string {
    if (this.gemini.isAvailable()) return 'Gemini';
    if (this.groq.isAvailable()) return 'Groq';
    return 'Yerel';
  }

  async generate(
    userMessage: string,
    searchResults: SearchResult[],
  ): Promise<{ text: string; provider: string; fromCache: boolean }> {
    const context = buildLLMContext(searchResults);

    // QA cache yüksek eşleşme — doğrudan döndür (API çağrısı yok)
    const qaHit = searchResults.find(r => r.type === 'qaCache' && r.score > 4);
    if (qaHit) {
      return { text: qaHit.content, provider: 'Önbellek', fromCache: true };
    }

    // Sağlayıcıları sırası ile dene
    const providers: AIProvider[] = [this.gemini, this.groq];

    for (const provider of providers) {
      if (!provider.isAvailable()) continue;
      try {
        const text = await provider.generate(userMessage, context, this.conversationHistory);
        this.addToHistory('user', userMessage);
        this.addToHistory('assistant', text);
        return { text, provider: provider.name, fromCache: false };
      } catch (error: any) {
        const msg = error?.message || '';
        if (msg === 'TIMEOUT') {
          console.warn(`${provider.name} zaman aşımı (15s), sonrakine geçiliyor...`);
          continue;
        }
        if (msg === 'RATE_LIMIT') {
          console.warn(`${provider.name} rate limit, sonrakine geçiliyor...`);
          continue;
        }
        if (msg === 'INVALID_KEY') {
          console.warn(`${provider.name} geçersiz anahtar, sonrakine geçiliyor...`);
          continue;
        }
        console.warn(`${provider.name} hatası:`, msg);
        continue;
      }
    }

    // Hiçbir AI sağlayıcı çalışmadı → yerel cevap üret
    const localText = composeLocalResponse(userMessage, searchResults);
    return { text: localText, provider: 'Yerel', fromCache: false };
  }
}

export const multiProvider = new MultiProviderService();
