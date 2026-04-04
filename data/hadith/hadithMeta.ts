// Hadis Veri Modeli - Kütüb-i Sitte + El-Muvattâ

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

// ====== Registry ======
const hadithBooks = new Map<string, HadithBookData>();

export function registerHadithBook(book: HadithBookData): void {
  hadithBooks.set(book.id, book);
}

export function getHadithBook(id: string): HadithBookData | undefined {
  return hadithBooks.get(id);
}

export function getAllHadithBooks(): HadithBookData[] {
  return Array.from(hadithBooks.values());
}

export function getHadithBookIds(): string[] {
  return Array.from(hadithBooks.keys());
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
