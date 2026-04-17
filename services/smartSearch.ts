// ═══════════════════════════════════════════════════════════════
// AKILLI TÜRKÇE ARAMA MOTORU — BM25 + Türkçe NLP
// Sıfır dış bağımlılık, saf TypeScript
// ═══════════════════════════════════════════════════════════════

import { duaDatabase } from '../data/duaData';
import { encyclopediaDatabase } from '../data/encyclopediaData';
import { fiqhDatabase } from '../data/fiqhData';
import { fiqhEkDatabase } from '../data/fiqhEkData';
import { getAllHadithBooksAsync, getHadithBook } from '../data/hadith/hadithMeta';
import { islamDusunceDatabase } from '../data/islamDusunceData';
import { islamicKnowledgeBase } from '../data/islamicKnowledge';
import { kelamDatabase } from '../data/kelamData';
import '../data/quran/quranIndex';
import { getSurah, surahMeta } from '../data/quran/quranMeta';
import { sahabeDatabase } from '../data/sahabeData';
import { siyerDatabase } from '../data/siyerData';
import { siyerEkDatabase } from '../data/siyerEkData';
import { tasavvufDatabase } from '../data/tasavvufData';
import { tefsirDatabase } from '../data/tefsirData';
import { qaEntries } from './qaCache';

// ═══ TÜRKÇE DOĞAL DİL İŞLEME ═══

const STOP_WORDS = new Set([
  'bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında', 'bilgi',
  'ver', 'söyle', 'anlat', 'bana', 'bize', 'ne', 'var', 'mı', 'mi', 'mu', 'mü',
  'bu', 'şu', 'da', 'de', 'ki', 'ise', 've', 'veya', 'ama', 'fakat', 'çünkü',
  'olan', 'olarak', 'daha', 'çok', 'her', 'bazı', 'kadar', 'sonra', 'önce',
  'ya', 'hem', 'sadece', 'ben', 'sen', 'biz', 'siz', 'onlar', 'acaba',
  'ancak', 'ayrıca', 'benim', 'bile', 'birçok', 'böyle', 'diğer', 'dolayı',
  'eğer', 'hala', 'hep', 'hepsi', 'herkes', 'hiç', 'hiçbir', 'iken', 'kendi',
  'oldu', 'olur', 'orada', 'pek', 'şey', 'tüm', 'yani', 'yoksa', 'zaten',
  'üzere', 'başka', 'belki', 'beri', 'burada', 'değil', 'diye', 'hangi',
]);

// Türkçe ek sıyırıcı — en uzun ekten kısa eke doğru
const SUFFIXES = [
  'larından', 'lerinden', 'ımızdan', 'imizden', 'umuzdan', 'ümüzden',
  'maktadır', 'mektedir', 'ınızdan', 'inizden',
  'ımıza', 'imize', 'umuza', 'ümüze', 'lıklar', 'likler',
  'ların', 'lerin', 'ımızı', 'imizi', 'acak', 'ecek',
  'ıyor', 'iyor', 'uyor', 'üyor', 'arak', 'erek',
  'ları', 'leri', 'ımız', 'imiz', 'umuz', 'ümüz',
  'ınız', 'iniz', 'unuz', 'ünüz',
  'lar', 'ler', 'nın', 'nin', 'nun', 'nün',
  'dan', 'den', 'tan', 'ten', 'dır', 'dir', 'dur', 'dür',
  'tır', 'tir', 'tur', 'tür', 'mak', 'mek',
  'mış', 'miş', 'muş', 'müş', 'ını', 'ini', 'unu', 'ünü',
  'sın', 'sin', 'sun', 'sün',
  'lık', 'lik', 'luk', 'lük', 'sız', 'siz', 'suz', 'süz',
  'ın', 'in', 'un', 'ün', 'ya', 'ye',
  'da', 'de', 'ta', 'te', 'sı', 'si', 'su', 'sü',
  'ım', 'im', 'um', 'üm', 'lı', 'li', 'lu', 'lü',
  'cı', 'ci', 'cu', 'cü', 'ız', 'iz',
  'ı', 'i', 'u', 'ü',
];

export function turkishStem(word: string): string {
  if (word.length <= 3) return word;
  for (const suffix of SUFFIXES) {
    if (word.length > suffix.length + 2 && word.endsWith(suffix)) {
      return word.slice(0, -suffix.length);
    }
  }
  return word;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-zA-ZğüşıöçĞÜŞİÖÇâîû0-9]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 1 && !STOP_WORDS.has(w))
    .map(turkishStem);
}

// ═══ BM25 İNDEKS SINIFI ═══

interface DocEntry<T> {
  tokens: string[];
  tf: Map<string, number>;
  len: number;
  meta: T;
}

class BM25Index<T> {
  private docs = new Map<string, DocEntry<T>>();
  private idf = new Map<string, number>();
  private avgLen = 0;
  private dirty = true;
  private k1 = 1.5;
  private b = 0.75;

  add(id: string, text: string, meta: T): void {
    const tokens = tokenize(text);
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
    this.docs.set(id, { tokens, tf, len: tokens.length, meta });
    this.dirty = true;
  }

  private build(): void {
    const n = this.docs.size;
    if (n === 0) { this.dirty = false; return; }

    let totalLen = 0;
    const docFreq = new Map<string, number>();

    for (const doc of this.docs.values()) {
      totalLen += doc.len;
      const seen = new Set<string>();
      for (const t of doc.tokens) {
        if (!seen.has(t)) {
          docFreq.set(t, (docFreq.get(t) || 0) + 1);
          seen.add(t);
        }
      }
    }

    this.avgLen = totalLen / n;
    this.idf.clear();
    for (const [term, df] of docFreq) {
      this.idf.set(term, Math.log((n - df + 0.5) / (df + 0.5) + 1));
    }
    this.dirty = false;
  }

  search(query: string, limit = 10): Array<{ id: string; score: number; meta: T }> {
    if (this.dirty) this.build();
    if (this.docs.size === 0) return [];

    const qTokens = tokenize(query);
    if (qTokens.length === 0) return [];

    const results: Array<{ id: string; score: number; meta: T }> = [];

    for (const [id, doc] of this.docs) {
      let score = 0;
      for (const qt of qTokens) {
        const tf = doc.tf.get(qt) || 0;
        if (tf === 0) continue;
        const idfVal = this.idf.get(qt) || 0;
        score += idfVal * ((tf * (this.k1 + 1)) / (tf + this.k1 * (1 - this.b + this.b * doc.len / this.avgLen)));
      }
      if (score > 0) results.push({ id, score, meta: doc.meta });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit);
  }

  get size(): number { return this.docs.size; }
}

// ═══ ARAMA SONUCU YAPISI ═══

export interface SearchResult {
  id: string;
  score: number;
  type: 'hadith' | 'quran' | 'encyclopedia' | 'knowledge' | 'qaCache' | 'fiqh' | 'dua' | 'siyer' | 'sahabe' | 'tefsir' | 'kelam' | 'tasavvuf' | 'islamDusunce' | 'siyerEk' | 'fiqhEk';
  title: string;
  content: string;
  source: string;
  extra?: Record<string, string>;
}

// ═══ AKILLI ARAMA MOTORU ═══

interface HadithMeta { bookName: string; bookId: string; section: string; arabic: string; grade?: string }
interface QuranMeta { surahNum: number; surahName: string; verseNum: number; arabic: string }
interface EncMeta { title: string; category: string }
interface KnowledgeMeta { category: string; source?: string; question: string }
interface QAMeta { category: string; answer: string }
interface FiqhMeta { title: string; category: string; subcategory: string; ruling?: string; mezhep?: string }
interface DuaMeta { title: string; category: string; transliteration: string; source?: string }
interface SiyerMeta { title: string; year: string; category: string }
interface SahabeMeta { name: string; title: string; category: string }
interface TefsirMeta { title: string; source: string; category: string }
interface KelamMeta { title: string; source: string; category: string }
interface TasavvufMeta { title: string; source: string; category: string }
interface IslamDusunceMeta { title: string; source: string; category: string }
interface SiyerEkMeta { title: string; source: string; category: string }
interface FiqhEkMeta { title: string; source: string; category: string }

class SmartSearchEngine {
  private hadithIdx = new BM25Index<HadithMeta>();
  private quranIdx = new BM25Index<QuranMeta>();
  private encIdx = new BM25Index<EncMeta>();
  private knowledgeIdx = new BM25Index<KnowledgeMeta>();
  private qaCacheIdx = new BM25Index<QAMeta>();
  private fiqhIdx = new BM25Index<FiqhMeta>();
  private duaIdx = new BM25Index<DuaMeta>();
  private siyerIdx = new BM25Index<SiyerMeta>();
  private sahabeIdx = new BM25Index<SahabeMeta>();
  private tefsirIdx = new BM25Index<TefsirMeta>();
  private kelamIdx = new BM25Index<KelamMeta>();
  private tasavvufIdx = new BM25Index<TasavvufMeta>();
  private islamDusunceIdx = new BM25Index<IslamDusunceMeta>();
  private siyerEkIdx = new BM25Index<SiyerEkMeta>();
  private fiqhEkIdx = new BM25Index<FiqhEkMeta>();

  private _initialized = false;
  private _hadithBuilt = false;
  private _hadithBuilding: Promise<void> | null = null;
  private _quranBuilt = false;

  initialize(): void {
    if (this._initialized) return;

    // Küçük indeksler — anında yüklenir
    this.buildEncyclopediaIndex();
    this.buildKnowledgeIndex();
    this.buildQACacheIndex();
    this.buildFiqhIndex();
    this.buildDuaIndex();
    this.buildSiyerIndex();
    this.buildSahabeIndex();
    this.buildTefsirIndex();
    this.buildKelamIndex();
    this.buildTasavvufIndex();
    this.buildIslamDusunceIndex();
    this.buildSiyerEkIndex();
    this.buildFiqhEkIndex();

    this._initialized = true;

    // Büyük indeksler — tembel yükleme (ilk aramada)
  }

  private async ensureHadith(): Promise<void> {
    if (this._hadithBuilt) return;
    if (this._hadithBuilding) return this._hadithBuilding;
    this._hadithBuilding = this.buildHadithIndex();
    await this._hadithBuilding;
    this._hadithBuilt = true;
  }

  private ensureQuran(): void {
    if (this._quranBuilt) return;
    this.buildQuranIndex();
    this._quranBuilt = true;
  }

  private async buildHadithIndex(): Promise<void> {
    try {
      const books = await getAllHadithBooksAsync();
      for (const book of books) {
        const sections = book.sections || {};
        for (const h of book.hadiths) {
          const sectionName = sections[String(h.b)] || `Bölüm ${h.b}`;
          this.hadithIdx.add(
            `${book.id}_${h.n}`,
            `${h.tr} ${sectionName}`,
            { bookName: book.name, bookId: book.id, section: sectionName, arabic: h.ar, grade: h.g }
          );
        }
      }
    } catch (e) {
      console.warn('Hadis indeksi oluşturulamadı:', e);
    }
  }

  private buildQuranIndex(): void {
    try {
      for (const meta of surahMeta) {
        const surah = getSurah(meta.number);
        if (!surah) continue;
        for (const v of surah.verses) {
          this.quranIdx.add(
            `${meta.number}_${v.number}`,
            `${v.turkish} ${meta.nameTurkish} ${meta.description || ''}`,
            { surahNum: meta.number, surahName: meta.nameTurkish, verseNum: v.number, arabic: v.arabic }
          );
        }
      }
    } catch (e) {
      console.warn('Kuran indeksi oluşturulamadı:', e);
    }
  }

  private buildEncyclopediaIndex(): void {
    for (const entry of encyclopediaDatabase) {
      this.encIdx.add(
        `enc_${entry.id}`,
        `${entry.title} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, category: entry.category }
      );
    }
  }

  private buildKnowledgeIndex(): void {
    for (const entry of islamicKnowledgeBase) {
      this.knowledgeIdx.add(
        `know_${entry.id}`,
        `${entry.question} ${entry.answer} ${entry.keywords.join(' ')}`,
        { category: entry.category, source: entry.source, question: entry.question }
      );
    }
  }

  private buildQACacheIndex(): void {
    for (const entry of qaEntries) {
      this.qaCacheIdx.add(
        `qa_${entry.id}`,
        `${entry.question} ${entry.keywords.join(' ')}`,
        { category: entry.category, answer: entry.answer }
      );
    }
  }

  private buildFiqhIndex(): void {
    for (const entry of fiqhDatabase) {
      this.fiqhIdx.add(
        `fiqh_${entry.id}`,
        `${entry.title} ${entry.category} ${entry.subcategory} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, category: entry.category, subcategory: entry.subcategory, ruling: entry.ruling, mezhep: entry.mezhep }
      );
    }
  }

  private buildDuaIndex(): void {
    for (const entry of duaDatabase) {
      this.duaIdx.add(
        `dua_${entry.id}`,
        `${entry.title} ${entry.category} ${entry.transliteration} ${entry.meaning} ${entry.keywords.join(' ')}`,
        { title: entry.title, category: entry.category, transliteration: entry.transliteration, source: entry.source }
      );
    }
  }

  private buildSiyerIndex(): void {
    for (const entry of siyerDatabase) {
      this.siyerIdx.add(
        `siyer_${entry.id}`,
        `${entry.title} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, year: entry.year, category: entry.category }
      );
    }
  }

  private buildSahabeIndex(): void {
    for (const entry of sahabeDatabase) {
      this.sahabeIdx.add(
        `sahabe_${entry.id}`,
        `${entry.name} ${entry.title} ${entry.category} ${entry.biography} ${entry.keywords.join(' ')}`,
        { name: entry.name, title: entry.title, category: entry.category }
      );
    }
  }

  private buildTefsirIndex(): void {
    for (const entry of tefsirDatabase) {
      this.tefsirIdx.add(
        `tefsir_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  private buildKelamIndex(): void {
    for (const entry of kelamDatabase) {
      this.kelamIdx.add(
        `kelam_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  private buildTasavvufIndex(): void {
    for (const entry of tasavvufDatabase) {
      this.tasavvufIdx.add(
        `tasavvuf_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  private buildIslamDusunceIndex(): void {
    for (const entry of islamDusunceDatabase) {
      this.islamDusunceIdx.add(
        `dusunce_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  private buildSiyerEkIndex(): void {
    for (const entry of siyerEkDatabase) {
      this.siyerEkIdx.add(
        `siyerek_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  private buildFiqhEkIndex(): void {
    for (const entry of fiqhEkDatabase) {
      this.fiqhEkIdx.add(
        `fiqhek_${entry.id}`,
        `${entry.title} ${entry.source} ${entry.category} ${entry.content} ${entry.keywords.join(' ')}`,
        { title: entry.title, source: entry.source, category: entry.category }
      );
    }
  }

  // ═══ ANA ARAMA FONKSİYONLARI ═══

  searchQACache(query: string, limit = 3): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.qaCacheIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'qaCache' as const,
      title: 'Hazır Cevap',
      content: r.meta.answer,
      source: 'İslam Rehberi Bilgi Tabanı',
    }));
  }

  searchKnowledge(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.knowledgeIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'knowledge' as const,
      title: r.meta.question,
      content: this.getKnowledgeAnswer(r.id),
      source: r.meta.source || 'İslami Bilgi Tabanı',
    }));
  }

  searchEncyclopedia(query: string, limit = 3): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.encIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'encyclopedia' as const,
      title: r.meta.title,
      content: this.getEncContent(r.id),
      source: `İslam Ansiklopedisi — ${r.meta.title}`,
    }));
  }

  async searchHadith(query: string, limit = 5): Promise<SearchResult[]> {
    if (!this._initialized) this.initialize();
    await this.ensureHadith();
    return this.hadithIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'hadith' as const,
      title: `${r.meta.bookName} — ${r.meta.section}`,
      content: this.getHadithText(r.id),
      source: r.meta.bookName,
      extra: { arabic: r.meta.arabic, grade: r.meta.grade || '', section: r.meta.section },
    }));
  }

  searchQuran(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    this.ensureQuran();
    return this.quranIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'quran' as const,
      title: `${r.meta.surahName} Suresi ${r.meta.surahNum}:${r.meta.verseNum}`,
      content: this.getVerseText(r.id),
      source: `Kuran-ı Kerim, ${r.meta.surahName} ${r.meta.surahNum}:${r.meta.verseNum}`,
      extra: { arabic: r.meta.arabic, surah: String(r.meta.surahNum), verse: String(r.meta.verseNum) },
    }));
  }

  searchFiqh(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.fiqhIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'fiqh' as const,
      title: r.meta.title,
      content: this.getFiqhContent(r.id),
      source: `Fıkıh — ${r.meta.category}`,
      extra: { category: r.meta.category, subcategory: r.meta.subcategory, ruling: r.meta.ruling || '', mezhep: r.meta.mezhep || '' },
    }));
  }

  searchDua(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.duaIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'dua' as const,
      title: r.meta.title,
      content: this.getDuaContent(r.id),
      source: r.meta.source || 'Dua ve Zikir Kitabı',
      extra: { category: r.meta.category, transliteration: r.meta.transliteration },
    }));
  }

  searchSiyer(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.siyerIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'siyer' as const,
      title: r.meta.title,
      content: this.getSiyerContent(r.id),
      source: `Siyer — ${r.meta.year}`,
      extra: { year: r.meta.year, category: r.meta.category },
    }));
  }

  searchSahabe(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.sahabeIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'sahabe' as const,
      title: r.meta.name,
      content: this.getSahabeContent(r.id),
      source: `Sahabe — ${r.meta.title}`,
      extra: { sahabeTitle: r.meta.title, category: r.meta.category },
    }));
  }

  searchTefsir(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.tefsirIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'tefsir' as const,
      title: r.meta.title,
      content: this.getTefsirContent(r.id),
      source: r.meta.source,
    }));
  }

  searchKelam(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.kelamIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'kelam' as const,
      title: r.meta.title,
      content: this.getKelamContent(r.id),
      source: r.meta.source,
    }));
  }

  searchTasavvuf(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.tasavvufIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'tasavvuf' as const,
      title: r.meta.title,
      content: this.getTasavvufContent(r.id),
      source: r.meta.source,
    }));
  }

  searchIslamDusunce(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.islamDusunceIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'islamDusunce' as const,
      title: r.meta.title,
      content: this.getIslamDusunceContent(r.id),
      source: r.meta.source,
    }));
  }

  searchSiyerEk(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.siyerEkIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'siyerEk' as const,
      title: r.meta.title,
      content: this.getSiyerEkContent(r.id),
      source: r.meta.source,
    }));
  }

  searchFiqhEk(query: string, limit = 5): SearchResult[] {
    if (!this._initialized) this.initialize();
    return this.fiqhEkIdx.search(query, limit).map(r => ({
      id: r.id,
      score: r.score,
      type: 'fiqhEk' as const,
      title: r.meta.title,
      content: this.getFiqhEkContent(r.id),
      source: r.meta.source,
    }));
  }

  async searchAll(query: string, limit = 10): Promise<SearchResult[]> {
    if (!this._initialized) this.initialize();
    await this.ensureHadith();
    this.ensureQuran();

    const hadithResults = await this.searchHadith(query, 3);

    const all: SearchResult[] = [
      ...this.searchQACache(query, 2),
      ...this.searchKnowledge(query, 3),
      ...this.searchEncyclopedia(query, 2),
      ...this.searchFiqh(query, 3),
      ...this.searchDua(query, 3),
      ...this.searchSiyer(query, 2),
      ...this.searchSahabe(query, 2),
      ...this.searchTefsir(query, 3),
      ...this.searchKelam(query, 2),
      ...this.searchTasavvuf(query, 2),
      ...this.searchIslamDusunce(query, 2),
      ...this.searchSiyerEk(query, 2),
      ...this.searchFiqhEk(query, 2),
      ...hadithResults,
      ...this.searchQuran(query, 3),
    ];

    // Tip öncelik ağırlığı
    const typeBoost: Record<string, number> = { qaCache: 1.5, knowledge: 1.3, fiqh: 1.3, fiqhEk: 1.30, tefsir: 1.28, kelam: 1.25, dua: 1.25, tasavvuf: 1.22, islamDusunce: 1.20, encyclopedia: 1.2, siyerEk: 1.18, siyer: 1.15, sahabe: 1.15, hadith: 1.0, quran: 1.1 };
    for (const r of all) r.score *= (typeBoost[r.type] || 1);

    all.sort((a, b) => b.score - a.score);
    return all.slice(0, limit);
  }

  // ═══ VERİ ERİŞİM YARDIMCILARI ═══

  private getKnowledgeAnswer(id: string): string {
    const numId = id.replace('know_', '');
    const entry = islamicKnowledgeBase.find(e => e.id === numId);
    return entry?.answer || '';
  }

  private getEncContent(id: string): string {
    const numId = parseInt(id.replace('enc_', ''), 10);
    const entry = encyclopediaDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getHadithText(id: string): string {
    const [bookId, nStr] = id.split('_');
    const book = getHadithBook(bookId);
    if (!book) return '';
    const hadith = book.hadiths.find(h => h.n === parseInt(nStr, 10));
    return hadith?.tr || '';
  }

  private getVerseText(id: string): string {
    const [surahStr, verseStr] = id.split('_');
    const surah = getSurah(parseInt(surahStr, 10));
    if (!surah) return '';
    const verse = surah.verses.find(v => v.number === parseInt(verseStr, 10));
    return verse?.turkish || '';
  }

  private getFiqhContent(id: string): string {
    const numId = parseInt(id.replace('fiqh_', ''), 10);
    const entry = fiqhDatabase.find(e => e.id === numId);
    if (!entry) return '';
    let text = entry.content;
    if (entry.ruling) text += `\n📋 Hüküm: ${entry.ruling}`;
    if (entry.mezhep) text += `\n🕌 Mezhep: ${entry.mezhep}`;
    if (entry.evidence) text += `\n📖 Delil: ${entry.evidence}`;
    return text;
  }

  private getDuaContent(id: string): string {
    const numId = parseInt(id.replace('dua_', ''), 10);
    const entry = duaDatabase.find(e => e.id === numId);
    if (!entry) return '';
    let text = '';
    if (entry.arabic) text += `🕌 ${entry.arabic}\n`;
    text += `📖 ${entry.transliteration}\n📝 ${entry.meaning}`;
    if (entry.when) text += `\n⏰ ${entry.when}`;
    if (entry.repetition) text += `\n🔄 ${entry.repetition}`;
    return text;
  }

  private getSiyerContent(id: string): string {
    const numId = parseInt(id.replace('siyer_', ''), 10);
    const entry = siyerDatabase.find(e => e.id === numId);
    if (!entry) return '';
    let text = `📅 ${entry.year} — ${entry.content}`;
    if (entry.location) text += `\n📍 ${entry.location}`;
    if (entry.keyFigures && entry.keyFigures.length > 0) text += `\n👤 ${entry.keyFigures.join(', ')}`;
    return text;
  }

  private getSahabeContent(id: string): string {
    const numId = parseInt(id.replace('sahabe_', ''), 10);
    const entry = sahabeDatabase.find(e => e.id === numId);
    if (!entry) return '';
    let text = `**${entry.name}** — ${entry.title}\n${entry.biography}`;
    if (entry.achievements.length > 0) text += `\n\n🏆 Başlıca Özellikleri:\n${entry.achievements.map(a => `• ${a}`).join('\n')}`;
    return text;
  }

  private getTefsirContent(id: string): string {
    const numId = parseInt(id.replace('tefsir_', ''), 10);
    const entry = tefsirDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getKelamContent(id: string): string {
    const numId = parseInt(id.replace('kelam_', ''), 10);
    const entry = kelamDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getTasavvufContent(id: string): string {
    const numId = parseInt(id.replace('tasavvuf_', ''), 10);
    const entry = tasavvufDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getIslamDusunceContent(id: string): string {
    const numId = parseInt(id.replace('dusunce_', ''), 10);
    const entry = islamDusunceDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getSiyerEkContent(id: string): string {
    const numId = parseInt(id.replace('siyerek_', ''), 10);
    const entry = siyerEkDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }

  private getFiqhEkContent(id: string): string {
    const numId = parseInt(id.replace('fiqhek_', ''), 10);
    const entry = fiqhEkDatabase.find(e => e.id === numId);
    return entry?.content || '';
  }
}

export const smartSearch = new SmartSearchEngine();
