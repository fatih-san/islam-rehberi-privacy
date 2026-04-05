// Hadis TS dosyalarını JSON'a dönüştüren script
// Çalıştır: node scripts/convertHadithToJson.js

const fs = require('fs');
const path = require('path');

const GENERATED_DIR = path.join(__dirname, '..', 'data', 'hadith', 'generated');
const JSON_DIR = path.join(__dirname, '..', 'assets', 'data', 'hadith');

const BOOKS = ['bukhari', 'muslim', 'tirmidhi', 'abudawud', 'nasai', 'ibnmajah', 'malik'];

// JSON çıktı klasörünü oluştur
if (!fs.existsSync(JSON_DIR)) {
  fs.mkdirSync(JSON_DIR, { recursive: true });
}

for (const bookId of BOOKS) {
  const tsFile = path.join(GENERATED_DIR, `${bookId}.ts`);
  if (!fs.existsSync(tsFile)) {
    console.log(`ATLA: ${bookId}.ts bulunamadı`);
    continue;
  }

  console.log(`İşleniyor: ${bookId}...`);
  const content = fs.readFileSync(tsFile, 'utf8');

  // TypeScript nesnesini yakala
  const match = content.match(/const data:\s*HadithBookData\s*=\s*(\{[\s\S]*)\s*;\s*registerHadithBook\(data\)/);
  if (!match) {
    console.log(`  HATA: ${bookId} kalıbı eşleşmedi`);
    continue;
  }

  // TS obje literalini JSON'a dönüştür
  let objStr = match[1].trim();

  // Tek tırnak -> Çift tırnak
  // Anahtarları tırnaklı hale getir (JSON uyumlu)
  // Sondaki virgülleri temizle

  // eval ile parse et (güvenli, çünkü kendi verilerimiz)
  let data;
  try {
    // Node.js'te eval ile TS obje literalini parse et
    data = eval('(' + objStr + ')');
  } catch (e) {
    console.log(`  HATA: ${bookId} parse edilemedi:`, e.message);
    continue;
  }

  // JSON olarak yaz
  const jsonPath = path.join(JSON_DIR, `${bookId}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(data), 'utf8');

  const sizeMB = (fs.statSync(jsonPath).size / 1024 / 1024).toFixed(2);
  console.log(`  ✓ ${bookId}.json — ${sizeMB} MB — ${data.hadiths?.length || 0} hadis`);
}

console.log('\nTamamlandı!');
