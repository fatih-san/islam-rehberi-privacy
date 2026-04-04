// Kur'an-ı Kerim Konu İndeksi
// Konulara göre ayet arama için kapsamlı indeks

// Tüm 114 sure — 6236 ayet (generated klasöründen)
import './generated';

// Konu eşleştirme: kullanıcının arayabileceği Türkçe kelimeler → topic etiketleri
export const topicAliases: Record<string, string[]> = {
  // İnanç / Akide
  'allah': ['allah', 'tevhid', 'esmaül hüsna', 'rab'],
  'tevhid': ['tevhid', 'allah', 'şirk'],
  'iman': ['iman', 'mümin', 'hidayet'],
  'şirk': ['şirk', 'tevhid', 'put'],
  'ahiret': ['ahiret', 'kıyamet', 'cennet', 'cehennem', 'hesap', 'diriliş'],
  'cennet': ['cennet', 'mükâfat', 'mukarrebun'],
  'cehennem': ['cehennem', 'azap', 'ateş'],
  'kıyamet': ['kıyamet', 'diriliş', 'hesap', 'amel defteri'],
  'kader': ['kader', 'ölçü', 'takdir'],
  'melek': ['melek', 'cebrail', 'arş'],
  'gayb': ['gayb', 'ruh'],

  // İbadet
  'namaz': ['namaz', 'rüku', 'secde', 'huşu', 'vakit', 'sabah', 'cuma', 'teheccüd', 'gece namazı'],
  'oruç': ['oruç', 'ramazan'],
  'zekat': ['zekât', 'zekat', 'infak'],
  'hac': ['hac', 'ibadet', 'kabe'],
  'kurban': ['kurban', 'fidye'],
  'dua': ['dua', 'istiğfar', 'icabet', 'zikir', 'tesbih'],
  'zikir': ['zikir', 'tesbih', 'allah'],
  'tövbe': ['tövbe', 'istiğfar', 'mağfiret', 'nasuh'],
  'ibadet': ['ibadet', 'kulluk', 'secde'],

  // Ahlak
  'sabır': ['sabır', 'sabredenler'],
  'şükür': ['şükür', 'hamd', 'nimet'],
  'adalet': ['adalet', 'mizan', 'hak', 'tartı'],
  'merhamet': ['merhamet', 'rahmet', 'ihsan', 'şefkat'],
  'tevazu': ['tevazu', 'kibir', 'alçak gönüllülük'],
  'kibir': ['kibir', 'büyüklenme', 'mütekebbir'],
  'doğruluk': ['doğruluk', 'sadakat', 'sıdk'],
  'güzel ahlak': ['ahlak', 'güzel ahlak', 'edep', 'ihsan'],
  'cömertlik': ['infak', 'cömertlik', 'îsar', 'sadaka'],
  'af': ['af', 'bağışlama', 'mağfiret'],
  'iyilik': ['iyilik', 'ihsan', 'hayır', 'salih amel'],
  'kötülük': ['kötülük', 'günah', 'fesat'],
  'yalan': ['yalan', 'yalanlama'],
  'gıybet': ['gıybet', 'dedikodu', 'zan', 'tecessüs'],
  'israf': ['israf', 'savurganlık', 'denge'],
  'cimrilik': ['cimrilik', 'hırs'],

  // Sosyal
  'aile': ['aile', 'eş', 'evlilik', 'çocuk', 'zürriyet'],
  'anne baba': ['ana baba', 'anne', 'ihsan', 'emzirme'],
  'evlilik': ['evlilik', 'eş', 'nikah', 'sevgi'],
  'kadın': ['kadın', 'iffet', 'tesettür'],
  'çocuk': ['çocuk', 'evlat', 'yetim'],
  'yetim': ['yetim'],
  'kardeşlik': ['kardeşlik', 'barış', 'birlik'],
  'eşitlik': ['eşitlik', 'ırkçılık', 'millet'],
  'barış': ['barış', 'sulh', 'selam'],
  'istişare': ['istişare', 'şûrâ'],

  // İlim / Bilgi
  'ilim': ['ilim', 'bilgi', 'alim', 'akıl', 'okuma'],
  'kuran': ['kuran', 'kitap', 'furkan', 'vahiy', 'tertil'],
  'tefekkür': ['tefekkür', 'akıl', 'basiret', 'düşünme'],
  'hikmet': ['hikmet'],

  // Peygamberler
  'peygamber': ['peygamber', 'resul', 'nebi', 'sünnet', 'adem', 'nuh', 'ibrahim', 'musa', 'isa', 'muhammed'],
  'adem': ['adem', 'yaratılış', 'ilk insan', 'toprak', 'secde', 'cennet', 'şeytan', 'iblis', 'havva'],
  'ilk peygamber': ['adem', 'yaratılış', 'ilk insan', 'toprak', 'secde'],
  'muhammed': ['muhammed', 'ahmed', 'peygamber', 'son peygamber', 'hatem'],
  'ibrahim': ['ibrahim', 'hanif', 'halil'],
  'musa': ['musa', 'firavun', 'asâ', 'tur'],
  'isa': ['isa', 'meryem', 'ruhul kudüs'],
  'nuh': ['nuh', 'tufan', 'gemi'],
  'yusuf': ['yusuf', 'rüya', 'kuyu'],
  'davud': ['davud', 'zebur'],
  'süleyman': ['süleyman', 'cin', 'karınca'],
  'eyyub': ['eyyub', 'sabır'],
  'yunus': ['yunus', 'zünnûn', 'balık'],
  'ismail': ['ismail', 'kurban'],
  'yakub': ['yakub', 'israil'],
  'lut': ['lut'],
  'salih': ['salih', 'semud', 'deve'],
  'hud': ['hud', 'ad kavmi'],
  'idris': ['idris'],
  'zekeriya': ['zekeriya'],
  'yahya': ['yahya'],
  'meryem': ['meryem', 'iffet'],

  // Hayat / Dünya
  'dünya': ['dünya', 'fanilik', 'oyun'],
  'ölüm': ['ölüm', 'fanilik', 'şah damarı'],
  'rızık': ['rızık', 'bereket', 'rezzak'],
  'tevekkül': ['tevekkül', 'tefviz'],
  'imtihan': ['imtihan', 'sınav', 'deneme'],
  'yaratılış': ['yaratılış', 'toprak', 'su', 'embriyoloji', 'insan'],
  'bilim': ['bilim', 'big bang', 'embriyoloji', 'güneş', 'ay', 'yörünge', 'deniz', 'demir'],
  'çevre': ['çevre', 'fesat'],
  'çalışma': ['çalışma', 'emek', 'hak'],
  'sağlık': ['şifa', 'hastalık', 'bal'],

  // Hukuk
  'haram': ['haram', 'zina', 'içki', 'kumar'],
  'helal': ['helal', 'temiz'],
  'cinayet': ['cinayet', 'öldürme'],
  'hırsızlık': ['hırsızlık'],
  'zina': ['zina', 'iffet'],
  'din özgürlüğü': ['din özgürlüğü', 'zorlama yok', 'irade'],
};

// Konuya göre arama fonksiyonu — kullanıcı mesajını analiz eder
export function findTopicsFromText(text: string): string[] {
  const lowerText = text.toLowerCase().replace(/[ıİ]/g, (m) => m === 'ı' ? 'ı' : 'i');
  const foundTopics: Set<string> = new Set();

  // Her kelimeyi ayrı ayrı + tam ifadelerle eşle
  const words = lowerText.split(/\s+/).filter(w => w.length > 2);
  
  for (const [keyword, aliases] of Object.entries(topicAliases)) {
    const keyLower = keyword.toLowerCase();
    // Tam ifade eşleşmesi
    if (lowerText.includes(keyLower)) {
      aliases.forEach(a => foundTopics.add(a));
    }
    // Kelime bazlı eşleşme (her bir kelime ayrı kontrol)
    for (const word of words) {
      if (keyLower === word || (word.length >= 4 && keyLower.includes(word))) {
        aliases.forEach(a => foundTopics.add(a));
      }
    }
  }

  // Doğrudan topic etiketlerini de kontrol et
  const directTopics = [
    'tevhid', 'namaz', 'oruç', 'zekat', 'hac', 'dua', 'sabır', 'şükür',
    'adalet', 'merhamet', 'tövbe', 'ihlas', 'takva', 'tevekkül', 'rızık',
    'cennet', 'cehennem', 'ahiret', 'kıyamet', 'peygamber', 'kuran',
    'ibrahim', 'musa', 'isa', 'nuh', 'yusuf', 'muhammed', 'adem',
    'aile', 'evlilik', 'kadın', 'kardeşlik', 'eşitlik', 'barış',
    'ölüm', 'hayat', 'yaratılış', 'ilim', 'hikmet',
    'davud', 'süleyman', 'eyyub', 'yunus', 'ismail', 'yakub', 'lut',
  ];

  for (const topic of directTopics) {
    if (lowerText.includes(topic)) {
      foundTopics.add(topic);
    }
  }

  return Array.from(foundTopics);
}

// Kapsamlı arama: metin + konu bazlı birleşik arama
export { getAllSurahMeta, getLoadedSurahCount, getSurah, getTotalVerseCount, getVerse, searchByTopic, searchVerses } from './quranMeta';

