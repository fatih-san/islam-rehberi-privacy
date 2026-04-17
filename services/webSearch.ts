// ═══════════════════════════════════════════════════════════════
// WEB ARAMA SERVİSİ — Google üzerinden kısa cevap çekme
// Uygulama içinde cevap bulunamadığında fallback olarak kullanılır
// ═══════════════════════════════════════════════════════════════

import { databaseService } from './database';

interface WebSearchResult {
  title: string;
  snippet: string;
  link: string;
}

/**
 * Google Custom Search veya Gemini "grounding with Google Search" ile web araması yapar.
 * Gemini API'nin kendi web araması yeteneğini kullanır — ekstra API key gerekmez.
 */
export async function searchWebWithGemini(query: string): Promise<string | null> {
  try {
    const settings = await databaseService.getUserSettings();
    const apiKey = settings.geminiApiKey;
    if (!apiKey) {
      console.warn('Web arama: Gemini API key yok');
      return null;
    }

    // Gemini 2.0 Flash ile web destekli arama
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const body = {
      contents: [{
        parts: [{
          text: `Aşağıdaki soruyu web bilgilerine dayanarak Türkçe olarak kısa ve öz cevapla. 
İslami bir soru ise güvenilir kaynaklara dayalı bilgi ver.
Cevabın sonunda "(Web kaynakları referans alınmıştır)" yaz.

Soru: ${query}`
        }]
      }],
      tools: [{
        google_search: {}
      }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
      },
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (e: any) {
      clearTimeout(timeout);
      if (e?.name === 'AbortError') {
        console.warn('Web arama zaman aşımı (20s)');
        return null;
      }
      throw e;
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      // grounding desteklenmiyorsa sessizce null dön
      console.warn('Web arama hatası:', response.status);
      return null;
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;

    return text.trim();
  } catch (error) {
    console.error('Web arama hatası:', error);
    return null;
  }
}

/**
 * Basit fallback: Gemini'ye direkt web araması yaptır (grounding yoksa)
 */
export async function searchWebFallback(query: string): Promise<string | null> {
  try {
    const settings = await databaseService.getUserSettings();
    const apiKey = settings.geminiApiKey;
    if (!apiKey) return null;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const body = {
      contents: [{
        parts: [{
          text: `Sen İslami bilgi asistanısın. Aşağıdaki soruyu bildiğin en güncel bilgilerle Türkçe olarak cevapla. 
Kısa, öz ve doğru bilgi ver. İslami konularda Ehl-i Sünnet çerçevesinde kal.
Emin olmadığın bilgileri "kesin" olarak sunma, "genel kabule göre" gibi ifadeler kullan.

Soru: ${query}`
        }]
      }],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 1024,
      },
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (e: any) {
      clearTimeout(timeout);
      return null;
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) return null;

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text?.trim() || null;
  } catch (error) {
    console.error('Web fallback hatası:', error);
    return null;
  }
}
