#!/usr/bin/env node
/**
 * Kütüb-i Sitte + El-Muvattâ Hadis Veritabanı Oluşturucu
 * 
 * fawazahmed0/hadith-api CDN'den tüm hadis kitaplarını (Arapça + Türkçe)
 * indirip TypeScript veri dosyaları oluşturur.
 * 
 * Kullanım: node scripts/generateHadith.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// ============= AYARLAR =============
const OUTPUT_DIR = path.join(__dirname, '..', 'data', 'hadith', 'generated');
const API_BASE = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';

// Türkçe bölüm adları eşleştirmesi (API'de İngilizce geliyor)
const SECTION_NAMES_TR = {
  bukhari: {
    '1': 'Vahyin Başlangıcı', '2': 'İman', '3': 'İlim', '4': 'Abdest', '5': 'Gusül',
    '6': 'Hayız (Adet)', '7': 'Teyemmüm', '8': 'Namaz', '9': 'Namaz Vakitleri', '10': 'Ezan',
    '11': 'Cuma Namazı', '12': 'Korku Namazı', '13': 'Bayram Namazları', '14': 'Vitir Namazı',
    '15': 'Yağmur Duası (İstiska)', '16': 'Güneş ve Ay Tutulması', '17': 'Tilavet Secdesi',
    '18': 'Namazın Kısaltılması', '19': 'Gece Namazı (Teheccüd)', '20': 'Mescidlerde Namazın Fazileti',
    '21': 'Namazda Yapılan Fiiller', '22': 'Namazda Sehiv (Yanılma)', '23': 'Cenaze', '24': 'Zekat',
    '25': 'Humus (Beşte Bir)', '26': 'Hac', '27': 'Umre', '28': 'Muhsar (İhramdan Çıkma)',
    '29': 'Av Cezası', '30': 'Mescid-i Haram ve Medine Faziletleri',
    '31': 'Oruç', '32': 'Teravih Namazı', '33': 'İtikaf', '34': 'Alışveriş', '35': 'Selem (Peşin Para ile Vadeli Mal)',
    '36': 'Şuf\'a (Ön Alım Hakkı)', '37': 'İcâre (Kira)', '38': 'Havale', '39': 'Kefalet',
    '40': 'Vekâlet', '41': 'Ziraat', '42': 'Su Dağıtımı', '43': 'Borç İsteme',
    '44': 'Husumet ve Davalar', '45': 'Lukata (Buluntu Mal)', '46': 'Mazlumun Hakkı',
    '47': 'Ortaklık', '48': 'Rehin', '49': 'Köle Azad Etme', '50': 'Mükâtebe',
    '51': 'Hibe', '52': 'Şahitlik', '53': 'Sulh (Barış)', '54': 'Şartlar',
    '55': 'Vasiyet', '56': 'Cihad', '57': 'Humus', '58': 'Cizye',
    '59': 'Peygamberlerin Kıssaları', '60': 'Menkıbeler', '61': 'Ashabın Fazileti',
    '62': 'Ensarın Fazileti', '63': 'Megazî (Savaşlar)', '64': 'Megazî', '65': 'Tefsir',
    '66': 'Kur\'an\'ın Fazileti', '67': 'Nikah', '68': 'Talak (Boşanma)',
    '69': 'Nafaka', '70': 'Yiyecekler', '71': 'Akîka', '72': 'Av ve Kesim',
    '73': 'Kurban', '74': 'İçecekler', '75': 'Hastalar', '76': 'Tıp',
    '77': 'Giyim', '78': 'Edep', '79': 'İzin Alma', '80': 'Dualar',
    '81': 'Rikkak (Kalbi Yumuşatan Konular)', '82': 'Kader', '83': 'Yeminler ve Adaklar',
    '84': 'Keffaretler', '85': 'Ferâiz (Miras)', '86': 'Hadler (Cezalar)',
    '87': 'Diyetler', '88': 'Mürted ve Muharip', '89': 'İkrah (Zorlama)',
    '90': 'Hiyel (Hileler)', '91': 'Tabir (Rüya Yorumu)', '92': 'Fitne',
    '93': 'Ahkâm (Hükümler)', '94': 'İstekler', '95': 'Haberlerin Kabulü',
    '96': 'Kitap ve Sünnete Sarılmak', '97': 'Tevhid'
  },
  muslim: {
    '0': 'Mukaddime (Giriş)', '1': 'İman', '2': 'Taharet (Temizlik)', '3': 'Hayız (Adet)',
    '4': 'Namaz', '5': 'Mescidler ve Namaz Kılınacak Yerler', '6': 'Yolcuların Namazı',
    '7': 'Cuma Namazı', '8': 'Bayram Namazları', '9': 'Yağmur Duası (İstiska)',
    '10': 'Güneş ve Ay Tutulması Namazı', '11': 'Cenaze Namazı', '12': 'Zekat',
    '13': 'Oruç', '14': 'İtikaf', '15': 'Hac', '16': 'Nikah (Evlilik)',
    '17': 'Süt Emzirme (Radâ)', '18': 'Talak (Boşanma)', '19': 'Liân (Lanetleşme)',
    '20': 'Köle Azad Etme', '21': 'Alışveriş', '22': 'Müsâkât (Ziraat Ortaklığı)',
    '23': 'Miras Hukuku (Ferâiz)', '24': 'Hibe (Hediye)', '25': 'Vasiyet',
    '26': 'Adak (Nezir)', '27': 'Yemin', '28': 'Yeminler, Kısas ve Diyet',
    '29': 'Hadler (Cezalar)', '30': 'Kazâ (Yargılama)', '31': 'Buluntu Mal (Lukata)',
    '32': 'Cihad ve Savaş', '33': 'Devlet Yönetimi (İmâret)', '34': 'Av, Kesim ve Yenecek Hayvanlar',
    '35': 'Kurban', '36': 'İçecekler', '37': 'Giyim ve Süslenme', '38': 'Edep ve Görgü Kuralları',
    '39': 'Selam', '40': 'Söz Kullanımı (Elfaz)', '41': 'Şiir', '42': 'Rüya',
    '43': 'Faziletler', '44': 'Sahabe Fazileti', '45': 'İyilik, Sıla-i Rahim ve Edep',
    '46': 'Kader', '47': 'İlim', '48': 'Zikir, Dua, Tövbe ve İstiğfar',
    '49': 'Kalbi Yumuşatan Konular (Rikkak)', '50': 'Tövbe', '51': 'Münafıkların Özellikleri',
    '52': 'Kıyamet, Cennet ve Cehennem', '53': 'Cennet ve Nimetleri',
    '54': 'Fitneler ve Kıyamet Alametleri', '55': 'Zühd ve Kalbi Yumuşatan Konular',
    '56': 'Kur\'an Tefsiri'
  },
  tirmidhi: {
    '0': '', '1': 'Taharet (Temizlik)', '2': 'Namaz', '3': 'Vitir Namazı',
    '4': 'Cuma Namazı', '5': 'Bayram Namazları', '6': 'Seferîlik (Yolculuk)',
    '7': 'Zekat', '8': 'Oruç', '9': 'Hac', '10': 'Cenaze', '11': 'Nikah (Evlilik)',
    '12': 'Süt Emzirme (Radâ)', '13': 'Talak (Boşanma) ve Liân',
    '14': 'Alışveriş', '15': 'Hükümler (Ahkâm)', '16': 'Diyet (Kan Bedeli)',
    '17': 'Hadler (Cezalar)', '18': 'Av', '19': 'Kurban', '20': 'Adaklar ve Yeminler',
    '21': 'Askerî Seferler (Siyer)', '22': 'Cihadın Fazileti', '23': 'Cihad',
    '24': 'Giyim', '25': 'Yiyecekler', '26': 'İçecekler',
    '27': 'İyilik ve Sıla-i Rahim', '28': 'Tıp', '29': 'Miras (Ferâiz)',
    '30': 'Vasiyet', '31': 'Vela ve Hibe', '32': 'Kader', '33': 'Fitneler',
    '34': 'Rüya', '35': 'Şahitlik', '36': 'Zühd', '37': 'Kıyamet ve Rikkak',
    '38': 'Cennetin Sıfatları', '39': 'Cehennemin Sıfatları', '40': 'İman',
    '41': 'İlim', '42': 'İzin İsteme', '43': 'Edep', '44': 'Meseller (Örnekler)',
    '45': 'Kur\'an\'ın Fazileti', '46': 'Kıraat (Okuyuş)', '47': 'Tefsir',
    '48': 'Dua', '49': 'Faziletler (Menâkıb)'
  },
  abudawud: {
    '1': 'Taharet (Temizlik)', '2': 'Namaz', '3': 'Namazın Detaylı Hükümleri',
    '4': 'Oruç', '5': 'Cihat', '6': 'Kurban', '7': 'Av', '8': 'Vasiyet',
    '9': 'Miras (Ferâiz)', '10': 'Haraç, İmâret ve Fey', '11': 'Nikah (Evlilik)',
    '12': 'Talak (Boşanma)', '13': 'Oruç', '14': 'Cihad', '15': 'Kurban',
    '16': 'Av', '17': 'Vasiyet', '18': 'Miras (Ferâiz)', '19': 'Haraç ve İmâret',
    '20': 'Cenaze', '21': 'Yeminler ve Adaklar', '22': 'Alışveriş (Büyû)',
    '23': 'İcâre (Kira)', '24': 'Kazâ (Yargılama)', '25': 'İlim',
    '26': 'İçecekler', '27': 'Yiyecekler', '28': 'Tıp', '29': 'Giyim',
    '30': 'Saçların Taranması', '31': 'Yüzük', '32': 'Fitneler ve Savaşlar',
    '33': 'Mehdî', '34': 'Savaşlar (Melâhim)', '35': 'Hadler (Cezalar)',
    '36': 'Diyet', '37': 'Sünnet', '38': 'Edep', '39': 'Uyku',
    '40': 'Hamam', '41': 'Selam', '42': 'Kur\'an Okuma ve Tecvid', '43': 'Zikir ve Dua'
  },
  nasai: {
    '1': 'Taharet (Temizlik)', '2': 'Su', '3': 'Hayız (Adet) ve İstihâze',
    '4': 'Gusül ve Teyemmüm', '5': 'Namaz', '6': 'Namaz Vakitleri', '7': 'Ezan',
    '8': 'Mescidler', '9': 'Kıble', '10': 'Namazın Başlangıcı', '11': 'Namazda Uygulamalar',
    '12': 'Namazda Sehiv (Yanılma)', '13': 'Cuma Namazı', '14': 'Güneş Tutulması Namazı',
    '15': 'Yağmur Duası (İstiska)', '16': 'Korku Namazı', '17': 'Bayram Namazları',
    '18': 'Vitir Namazı', '19': 'Gece ve Gündüz Nafile Namazları',
    '20': 'Cenaze', '21': 'Oruç', '22': 'Zekat', '23': 'Hac Menâsiki',
    '24': 'Cihad', '25': 'At Yarışı ve Okçuluk', '26': 'Nikah (Evlilik)',
    '27': 'Talak (Boşanma)', '28': 'Atlar', '29': 'Hayvan Bağışlama ve Akîka',
    '30': 'Av ve Kesim', '31': 'İman ve Şerâiti', '32': 'Süslenme',
    '33': 'Kadıların Âdâbı', '34': 'Sığınma', '35': 'İçecekler',
    '36': 'Yiyecekler ve İçeceklerin Çeşitli Hükümleri', '37': 'Kapların Hükümleri',
    '38': 'Köle Azad Etme', '39': 'Hediye', '40': 'Rükbâ (Ömürlük Bağış)',
    '41': 'Şuf\'a (Ön Alım Hakkı)', '42': 'Müsâkât (Bahçe Ortaklığı)',
    '43': 'Alışveriş', '44': 'Yeminler ve Adaklar (Kasâme)', '45': 'Kısas',
    '46': 'Hırsızlık Cezası', '47': 'İman ve Yeminler', '48': 'Hadler (Cezalar)',
    '49': 'Cenaze Namazı', '50': 'Faziletler', '51': 'Sünnet Uygulamaları'
  },
  ibnmajah: {
    '0': '', '1': 'Sünnet', '2': 'Taharet (Temizlik)', '3': 'Namaz',
    '4': 'Ezan', '5': 'Mescidler ve Cemaat', '6': 'Namazın Kılınışı ve Sünneti',
    '7': 'Cenaze', '8': 'Oruç', '9': 'Zekat', '10': 'Nikah (Evlilik)',
    '11': 'Talak (Boşanma)', '12': 'Keffaretler', '13': 'Alışveriş',
    '14': 'Ahkâm (Hükümler)', '15': 'Hediye', '16': 'Sadakalar',
    '17': 'Rehin', '18': 'Şuf\'a (Ön Alım Hakkı)', '19': 'Hac',
    '20': 'Kurban', '21': 'Kesim', '22': 'Av', '23': 'Vasiyet',
    '24': 'Miras (Ferâiz)', '25': 'Hadler (Cezalar)', '26': 'Diyet',
    '27': 'Cihad', '28': 'Giyim', '29': 'Yiyecekler',
    '30': 'Tıp', '31': 'İçecekler', '32': 'Edep', '33': 'Dua',
    '34': 'Kur\'an Tefsiri', '35': 'Zühd', '36': 'Rüya', '37': 'Fitneler'
  },
  malik: {
    '0': '', '1': 'Namaz Vakitleri', '2': 'Taharet (Temizlik)', '3': 'Namaz',
    '4': 'Namazda Sehiv (Yanılma)', '5': 'Cuma Namazı', '6': 'Ramazanda Namaz',
    '7': 'Teheccüd (Gece Namazı)', '8': 'Cemaatle Namaz', '9': 'Namazın Kısaltılması',
    '10': 'Bayram Namazları', '11': 'Korku Namazı', '12': 'Güneş Tutulması Namazı',
    '13': 'Yağmur Duası (İstiska)', '14': 'Kıble', '15': 'Kur\'an-ı Kerim',
    '16': 'Cenaze', '17': 'Zekat', '18': 'Oruç', '19': 'Ramazanda İtikaf',
    '20': 'Hac', '21': 'Cihad', '22': 'Adaklar ve Yeminler', '23': 'Kurban',
    '24': 'Hayvan Kesimi', '25': 'Av', '26': 'Akîka', '27': 'Ferâiz (Miras)',
    '28': 'Nikah (Evlilik)', '29': 'Talak (Boşanma)', '30': 'Süt Emzirme (Radâ)',
    '31': 'Alışveriş', '32': 'Kırâd (Sermaye Ortaklığı)', '33': 'Müzâraa (Ziraat Ortaklığı)',
    '34': 'Arazi Kiralaması', '35': 'Şuf\'a (Ön Alım Hakkı)', '36': 'Kazâ (Yargılama)',
    '37': 'Vasiyet', '38': 'Köle Azad Etme ve Velâ', '39': 'Mükâtebe (Kölenin Sözleşmeli Özgürlüğü)',
    '40': 'Müdebber (Ölümle Serbest Bırakılan Köle)', '41': 'Hadler (Cezalar)',
    '42': 'İçecekler', '43': 'Diyet (Kan Bedeli)', '44': 'Kasâme (Yemin)',
    '45': 'Medine', '46': 'Kader', '47': 'Güzel Ahlak', '48': 'Giyim',
    '49': 'Peygamber (s.a.v.)\'in Sıfatları', '50': 'Nazar (Göz Değmesi)',
    '51': 'Saç', '52': 'Rüya', '53': 'Selam', '54': 'Genel Konular',
    '55': 'Biat (Bağlılık Yemini)', '56': 'Söz ve Konuşma', '57': 'Cehennem',
    '58': 'Sadaka', '59': 'İlim', '60': 'Mazlumun Duası', '61': 'Peygamber (s.a.v.)\'in İsimleri'
  }
};

const BOOK_CONFIG = [
  {
    id: 'bukhari',
    editions: { ar: 'ara-bukhari', tr: 'tur-bukhari' },
    meta: {
      name: 'Sahîh-i Buhârî',
      author: 'İmam Muhammed bin İsmail el-Buhârî',
      years: '810-870',
      desc: 'En sahih hadis kitabı olarak kabul edilir. 600.000 hadis arasından seçilmiştir.'
    }
  },
  {
    id: 'muslim',
    editions: { ar: 'ara-muslim', tr: 'tur-muslim' },
    meta: {
      name: 'Sahîh-i Müslim',
      author: 'İmam Müslim bin Haccâc en-Nîsâbûrî',
      years: '815-875',
      desc: 'Sahih-i Buhârî\'den sonra en güvenilir hadis kitabı. Hadisleri konularına göre düzenlemiştir.'
    }
  },
  {
    id: 'tirmidhi',
    editions: { ar: 'ara-tirmidhi', tr: 'tur-tirmidhi' },
    meta: {
      name: 'Sünen-i Tirmizî (el-Câmiu\'s-Sahîh)',
      author: 'İmam Muhammed bin İsa et-Tirmizî',
      years: '824-892',
      desc: 'Hadislerin sıhhat derecelerini titizlikle belirten, fıkhî değerlendirmeler de içeren önemli bir sünen kitabı.'
    }
  },
  {
    id: 'abudawud',
    editions: { ar: 'ara-abudawud', tr: 'tur-abudawud' },
    meta: {
      name: 'Sünen-i Ebû Dâvûd',
      author: 'İmam Ebû Dâvûd Süleyman bin el-Eş\'as es-Sicistânî',
      years: '817-889',
      desc: 'Fıkhî hadislerin en kapsamlı derlemesi. 500.000 hadis arasından 4.800 hadis seçilmiştir.'
    }
  },
  {
    id: 'nasai',
    editions: { ar: 'ara-nasai', tr: 'tur-nasai' },
    meta: {
      name: 'Sünen-i Nesâî (el-Müctebâ)',
      author: 'İmam Ahmed bin Şuayb en-Nesâî',
      years: '829-915',
      desc: 'Hadis tenkidinde en titiz sünen kitaplarından biri. Ricâl tenkidi konusunda çok hassastır.'
    }
  },
  {
    id: 'ibnmajah',
    editions: { ar: 'ara-ibnmajah', tr: 'tur-ibnmajah' },
    meta: {
      name: 'Sünen-i İbn Mâce',
      author: 'İmam Muhammed bin Yezîd İbn Mâce el-Kazvînî',
      years: '824-887',
      desc: 'Kütüb-i Sitte\'nin altıncı kitabı. Diğer beş kitapta bulunmayan birçok hadis içerir.'
    }
  },
  {
    id: 'malik',
    editions: { ar: 'ara-malik', tr: 'tur-malik' },
    meta: {
      name: 'el-Muvattâ',
      author: 'İmam Mâlik bin Enes el-Medenî',
      years: '711-795',
      desc: 'İslam\'ın ilk tedvin edilmiş fıkıh ve hadis kitabı. Medine amelini esas alır.'
    }
  },
];

// ============= YARDIMCI FONKSİYONLAR =============

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    const makeRequest = (requestUrl, redirectCount = 0) => {
      if (redirectCount > 5) {
        reject(new Error(`Çok fazla yönlendirme: ${url}`));
        return;
      }

      const protocol = requestUrl.startsWith('https') ? https : require('http');
      const req = protocol.get(requestUrl, {
        headers: { 'User-Agent': 'HadithGenerator/1.0' },
        timeout: 120000
      }, (res) => {
        if ([301, 302, 307].includes(res.statusCode)) {
          makeRequest(res.headers.location, redirectCount + 1);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}: ${requestUrl}`));
          return;
        }

        const chunks = [];
        res.on('data', chunk => chunks.push(chunk));
        res.on('end', () => {
          try {
            const data = Buffer.concat(chunks).toString('utf8');
            resolve(JSON.parse(data));
          } catch (e) {
            reject(new Error(`JSON parse hatası: ${e.message}`));
          }
        });
        res.on('error', reject);
      });

      req.on('error', reject);
      req.on('timeout', () => { req.destroy(); reject(new Error(`Zaman aşımı: ${requestUrl}`)); });
    };

    makeRequest(url);
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function escapeTS(str) {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '')
    .replace(/\t/g, '\\t');
}

// ============= ANA FONKSİYONLAR =============

async function downloadEdition(editionName) {
  const url = `${API_BASE}/editions/${editionName}.json`;
  console.log(`    📥 İndiriliyor: ${editionName}...`);
  try {
    const data = await fetchJSON(url);
    const count = data.hadiths?.length || 0;
    console.log(`    ✅ ${editionName}: ${count} hadis indirildi`);
    return data;
  } catch (e) {
    console.log(`    ⚠️  ${editionName} indirilemedi: ${e.message}`);
    return null;
  }
}

function generateBookFile(bookConfig, arabicData, turkishData) {
  const { id, meta } = bookConfig;

  // Section names - prefer Turkish, fallback to English from API
  const apiSections = arabicData?.metadata?.sections || turkishData?.metadata?.sections || {};
  const trSectionOverrides = SECTION_NAMES_TR[id] || {};
  const sectionNames = {};
  for (const [key, value] of Object.entries(apiSections)) {
    sectionNames[key] = trSectionOverrides[key] || value;
  }

  // Build hadith array - merge Arabic and Turkish
  const arHadiths = arabicData?.hadiths || [];
  const trHadiths = turkishData?.hadiths || [];

  // Create lookup map for Turkish hadiths by number
  const trMap = new Map();
  trHadiths.forEach(h => trMap.set(h.hadithnumber, h));

  // Use Arabic as primary (ensures we have Arabic text), merge Turkish
  const sourceHadiths = arHadiths.length > 0 ? arHadiths : trHadiths;
  const hadithCount = sourceHadiths.length;

  // Generate TypeScript file content
  let ts = '';
  ts += `// ${meta.name}\n`;
  ts += `// ${meta.author} (${meta.years})\n`;
  ts += `// ${meta.desc}\n`;
  ts += `// Toplam: ${hadithCount} hadis\n`;
  ts += `// Oluşturma tarihi: ${new Date().toISOString().split('T')[0]}\n`;
  ts += `// Kaynak: fawazahmed0/hadith-api\n\n`;
  ts += `import { registerHadithBook, type HadithBookData } from '../hadithMeta';\n\n`;
  ts += `const data: HadithBookData = {\n`;
  ts += `  id: '${id}',\n`;
  ts += `  name: '${escapeTS(meta.name)}',\n`;
  ts += `  author: '${escapeTS(meta.author)}',\n`;
  ts += `  years: '${meta.years}',\n`;
  ts += `  description: '${escapeTS(meta.desc)}',\n`;
  ts += `  totalHadiths: ${hadithCount},\n`;

  // Sections
  ts += `  sections: {\n`;
  for (const [key, value] of Object.entries(sectionNames)) {
    ts += `    '${key}': '${escapeTS(String(value))}',\n`;
  }
  ts += `  },\n`;

  // Hadiths - compact format
  ts += `  hadiths: [\n`;
  
  let written = 0;
  for (const h of sourceHadiths) {
    const num = h.hadithnumber;
    const ref = h.reference || {};
    const bookNum = ref.book || 0;
    const hadithRef = ref.hadith || 0;

    let arText, trText;

    if (arHadiths.length > 0) {
      // Arabic data is primary source
      arText = escapeTS(h.text || '');
      const trH = trMap.get(num);
      trText = escapeTS(trH?.text || '');
    } else {
      // Only Turkish data available
      arText = '';
      trText = escapeTS(h.text || '');
    }

    ts += `    { n: ${num}, b: ${bookNum}, h: ${hadithRef}, ar: '${arText}', tr: '${trText}'`;

    // Grades
    if (h.grades && h.grades.length > 0) {
      const gradeStr = h.grades
        .map(g => `${escapeTS(g.name || '')}:${escapeTS(g.grade || '')}`)
        .join('|');
      ts += `, g: '${gradeStr}'`;
    }

    ts += ` },\n`;
    written++;
  }

  ts += `  ],\n`;
  ts += `};\n\n`;
  ts += `registerHadithBook(data);\nexport default data;\n`;

  // Write file
  const filePath = path.join(OUTPUT_DIR, `${id}.ts`);
  fs.writeFileSync(filePath, ts, 'utf8');

  const sizeKB = (Buffer.byteLength(ts, 'utf8') / 1024).toFixed(1);
  const sizeMB = (Buffer.byteLength(ts, 'utf8') / (1024 * 1024)).toFixed(2);
  console.log(`    📝 ${id}.ts yazıldı (${sizeMB} MB, ${written} hadis, ${Object.keys(sectionNames).length} bölüm)`);

  return { id, hadithCount: written, sections: Object.keys(sectionNames).length, sizeKB, sizeMB };
}

function generateIndexFile(books) {
  let content = `// Kütüb-i Sitte + El-Muvattâ - Otomatik oluşturulmuş index\n`;
  content += `// Oluşturma tarihi: ${new Date().toISOString().split('T')[0]}\n\n`;

  for (const book of books) {
    content += `import './${book.id}';\n`;
  }

  const totalHadiths = books.reduce((sum, b) => sum + b.hadithCount, 0);

  content += `\nexport const HADITH_BOOKS_LOADED = true;\n`;
  content += `export const TOTAL_BOOKS = ${books.length};\n`;
  content += `export const TOTAL_HADITHS = ${totalHadiths};\n`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), content, 'utf8');
  console.log(`  📑 index.ts yazıldı (${books.length} kitap, ${totalHadiths} toplam hadis)`);
}

// ============= ANA PROGRAM =============

async function main() {
  console.log('');
  console.log('🕌 ══════════════════════════════════════════════════════');
  console.log('   Kütüb-i Sitte + El-Muvattâ Hadis Veritabanı Oluşturucu');
  console.log('   API: fawazahmed0/hadith-api (jsdelivr CDN)');
  console.log('══════════════════════════════════════════════════════════');

  // Klasör oluştur
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`\n📁 Klasör oluşturuldu: ${OUTPUT_DIR}`);
  }

  const allBookStats = [];
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < BOOK_CONFIG.length; i++) {
    const bookConfig = BOOK_CONFIG[i];
    const { id, editions, meta } = bookConfig;

    console.log(`\n${'─'.repeat(60)}`);
    console.log(`📖 [${i + 1}/${BOOK_CONFIG.length}] ${meta.name}`);
    console.log(`   ${meta.author} (${meta.years})`);

    try {
      // İndir: Arapça
      const arData = await downloadEdition(editions.ar);
      await sleep(2000); // Rate limiting - be nice to CDN

      // İndir: Türkçe
      const trData = await downloadEdition(editions.tr);
      await sleep(2000);

      if (!arData && !trData) {
        console.log(`    ❌ ${meta.name} için hiç veri indirilemedi!`);
        failCount++;
        continue;
      }

      // Dosya oluştur
      const stats = generateBookFile(bookConfig, arData, trData);
      allBookStats.push(stats);
      successCount++;

    } catch (e) {
      console.log(`    ❌ HATA: ${e.message}`);
      failCount++;
    }
  }

  // Index oluştur
  if (allBookStats.length > 0) {
    console.log(`\n${'─'.repeat(60)}`);
    generateIndexFile(allBookStats);
  }

  // Özet
  console.log(`\n${'═'.repeat(60)}`);
  console.log('📊 SONUÇ ÖZETİ:');
  console.log(`${'═'.repeat(60)}`);
  console.log(`  ✅ Başarılı: ${successCount}/${BOOK_CONFIG.length} kitap`);
  if (failCount > 0) console.log(`  ❌ Başarısız: ${failCount} kitap`);

  const totalHadiths = allBookStats.reduce((s, b) => s + b.hadithCount, 0);
  const totalSizeMB = allBookStats.reduce((s, b) => s + parseFloat(b.sizeMB), 0);

  console.log(`  📚 Toplam hadis: ${totalHadiths.toLocaleString('tr-TR')}`);
  console.log(`  💾 Toplam boyut: ${totalSizeMB.toFixed(1)} MB`);
  console.log('');

  for (const b of allBookStats) {
    const bookName = BOOK_CONFIG.find(c => c.id === b.id)?.meta.name || b.id;
    console.log(`  📖 ${bookName}: ${b.hadithCount.toLocaleString('tr-TR')} hadis, ${b.sections} bölüm (${b.sizeMB} MB)`);
  }

  console.log(`\n${'═'.repeat(60)}`);
  if (successCount === BOOK_CONFIG.length) {
    console.log('🎉 Tüm kitaplar başarıyla indirildi ve oluşturuldu!');
  }
  console.log('');
}

main().catch(e => {
  console.error('\n💀 Kritik hata:', e);
  process.exit(1);
});
