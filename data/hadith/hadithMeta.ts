// Hadis Veri Modeli - Kütüb-i Sitte + El-Muvattâ
// Async JSON Asset Loading — Veriler assets/data/hadith/*.hdata dosyalarından yüklenir
// JS bundle'a dahil EDİLMEZ, runtime'da okunur

import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

export interface HadithEntry {
  /** Hadis numarası */
  n: number;
  /** Bölüm/kitap numarası */
  b: number;
  /** Bölüm içi hadis referans numarası */
  h: number;
  /** Arapça metin */
  ar: string;
  /** Türkçe metin */
  tr: string;
  /** Sıhhat derecesi (örn: "Sahih", "Hasen") */
  g?: string;
}

export interface HadithBookData {
  id: string;
  name: string;
  author: string;
  years: string;
  description: string;
  totalHadiths: number;
  /** Bölüm numarası -> Bölüm adı */
  sections: Record<string, string>;
  hadiths: HadithEntry[];
}

// ====== JSON Asset Referansları ======
// require() burada sadece Metro asset ID'si döndürür (dosya inline EDİLMEZ)
// Gerçek veri yüklemesi runtime'da expo-asset + expo-file-system ile yapılır

const assetModules: Record<string, number> = {
  bukhari: require('../../assets/data/hadith/bukhari.hdata'),
  muslim: require('../../assets/data/hadith/muslim.hdata'),
  tirmidhi: require('../../assets/data/hadith/tirmidhi.hdata'),
  abudawud: require('../../assets/data/hadith/abudawud.hdata'),
  nasai: require('../../assets/data/hadith/nasai.hdata'),
  ibnmajah: require('../../assets/data/hadith/ibnmajah.hdata'),
  malik: require('../../assets/data/hadith/malik.hdata'),
};

// ====== Registry ======
const hadithBooks = new Map<string, HadithBookData>();
let _allLoaded = false;
let _loadAllPromise: Promise<void> | null = null;

export function registerHadithBook(book: HadithBookData): void {
  hadithBooks.set(book.id, book);
}

/** Tek bir kitabı JSON asset'ten yükle (async) — çoklu fallback stratejisi */
async function loadBookAsync(id: string): Promise<HadithBookData | undefined> {
  if (hadithBooks.has(id)) return hadithBooks.get(id);
  const moduleId = assetModules[id];
  if (!moduleId) {
    console.warn(`[Hadis] Asset modül bulunamadı: ${id}`);
    return undefined;
  }

  try {
    const asset = Asset.fromModule(moduleId);

    // Strateji 1: fetch ile asset URI'den yükle (web + Android)
    try {
      // Web'de ve bazı Android durumlarında doğrudan URI üzerinden fetch çalışır
      if (asset.uri) {
        const resp = await fetch(asset.uri);
        if (resp.ok) {
          const data: HadithBookData = await resp.json();
          hadithBooks.set(id, data);
          console.log(`[Hadis] ✓ ${id} yüklendi (fetch/uri, ${data.totalHadiths} hadis)`);
          return data;
        }
      }
    } catch (e1) {
      console.log(`[Hadis] fetch/uri başarısız (${id}), downloadAsync deneniyor...`);
    }

    // Strateji 2: downloadAsync → localUri → fetch
    try {
      await asset.downloadAsync();
      const localUri = asset.localUri;
      if (localUri) {
        const resp = await fetch(localUri);
        if (resp.ok) {
          const data: HadithBookData = await resp.json();
          hadithBooks.set(id, data);
          console.log(`[Hadis] ✓ ${id} yüklendi (fetch/localUri, ${data.totalHadiths} hadis)`);
          return data;
        }
      }
    } catch (e2) {
      console.log(`[Hadis] fetch/localUri başarısız (${id}), FileSystem deneniyor...`);
    }

    // Strateji 3: downloadAsync → localUri → FileSystem.readAsStringAsync
    try {
      if (!asset.localUri) await asset.downloadAsync();
      if (asset.localUri) {
        const json = await FileSystem.readAsStringAsync(asset.localUri);
        const data: HadithBookData = JSON.parse(json);
        hadithBooks.set(id, data);
        console.log(`[Hadis] ✓ ${id} yüklendi (FileSystem, ${data.totalHadiths} hadis)`);
        return data;
      }
    } catch (e3) {
      console.log(`[Hadis] FileSystem başarısız (${id})`);
    }

    console.warn(`[Hadis] ✗ ${id} — tüm yükleme stratejileri başarısız. Platform: ${Platform.OS}`);
    return undefined;
  } catch (e) {
    console.warn(`[Hadis] ✗ Kritik hata (${id}):`, e);
    return undefined;
  }
}

/** Tüm kitapları seriyle yükle (bellek dostu) */
async function loadAllBooksAsync(): Promise<void> {
  if (_allLoaded) return;
  if (_loadAllPromise) return _loadAllPromise;
  _loadAllPromise = (async () => {
    const ids = Object.keys(assetModules);
    let loaded = 0;
    for (const id of ids) {
      const result = await loadBookAsync(id);
      if (result) loaded++;
    }
    console.log(`[Hadis] Toplam: ${loaded}/${ids.length} kitap yüklendi`);
    _allLoaded = true;
  })();
  return _loadAllPromise;
}

// ====== Senkron getter'lar (cache'den, önce loadAllBooksAsync çağrılmalı) ======

export function getHadithBook(id: string): HadithBookData | undefined {
  return hadithBooks.get(id);
}

export function getAllHadithBooks(): HadithBookData[] {
  return Array.from(hadithBooks.values());
}

export function getHadithBookIds(): string[] {
  return Object.keys(assetModules);
}

// ====== Async getter'lar ======

export async function getHadithBookAsync(id: string): Promise<HadithBookData | undefined> {
  return hadithBooks.get(id) || await loadBookAsync(id);
}

export async function getAllHadithBooksAsync(): Promise<HadithBookData[]> {
  await loadAllBooksAsync();
  return Array.from(hadithBooks.values());
}

/** Tüm hadis verilerini önceden yükle */
export async function preloadAllHadith(): Promise<void> {
  await loadAllBooksAsync();
}

/** Veriler yüklü mü? */
export function isHadithLoaded(): boolean {
  return _allLoaded;
}

/** Bir kitapta hadis ara */
export function searchInBook(bookId: string, query: string, limit = 50): HadithEntry[] {
  const book = hadithBooks.get(bookId);
  if (!book) return [];
  const q = query.toLowerCase();
  const results: HadithEntry[] = [];
  for (const h of book.hadiths) {
    if (results.length >= limit) break;
    if (h.tr.toLowerCase().includes(q) || h.ar.includes(query)) {
      results.push(h);
    }
  }
  return results;
}

/** Tüm kitaplarda hadis ara */
export function searchAllBooks(query: string, limit = 50): Array<{ bookId: string; hadith: HadithEntry }> {
  const q = query.toLowerCase();
  const results: Array<{ bookId: string; hadith: HadithEntry }> = [];
  for (const [bookId, book] of hadithBooks) {
    for (const h of book.hadiths) {
      if (results.length >= limit) return results;
      if (h.tr.toLowerCase().includes(q) || h.ar.includes(query)) {
        results.push({ bookId, hadith: h });
      }
    }
  }
  return results;
}

/** Bir kitabın belirli bölümündeki hadisleri getir */
export function getHadithsBySection(bookId: string, sectionNum: number): HadithEntry[] {
  const book = hadithBooks.get(bookId);
  if (!book) return [];
  return book.hadiths.filter(h => h.b === sectionNum);
}

/** Toplam yüklenen hadis sayısı */
export function getTotalHadithCount(): number {
  let total = 0;
  for (const book of hadithBooks.values()) {
    total += book.hadiths.length;
  }
  return total;
}

/** Toplam yüklenen kitap sayısı */
export function getLoadedBookCount(): number {
  return hadithBooks.size;
}
