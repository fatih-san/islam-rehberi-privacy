// Kur'an-ı Kerim Tam Veri İndirme Script'i
// API: alquran.cloud (ücretsiz, açık kaynak)
// Arapça: quran-uthmani (Osmani hattı)
// Türkçe: tr.diyanet (Diyanet İşleri Başkanlığı meali)

const https = require('https');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'data', 'quran', 'generated');

// API'den veri çek
function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.code === 200 && json.status === 'OK') {
            resolve(json.data);
          } else {
            reject(new Error(`API error: ${json.status} - ${JSON.stringify(json)}`));
          }
        } catch (e) {
          reject(new Error(`JSON parse error: ${e.message}`));
        }
      });
      res.on('error', reject);
    }).on('error', reject);
  });
}

// Bekleme fonksiyonu (API'yi yormamak için)
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// String'i TypeScript-safe hale getir
function escapeTS(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

// Sure meta bilgileri (mevcut quranMeta.ts'den)
const surahMetaMap = {
  1: { nameTurkish: 'Fâtiha', revelationType: 'Mekki' },
  2: { nameTurkish: 'Bakara', revelationType: 'Medeni' },
  3: { nameTurkish: 'Âl-i İmrân', revelationType: 'Medeni' },
  4: { nameTurkish: 'Nisâ', revelationType: 'Medeni' },
  5: { nameTurkish: 'Mâide', revelationType: 'Medeni' },
  6: { nameTurkish: "En'âm", revelationType: 'Mekki' },
  7: { nameTurkish: "A'râf", revelationType: 'Mekki' },
  8: { nameTurkish: 'Enfâl', revelationType: 'Medeni' },
  9: { nameTurkish: 'Tevbe', revelationType: 'Medeni' },
  10: { nameTurkish: 'Yûnus', revelationType: 'Mekki' },
  11: { nameTurkish: 'Hûd', revelationType: 'Mekki' },
  12: { nameTurkish: 'Yûsuf', revelationType: 'Mekki' },
  13: { nameTurkish: "Ra'd", revelationType: 'Medeni' },
  14: { nameTurkish: 'İbrâhîm', revelationType: 'Mekki' },
  15: { nameTurkish: 'Hicr', revelationType: 'Mekki' },
  16: { nameTurkish: 'Nahl', revelationType: 'Mekki' },
  17: { nameTurkish: 'İsrâ', revelationType: 'Mekki' },
  18: { nameTurkish: 'Kehf', revelationType: 'Mekki' },
  19: { nameTurkish: 'Meryem', revelationType: 'Mekki' },
  20: { nameTurkish: 'Tâ-Hâ', revelationType: 'Mekki' },
  21: { nameTurkish: 'Enbiyâ', revelationType: 'Mekki' },
  22: { nameTurkish: 'Hac', revelationType: 'Medeni' },
  23: { nameTurkish: "Mü'minûn", revelationType: 'Mekki' },
  24: { nameTurkish: 'Nûr', revelationType: 'Medeni' },
  25: { nameTurkish: 'Furkân', revelationType: 'Mekki' },
  26: { nameTurkish: 'Şuarâ', revelationType: 'Mekki' },
  27: { nameTurkish: 'Neml', revelationType: 'Mekki' },
  28: { nameTurkish: 'Kasas', revelationType: 'Mekki' },
  29: { nameTurkish: 'Ankebût', revelationType: 'Mekki' },
  30: { nameTurkish: 'Rûm', revelationType: 'Mekki' },
  31: { nameTurkish: 'Lokmân', revelationType: 'Mekki' },
  32: { nameTurkish: 'Secde', revelationType: 'Mekki' },
  33: { nameTurkish: 'Ahzâb', revelationType: 'Medeni' },
  34: { nameTurkish: "Sebe'", revelationType: 'Mekki' },
  35: { nameTurkish: 'Fâtır', revelationType: 'Mekki' },
  36: { nameTurkish: 'Yâsîn', revelationType: 'Mekki' },
  37: { nameTurkish: 'Sâffât', revelationType: 'Mekki' },
  38: { nameTurkish: 'Sâd', revelationType: 'Mekki' },
  39: { nameTurkish: 'Zümer', revelationType: 'Mekki' },
  40: { nameTurkish: "Mü'min (Gâfir)", revelationType: 'Mekki' },
  41: { nameTurkish: 'Fussilet', revelationType: 'Mekki' },
  42: { nameTurkish: 'Şûrâ', revelationType: 'Mekki' },
  43: { nameTurkish: 'Zuhruf', revelationType: 'Mekki' },
  44: { nameTurkish: 'Duhân', revelationType: 'Mekki' },
  45: { nameTurkish: 'Câsiye', revelationType: 'Mekki' },
  46: { nameTurkish: 'Ahkâf', revelationType: 'Mekki' },
  47: { nameTurkish: 'Muhammed', revelationType: 'Medeni' },
  48: { nameTurkish: 'Fetih', revelationType: 'Medeni' },
  49: { nameTurkish: 'Hucurât', revelationType: 'Medeni' },
  50: { nameTurkish: 'Kâf', revelationType: 'Mekki' },
  51: { nameTurkish: 'Zâriyât', revelationType: 'Mekki' },
  52: { nameTurkish: 'Tûr', revelationType: 'Mekki' },
  53: { nameTurkish: 'Necm', revelationType: 'Mekki' },
  54: { nameTurkish: 'Kamer', revelationType: 'Mekki' },
  55: { nameTurkish: 'Rahmân', revelationType: 'Medeni' },
  56: { nameTurkish: 'Vâkıa', revelationType: 'Mekki' },
  57: { nameTurkish: 'Hadîd', revelationType: 'Medeni' },
  58: { nameTurkish: 'Mücâdele', revelationType: 'Medeni' },
  59: { nameTurkish: 'Haşr', revelationType: 'Medeni' },
  60: { nameTurkish: 'Mümtehine', revelationType: 'Medeni' },
  61: { nameTurkish: 'Saff', revelationType: 'Medeni' },
  62: { nameTurkish: "Cum'a", revelationType: 'Medeni' },
  63: { nameTurkish: 'Münâfikûn', revelationType: 'Medeni' },
  64: { nameTurkish: 'Tegâbün', revelationType: 'Medeni' },
  65: { nameTurkish: 'Talâk', revelationType: 'Medeni' },
  66: { nameTurkish: 'Tahrîm', revelationType: 'Medeni' },
  67: { nameTurkish: 'Mülk', revelationType: 'Mekki' },
  68: { nameTurkish: 'Kalem', revelationType: 'Mekki' },
  69: { nameTurkish: 'Hâkka', revelationType: 'Mekki' },
  70: { nameTurkish: 'Meâric', revelationType: 'Mekki' },
  71: { nameTurkish: 'Nûh', revelationType: 'Mekki' },
  72: { nameTurkish: 'Cin', revelationType: 'Mekki' },
  73: { nameTurkish: 'Müzzemmil', revelationType: 'Mekki' },
  74: { nameTurkish: 'Müddessir', revelationType: 'Mekki' },
  75: { nameTurkish: 'Kıyâme', revelationType: 'Mekki' },
  76: { nameTurkish: 'İnsân', revelationType: 'Medeni' },
  77: { nameTurkish: 'Mürselât', revelationType: 'Mekki' },
  78: { nameTurkish: "Nebe'", revelationType: 'Mekki' },
  79: { nameTurkish: 'Nâziât', revelationType: 'Mekki' },
  80: { nameTurkish: 'Abese', revelationType: 'Mekki' },
  81: { nameTurkish: 'Tekvîr', revelationType: 'Mekki' },
  82: { nameTurkish: 'İnfitâr', revelationType: 'Mekki' },
  83: { nameTurkish: 'Mutaffifîn', revelationType: 'Mekki' },
  84: { nameTurkish: 'İnşikâk', revelationType: 'Mekki' },
  85: { nameTurkish: 'Bürûc', revelationType: 'Mekki' },
  86: { nameTurkish: 'Târık', revelationType: 'Mekki' },
  87: { nameTurkish: "A'lâ", revelationType: 'Mekki' },
  88: { nameTurkish: 'Gâşiye', revelationType: 'Mekki' },
  89: { nameTurkish: 'Fecr', revelationType: 'Mekki' },
  90: { nameTurkish: 'Beled', revelationType: 'Mekki' },
  91: { nameTurkish: 'Şems', revelationType: 'Mekki' },
  92: { nameTurkish: 'Leyl', revelationType: 'Mekki' },
  93: { nameTurkish: 'Duhâ', revelationType: 'Mekki' },
  94: { nameTurkish: 'İnşirâh', revelationType: 'Mekki' },
  95: { nameTurkish: 'Tîn', revelationType: 'Mekki' },
  96: { nameTurkish: 'Alak', revelationType: 'Mekki' },
  97: { nameTurkish: 'Kadr', revelationType: 'Mekki' },
  98: { nameTurkish: 'Beyyine', revelationType: 'Medeni' },
  99: { nameTurkish: 'Zilzâl', revelationType: 'Medeni' },
  100: { nameTurkish: 'Âdiyât', revelationType: 'Mekki' },
  101: { nameTurkish: 'Kâria', revelationType: 'Mekki' },
  102: { nameTurkish: 'Tekâsür', revelationType: 'Mekki' },
  103: { nameTurkish: 'Asr', revelationType: 'Mekki' },
  104: { nameTurkish: 'Hümeze', revelationType: 'Mekki' },
  105: { nameTurkish: 'Fîl', revelationType: 'Mekki' },
  106: { nameTurkish: 'Kureyş', revelationType: 'Mekki' },
  107: { nameTurkish: 'Mâûn', revelationType: 'Mekki' },
  108: { nameTurkish: 'Kevser', revelationType: 'Mekki' },
  109: { nameTurkish: 'Kâfirûn', revelationType: 'Mekki' },
  110: { nameTurkish: 'Nasr', revelationType: 'Medeni' },
  111: { nameTurkish: 'Tebbet (Mesed)', revelationType: 'Mekki' },
  112: { nameTurkish: 'İhlâs', revelationType: 'Mekki' },
  113: { nameTurkish: 'Felak', revelationType: 'Mekki' },
  114: { nameTurkish: 'Nâs', revelationType: 'Mekki' },
};

async function downloadSurah(surahNumber) {
  // Arapça metin (Osmani hattı)
  const arabicData = await fetchJSON(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
  // Türkçe meal (Diyanet)
  const turkishData = await fetchJSON(`https://api.alquran.cloud/v1/surah/${surahNumber}/tr.diyanet`);

  const surahInfo = arabicData;
  const verses = [];

  for (let i = 0; i < surahInfo.ayahs.length; i++) {
    verses.push({
      number: surahInfo.ayahs[i].numberInSurah,
      arabic: surahInfo.ayahs[i].text,
      turkish: turkishData.ayahs[i].text,
    });
  }

  return {
    number: surahInfo.number,
    nameArabic: surahInfo.name,
    nameTurkish: surahMetaMap[surahNumber]?.nameTurkish || surahInfo.englishName,
    nameEnglish: surahInfo.englishName,
    revelationType: surahMetaMap[surahNumber]?.revelationType || (surahInfo.revelationType === 'Meccan' ? 'Mekki' : 'Medeni'),
    verseCount: surahInfo.numberOfAyahs,
    verses,
  };
}

function generateTSFile(surah) {
  const padNum = String(surah.number).padStart(3, '0');
  const varName = `surah${padNum}`;

  let content = `// ${surah.nameTurkish} Suresi — ${surah.verseCount} Ayet — ${surah.revelationType === 'Mekki' ? 'Mekkî' : 'Medenî'}\n`;
  content += `// Diyanet İşleri Başkanlığı Meali\n\n`;
  content += `import { QuranSurah, registerSurah } from '../quranMeta';\n\n`;
  content += `export const ${varName}: QuranSurah = {\n`;
  content += `  number: ${surah.number},\n`;
  content += `  nameArabic: '${escapeTS(surah.nameArabic)}',\n`;
  content += `  nameTurkish: '${escapeTS(surah.nameTurkish)}',\n`;
  content += `  nameEnglish: '${escapeTS(surah.nameEnglish)}',\n`;
  content += `  revelationType: '${surah.revelationType}',\n`;
  content += `  verseCount: ${surah.verseCount},\n`;
  content += `  juz: [],\n`;
  content += `  description: '',\n`;
  content += `  verses: [\n`;

  for (const verse of surah.verses) {
    content += `    { number: ${verse.number}, arabic: '${escapeTS(verse.arabic)}', turkish: '${escapeTS(verse.turkish)}' },\n`;
  }

  content += `  ]\n`;
  content += `};\n\n`;
  content += `registerSurah(${varName});\n`;

  return content;
}

async function main() {
  // Çıktı klasörünü oluştur
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let totalVerses = 0;
  let successCount = 0;
  const errors = [];

  console.log('=== Kur\'an-ı Kerim Tam İndirme Başlıyor ===');
  console.log(`Kaynak: alquran.cloud API`);
  console.log(`Arapça: quran-uthmani (Osmani hattı)`);
  console.log(`Türkçe: tr.diyanet (Diyanet İşleri Başkanlığı)`);
  console.log(`Hedef: ${OUTPUT_DIR}`);
  console.log('');

  for (let i = 1; i <= 114; i++) {
    try {
      process.stdout.write(`Sure ${i}/114 indiriliyor... `);
      const surah = await downloadSurah(i);
      const tsContent = generateTSFile(surah);
      const padNum = String(i).padStart(3, '0');
      const fileName = `surah${padNum}.ts`;
      fs.writeFileSync(path.join(OUTPUT_DIR, fileName), tsContent, 'utf8');

      totalVerses += surah.verseCount;
      successCount++;
      console.log(`✓ ${surah.nameTurkish} (${surah.verseCount} ayet)`);

      // API'yi yormamak için her istekten sonra kısa bekleme
      if (i < 114) await sleep(500);
    } catch (err) {
      console.log(`✗ HATA: ${err.message}`);
      errors.push({ surah: i, error: err.message });
      // Hata durumunda biraz daha bekle ve tekrar dene
      await sleep(2000);
      try {
        process.stdout.write(`  Tekrar deneniyor... `);
        const surah = await downloadSurah(i);
        const tsContent = generateTSFile(surah);
        const padNum = String(i).padStart(3, '0');
        const fileName = `surah${padNum}.ts`;
        fs.writeFileSync(path.join(OUTPUT_DIR, fileName), tsContent, 'utf8');

        totalVerses += surah.verseCount;
        successCount++;
        errors.pop(); // Başarılı olunca hatayı kaldır
        console.log(`✓ ${surah.nameTurkish} (${surah.verseCount} ayet) [2. deneme]`);
      } catch (retryErr) {
        console.log(`✗ 2. deneme de başarısız: ${retryErr.message}`);
      }
      await sleep(1000);
    }
  }

  // quranFullIndex.ts oluştur - tüm sureleri import eder
  let indexContent = `// Kur'an-ı Kerim Tam İndeks\n`;
  indexContent += `// 114 Sure - 6236 Ayet - Otomatik oluşturuldu\n\n`;
  for (let i = 1; i <= 114; i++) {
    const padNum = String(i).padStart(3, '0');
    indexContent += `import './surah${padNum}';\n`;
  }
  indexContent += `\nexport const QURAN_FULL_LOADED = true;\n`;
  indexContent += `export const TOTAL_SURAHS = 114;\n`;
  indexContent += `export const TOTAL_VERSES = 6236;\n`;
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), indexContent, 'utf8');

  console.log('\n=== İndirme Tamamlandı ===');
  console.log(`Başarılı: ${successCount}/114 sure`);
  console.log(`Toplam ayet: ${totalVerses}`);
  if (errors.length > 0) {
    console.log(`Hatalar: ${errors.length}`);
    errors.forEach(e => console.log(`  - Sure ${e.surah}: ${e.error}`));
  }
  console.log(`\nDosyalar: ${OUTPUT_DIR}`);
}

main().catch(err => {
  console.error('Kritik hata:', err);
  process.exit(1);
});
