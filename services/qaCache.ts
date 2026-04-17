// ═══════════════════════════════════════════════════════════════
// HAZIR CEVAP ÖNBELLEĞİ — Sık Sorulan İslami Sorular
// Yapay zekaya gerek kalmadan anında, kapsamlı cevaplar
// ═══════════════════════════════════════════════════════════════

export interface QACacheEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export const qaEntries: QACacheEntry[] = [
  // ═══ NAMAZ ═══
  {
    id: 'namaz_nasil',
    question: 'Namaz nasıl kılınır?',
    category: 'namaz',
    keywords: ['namaz', 'kılmak', 'kılınır', 'rekat', 'öğret', 'adım', 'tarif'],
    answer: `Namaz şu adımlarla kılınır:

1️⃣ **Abdest al** — Namaza abdestli olarak başlanır.
2️⃣ **Kıbleye dön** — Kabe yönüne yönel.
3️⃣ **Niyet et** — Hangi namazı kılacağını kalbinden geçir.
4️⃣ **İftitah tekbiri** — Ellerini kulaklarına kaldırarak "Allahu Ekber" de, ellerini göbeğin altında bağla.
5️⃣ **Kıyam** — Ayakta Sübhaneke, Euzü-Besmele, Fatiha ve bir sure oku.
6️⃣ **Rükû** — "Allahu Ekber" diyerek eğil, üç kez "Sübhane Rabbiyel Azîm" de.
7️⃣ **Kıyam** — "Semiallahu limen hamideh" diyerek doğrul, "Rabbena lekel hamd" de.
8️⃣ **Secde** — "Allahu Ekber" diyerek secdeye git, üç kez "Sübhane Rabbiyel A'lâ" de.
9️⃣ **Celse** — Kısa oturuş yap, tekrar secdeye git.
🔟 **İkinci rekat** — Aynı şekilde kıl, son oturışta Ettehiyyatü, Salli-Barik ve Rabbena dualarını oku.
🔚 **Selam** — Sağa ve sola "Esselamu aleyküm ve rahmetullah" diyerek selam ver.

📌 Kaynak: İslam İlmihali, Hanefi Fıkhı`
  },
  {
    id: 'namaz_vakitleri',
    question: 'Namaz vakitleri nelerdir?',
    category: 'namaz',
    keywords: ['vakit', 'saat', 'sabah', 'öğle', 'ikindi', 'akşam', 'yatsı', 'beş vakit'],
    answer: `Günlük **beş vakit farz namaz** şunlardır:

🌅 **Sabah (Fecr)** — 2 rekat farz + 2 rekat sünnet. Fecr-i sadık ile güneşin doğuşu arasında kılınır.
☀️ **Öğle (Zuhr)** — 4 rekat farz + 4 rekat ilk sünnet + 2 rekat son sünnet. Güneşin tepe noktasından ikindi vaktine kadar.
🌤️ **İkindi (Asr)** — 4 rekat farz + 4 rekat sünnet (gayri müekkede). İkindi vaktinden güneş batışına kadar.
🌇 **Akşam (Mağrib)** — 3 rekat farz + 2 rekat sünnet. Güneş battıktan sonra kızıllık kaybolana kadar.
🌙 **Yatsı (İşa)** — 4 rekat farz + 2 rekat sünnet + 3 rekat vitir vacib. Kızıllığın kaybolmasından imsak vaktine kadar.

📌 Toplam: 17 rekat farz, 3 rekat vitir vacib + sünnetler`
  },
  {
    id: 'namaz_bozan',
    question: 'Namazı bozan durumlar nelerdir?',
    category: 'namaz',
    keywords: ['bozan', 'bozar', 'bozulur', 'geçersiz', 'namaz bozulur'],
    answer: `Namazı bozan başlıca durumlar:

❌ Konuşmak (bilerek veya yanlışlıkla)
❌ Yemek veya içmek
❌ Kahkaha ile gülmek (tebessüm bozmaz)
❌ Kıbleden göğsü çevirmek
❌ Abdestin bozulması
❌ Amel-i kesir (namazla ilgisiz, fazla hareket)
❌ Birden fazla rükün eda edecek kadar bir şey okumamak
❌ Uyumak veya bayılmak
❌ Bilerek "öf" demek veya inlemek
❌ Dünya işleri için ağlamak

⚠️ Tebessüm, aksırma ve istemsiz gözyaşı namazı **bozmaz**.

📌 Kaynak: Hanefi Fıkhı, Merâkıl-Felâh`
  },
  // ═══ ABDEST ═══
  {
    id: 'abdest_nasil',
    question: 'Abdest nasıl alınır?',
    category: 'abdest',
    keywords: ['abdest', 'almak', 'alınır', 'nasıl', 'adım', 'tarif', 'wudu'],
    answer: `Abdest şu sırayla alınır:

1️⃣ **Niyet et** — "Abdest almaya niyet ettim" diye kalbinden geçir.
2️⃣ **Besmele çek** — "Bismillahirrahmanirrahim"
3️⃣ **Elleri yıka** — Bileklere kadar 3 kez, parmak aralarını hilallayarak.
4️⃣ **Ağzına su al (Mazmaza)** — 3 kez ağzını çalkala.
5️⃣ **Burnuna su al (İstinşak)** — 3 kez burnuna su çek ve temizle.
6️⃣ **Yüzünü yıka** — Alnın üstündeki saç bitiminden çene altına, kulaktan kulağa 3 kez. (FARZ)
7️⃣ **Kolları yıka** — Dirsekler dahil sağdan başlayarak 3 kez. (FARZ)
8️⃣ **Başını mesh et** — Islak ellerle başın tamamını veya bir kısmını mesh et. (FARZ)
9️⃣ **Kulakları mesh et** — İşaret parmağıyla içini, başparmakla dışını.
🔟 **Ayakları yıka** — Topuklar dahil sağdan başlayarak 3 kez. (FARZ)

📌 Abdestten sonra Kelime-i Şehadet ve dua okunması sünnettir.`
  },
  {
    id: 'abdest_bozan',
    question: 'Abdesti bozan durumlar nelerdir?',
    category: 'abdest',
    keywords: ['abdest', 'bozan', 'bozar', 'bozulur', 'geçersiz'],
    answer: `Abdesti bozan durumlar:

❌ Bevl (idrar) ve gaita çıkması
❌ Yellenmek (gaz çıkarmak)
❌ Vücuttan kan, irin veya sarı su çıkması (akması)
❌ Ağız dolusu kusmak
❌ Bayılmak, delirmek
❌ Uyumak (yaslanarak veya uzanarak)
❌ Namazda kahkaha ile gülmek (hem abdest hem namaz bozulur)
❌ Cinsel ilişki veya cinsel uyarılma ile gelen akıntı (gusül de gerekir)

✅ Abdesti **bozmayan** durumlar: Tebessüm, ağlama, kan almak (Hanefi'de bozar), rüzgar, terleme.

📌 Kaynak: Hanefi Fıkhı`
  },
  // ═══ GUSÜL ═══
  {
    id: 'gusul_nasil',
    question: 'Gusül nasıl alınır?',
    category: 'temizlik',
    keywords: ['gusül', 'boy abdesti', 'yıkanmak', 'cünüp', 'cünüplük', 'nasıl'],
    answer: `Gusül abdesti (boy abdesti) şu şekilde alınır:

**Farzları (olmazsa olmazlar):**
1. Ağıza su vermek (mazmaza)
2. Burna su çekmek (istinşak)
3. Tüm vücudu yıkamak (kuru yer kalmayacak şekilde)

**Sünnet üzere tam gusül:**
1️⃣ Niyet et
2️⃣ Besmele çek
3️⃣ Elleri yıka
4️⃣ Avret yerlerini yıka, necaseti temizle
5️⃣ Abdest al (ayaklar dahil veya hariç)
6️⃣ Başından 3 kez su dök, saç diplerini ıslat
7️⃣ Sağ omzundan 3 kez su dök, tüm sağ tarafı yıka
8️⃣ Sol omzundan 3 kez su dök, tüm sol tarafı yıka
9️⃣ Kuru yer kalmamasına dikkat et (göbek, kulak arkası, koltuk altı)

**Guslü gerektiren durumlar:** Cünüplük, hayız ve nifas kanının kesilmesi, cenabet.

📌 Kaynak: Buhari, Müslim`
  },
  // ═══ ORUÇ ═══
  {
    id: 'oruc_bozan',
    question: 'Orucu bozan şeyler nelerdir?',
    category: 'oruç',
    keywords: ['oruç', 'bozan', 'bozar', 'bozulur', 'kaza', 'kefaret'],
    answer: `**Hem kaza hem kefaret gerektiren durumlar:**
❌ Bilerek yemek-içmek
❌ Bilerek cinsel ilişki
❌ Sigara içmek

**Sadece kaza gerektiren durumlar:**
❌ İlaç almak (ağızdan veya buruna damla)
❌ Bilerek kusmak (ağız dolusu)
❌ Mazmaza/istinşak sırasında boğaza su kaçması
❌ Dişler arasında kalan nohut büyüklüğünden fazla yiyeceği yutmak

**Orucu bozmayan durumlar:**
✅ Unutarak yemek-içmek (oruca devam edilir)
✅ İstemsiz kusmak (ağız dolusu olmasa bile)
✅ Kan aldırmak, enjeksiyon (gıda amaçlı olmayan)
✅ Göze/kulağa damla damlatmak (Hanefi'de)
✅ Misvak/diş fırçası kullanmak
✅ Uyumak, rüyalanmak
✅ Sürme çekmek

📌 Kaynak: Hanefi Fıkhı, İslam İlmihali`
  },
  // ═══ ZEKAT ═══
  {
    id: 'zekat_kime',
    question: 'Zekat kimlere verilir?',
    category: 'zekat',
    keywords: ['zekat', 'verilir', 'kime', 'kimlere', 'hak sahibi'],
    answer: `Zekat verilecek 8 sınıf (Tevbe Suresi 60. ayet):

1️⃣ **Fakirler** — Temel ihtiyaçlarını karşılayamayan
2️⃣ **Miskinler** — Hiçbir geliri olmayan
3️⃣ **Zekat memurları** — Zekat toplama görevlileri
4️⃣ **Müellefe-i kulûb** — Kalpleri İslam'a ısındırılacaklar
5️⃣ **Köleler** — Özgürlüklerini satın almak isteyenler
6️⃣ **Borçlular** — Borçlarını ödeyemeyenler
7️⃣ **Fi sebîlillah** — Allah yolunda çalışanlar
8️⃣ **İbnüssebil** — Yolda kalmış yolcular

⚠️ Zekat verilemeyecek kişiler: Anne-baba, eş, çocuklar (nafaka yükümlüsü olunan kişiler), zenginler, Müslüman olmayanlar (ihtilaf var).

📌 Nisab miktarı: 80.18 gr altın veya karşılığı nakit. Oran: %2.5 (kırkta bir)`
  },
  // ═══ HAC ═══
  {
    id: 'hac_farzlari',
    question: 'Haccın farzları nelerdir?',
    category: 'hac',
    keywords: ['hac', 'farz', 'farzları', 'şartları', 'nasıl', 'yapılır'],
    answer: `**Haccın farzları (3 tanedir):**
1️⃣ **İhrama girmek** — Mikat sınırında ihram giymek ve niyet etmek
2️⃣ **Arafat vakfesi** — Zilhicce'nin 9. günü Arafat'ta bulunmak (haccın en büyük rüknü)
3️⃣ **Ziyaret (İfada) tavafı** — Kabe'yi 7 kez tavaf etmek

**Haccın vacipleri:**
• Sa'y — Safa ile Merve arasında 7 kez gidip gelmek
• Müzdelife vakfesi
• Şeytan taşlamak (cemerat)
• Saçları tıraş etmek/kısaltmak
• Veda tavafı

**Hac çeşitleri:** İfrad (sadece hac), Temettu (önce umre sonra hac), Kıran (umre + hac birlikte).

📌 Kaynak: Hanefi Fıkhı, Bakara 196-203`
  },
  // ═══ CENAZE ═══
  {
    id: 'cenaze_namazi',
    question: 'Cenaze namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['cenaze', 'namaz', 'nasıl', 'kılınır', 'ölü', 'defin'],
    answer: `Cenaze namazı ayakta kılınır, rükû ve secde yoktur:

1️⃣ **Birinci tekbir** — "Allahu Ekber" de, Sübhaneke duasını oku (sonuna "ve celle senâük" eklenir).
2️⃣ **İkinci tekbir** — "Allahu Ekber" de, Salli ve Barik dualarını oku.
3️⃣ **Üçüncü tekbir** — "Allahu Ekber" de, cenaze duasını oku: "Allahümme'ğfir li hayyina ve meyyitina..."
4️⃣ **Dördüncü tekbir** — "Allahu Ekber" de.
5️⃣ **Selam** — Sağa ve sola selam ver.

⚠️ Cenaze namazı farz-ı kifayedir (bir kısım Müslüman kılarsa diğerlerinden düşer).
⚠️ Normal namazdan farkı: Kıyamda eller bağlanır ama rükû ve secde yapılmaz. Sure okunmaz.

📌 Kaynak: Hanefi Fıkhı`
  },
  // ═══ SEHİV SECDESİ ═══
  {
    id: 'sehiv_secdesi',
    question: 'Sehiv secdesi ne zaman yapılır?',
    category: 'namaz',
    keywords: ['sehiv', 'secde', 'yanılma', 'unutma', 'hata', 'namaz'],
    answer: `Sehiv secdesi, namazda yapılan hatalarda yapılır:

**Ne zaman gerekir?**
• Farzı geciktirmek (mesela birinci oturuşu ikinci rekata ertelemek)
• Vacibi terketmek (mesela birinci oturuşu unutmak)
• Vacibi geciktirmek
• Fazla rekat kılmaya başlamak (fark edince oturulur)
• Fatiha'yı veya zamm-ı sureyi unutmak
• Rükünlerin sırasını değiştirmek

**Nasıl yapılır?**
1. Son oturušta Ettehiyyatü'yü oku
2. Sağa selam ver
3. "Allahu Ekber" diyerek iki secde yap (aralarında kısa oturuş)
4. Otur, Ettehiyyatü + Salli Barik + Rabbena ata dualarını oku
5. İki tarafa selam ver

⚠️ Yanılıp yanılmadığından emin değilsen → sehiv secdesi yap (ihtiyaten).

📌 Kaynak: Hanefi Fıkhı`
  },
  // ═══ VİTİR NAMAZI ═══
  {
    id: 'vitir_namazi',
    question: 'Vitir namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['vitir', 'namaz', 'nasıl', 'kılınır', 'kunut', 'yatsı'],
    answer: `Vitir namazı 3 rekat olup yatsı namazından sonra kılınır (Hanefi'de vaciptir):

1️⃣ **İlk 2 rekat:** Normal namaz gibi kıl — Fatiha + sure oku, rükû ve secde yap. İkinci rekatta otur, Ettehiyyatü oku.
2️⃣ **Üçüncü rekat:** Kalk, Fatiha + sure oku.
3️⃣ **Kunut tekbiri:** Elleri kulaklara kaldırarak "Allahu Ekber" de, ellerini bağla.
4️⃣ **Kunut duaları:** "Allahümme inna nesteînüke..." ve "Allahümme iyyake na'büdü..." dualarını oku.
5️⃣ **Rükû ve secde** — Normal şekilde tamamla.
6️⃣ **Son oturuş** — Ettehiyyatü, Salli-Barik, Rabbena dualarını oku.
7️⃣ **Selam ver.**

⚠️ Kunut dualarını bilmiyorsan 3 kez "Rabbena atina..." okuyabilirsin.

📌 Kaynak: Hanefi Fıkhı`
  },
  // ═══ TEMEL BİLGİLER ═══
  {
    id: 'islam_sartlari',
    question: "İslam'ın beş şartı nelerdir?",
    category: 'temel',
    keywords: ['islam', 'beş', 'şart', 'şartları', 'temel', 'rükün'],
    answer: `İslam'ın beş şartı (rüknü):

1️⃣ **Kelime-i Şehadet** — "Eşhedü en la ilahe illallah ve eşhedü enne Muhammeden abduhü ve resulühü" (Allah'tan başka ilah olmadığına ve Hz. Muhammed'in O'nun kulu ve elçisi olduğuna şahitlik etmek)
2️⃣ **Namaz kılmak** — Günde beş vakit farz namaz
3️⃣ **Oruç tutmak** — Ramazan ayında oruç
4️⃣ **Zekat vermek** — Nisab miktarına ulaşan malın %2.5'i
5️⃣ **Hacca gitmek** — Gücü yeten için ömürde bir kez

📌 Hz. Peygamber (s.a.v.): "İslam beş şey üzerine bina edilmiştir..." (Buhari, Müslim)`
  },
  {
    id: 'iman_sartlari',
    question: "İmanın altı şartı nelerdir?",
    category: 'temel',
    keywords: ['iman', 'altı', 'şart', 'şartları', 'amentü', 'inanç'],
    answer: `İmanın altı şartı (Amentü):

1️⃣ **Allah'a iman** — Varlığı, birliği, sıfatlarıyla
2️⃣ **Meleklere iman** — Nurdan yaratılmış varlıklar (Cebrail, Mikail, İsrafil, Azrail...)
3️⃣ **Kitaplara iman** — Tevrat, Zebur, İncil ve Kuran-ı Kerim
4️⃣ **Peygamberlere iman** — Hz. Adem'den Hz. Muhammed'e tüm peygamberler
5️⃣ **Ahiret gününe iman** — Kıyamet, diriliş, cennet ve cehennem
6️⃣ **Kadere iman** — Hayır ve şerrin Allah'ın takdiriyle olduğuna inanmak

📌 Bu altı esastan birini bile inkâr eden iman dairesinden çıkmış sayılır.
📌 Kaynak: Cebrail hadisi (Müslim)`
  },
  {
    id: 'kuran_bilgi',
    question: "Kuran-ı Kerim hakkında temel bilgiler",
    category: 'kuran',
    keywords: ['kuran', 'sure', 'ayet', 'kaç', 'sayı', 'cüz', 'bilgi'],
    answer: `Kuran-ı Kerim Temel Bilgiler:

📖 **114 sure** ve **6236 ayet** içerir
📖 **30 cüze** ayrılmıştır
📖 **23 yılda** inmiştir (610-632)
📖 İlk inen ayet: **Alak Suresi 1-5** ("İkra — Oku!")
📖 Son inen sure: **Nasr Suresi** (tartışmalı)
📖 En uzun sure: **Bakara** (286 ayet)
📖 En kısa sure: **Kevser** (3 ayet)
📖 Mekkî sureler: 86 adet (iman, tevhid konuları)
📖 Medenî sureler: 28 adet (hukuk, toplum konuları)
📖 Hz. Ebubekir döneminde toplanmış, Hz. Osman döneminde çoğaltılmıştır.
📖 "Kuran'ı Biz indirdik, onu koruyacak olan da Biziz" (Hicr 9)

📌 Kaynak: Kuran-ı Kerim, İslam Tarihi`
  },
  {
    id: 'dort_melek',
    question: 'Dört büyük melek kimlerdir?',
    category: 'temel',
    keywords: ['melek', 'dört', 'büyük', 'cebrail', 'mikail', 'israfil', 'azrail'],
    answer: `Dört büyük melek:

1️⃣ **Cebrail (a.s.)** — Vahiy meleği. Peygamberlere Allah'ın mesajını getirmiştir. En büyük melektir.
2️⃣ **Mikail (a.s.)** — Rızık ve tabiat olaylarıyla görevli melek. Yağmur, rüzgar, bitki yetiştirme.
3️⃣ **İsrafil (a.s.)** — Sur'a üflemekle görevli. İlk üflemede kıyamet kopar, ikincisinde herkes dirilir.
4️⃣ **Azrail (a.s.)** — Ölüm meleği (Melekül-Mevt). Canları almakla görevlidir.

Diğer önemli melekler: Kiramen Kâtibin (amel yazıcı), Münker-Nekir (kabir sorgusu), Hamele-i Arş (Arş'ı taşıyan), Rıdvan (cennet bekçisi), Malik (cehennem bekçisi).

📌 Kaynak: Kuran-ı Kerim, Hadis-i Şerifler`
  },
  {
    id: 'peygamberler_kuran',
    question: "Kuran'da adı geçen peygamberler kimlerdir?",
    category: 'siyer',
    keywords: ['peygamber', 'kuran', '25', 'isim', 'ad', 'adı geçen'],
    answer: `Kuran'da adı geçen 25 peygamber:

Hz. Adem, Hz. İdris, Hz. Nuh, Hz. Hud, Hz. Salih, Hz. İbrahim, Hz. Lut, Hz. İsmail, Hz. İshak, Hz. Yakub, Hz. Yusuf, Hz. Eyyub, Hz. Şuayb, Hz. Musa, Hz. Harun, Hz. Davud, Hz. Süleyman, Hz. İlyas, Hz. Elyesa, Hz. Yunus, Hz. Zülkifl, Hz. Zekeriya, Hz. Yahya, Hz. İsa, Hz. Muhammed (s.a.v.)

İlk peygamber: **Hz. Adem** | Son peygamber: **Hz. Muhammed (s.a.v.)**

Peygamberlerin ortak sıfatları: Sıdk (doğruluk), emanet (güvenilirlik), fetanet (zekâ), ismet (günahsızlık), tebliğ (mesajı iletme).

📌 Kaynak: Kuran-ı Kerim`
  },
  // ═══ DUALAR ═══
  {
    id: 'subhaneke',
    question: 'Sübhaneke duası nedir?',
    category: 'dua',
    keywords: ['sübhaneke', 'subhaneke', 'dua', 'namaz', 'başlangıç'],
    answer: `Sübhaneke duası (namazın başında okunur):

🤲 **Arapça okunuşu:**
"Sübhânekellâhümme ve bi hamdik. Ve tebârekesmük. Ve teâlâ ceddük. Ve lâ ilâhe ğayrük."

📝 **Anlamı:**
"Allah'ım! Seni hamdinle tesbih ederim. Senin adın mübarektir. Senin azametin yücedir. Senden başka ilah yoktur."

⚠️ Cenaze namazında sonuna "ve celle senâük" eklenir.

📌 Kaynak: Tirmizi, Ebu Davud`
  },
  {
    id: 'ettehiyyatu',
    question: 'Ettehiyyatü duası nedir?',
    category: 'dua',
    keywords: ['ettehiyyatü', 'tahiyyat', 'oturuş', 'son oturuş', 'namaz'],
    answer: `Ettehiyyatü duası (namazda oturuşlarda okunur):

🤲 **Arapça okunuşu:**
"Ettehiyyâtü lillâhi ves salevâtü vet tayyibât. Esselâmü aleyke eyyühen nebiyyü ve rahmetullâhi ve berekâtüh. Esselâmü aleynâ ve alâ ibâdillâhis sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve resûlüh."

📝 **Anlamı:**
"Bütün tahiyyatlar, namazlar ve güzel ibadetler Allah içindir. Ey Peygamber! Allah'ın selamı, rahmeti ve bereketi senin üzerine olsun. Selam bizim ve Allah'ın salih kullarının üzerine olsun. Şahitlik ederim ki Allah'tan başka ilah yoktur ve Muhammed O'nun kulu ve elçisidir."

📌 Kaynak: Buhari, Müslim`
  },
  {
    id: 'salli_barik',
    question: 'Salli ve Barik duaları nedir?',
    category: 'dua',
    keywords: ['salli', 'barik', 'salavat', 'allahümme', 'namaz', 'dua'],
    answer: `**Allahümme Salli:**
"Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."

**Allahümme Barik:**
"Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."

📝 **Anlamı:** "Allah'ım! Hz. İbrahim ve ailesine rahmet ettiğin gibi, Hz. Muhammed'e ve ailesine de rahmet et / bereket ver. Şüphesiz sen övülmeye layık ve yücesin."

📌 Son oturuşta Ettehiyyatü'den sonra okunur. Kaynak: Buhari`
  },
  {
    id: 'rabbena_dualar',
    question: 'Rabbena duaları nelerdir?',
    category: 'dua',
    keywords: ['rabbena', 'dua', 'namaz', 'son', 'oturuş'],
    answer: `Namazda okunan Rabbena duaları:

🤲 **Rabbena Atina:**
"Rabbenâ âtinâ fid dünyâ haseneten ve fil âhireti haseneten ve kınâ azâben nâr."
*"Rabbimiz! Bize dünyada ve ahirette iyilik ver, bizi ateş azabından koru."* (Bakara 201)

🤲 **Rabbenağfirli:**
"Rabbenağfirlî ve li vâlideyye ve lil mü'minîne yevme yekûmül hisâb."
*"Rabbimiz! Hesap gününde beni, ana-babamı ve müminleri bağışla."* (İbrahim 41)

📌 Bu dualar namazın son oturuşunda Salli-Barik'ten sonra, selamdan önce okunur.`
  },
  // ═══ TEYEMMÜM ═══
  {
    id: 'teyemmum',
    question: 'Teyemmüm nasıl alınır?',
    category: 'temizlik',
    keywords: ['teyemmüm', 'su', 'yok', 'toprak', 'nasıl', 'alınır'],
    answer: `Teyemmüm, su bulunmadığında veya su kullanılamadığında alınan sembolik temizliktir:

**Ne zaman alınır?**
• Su bulunamadığında
• Hastalık sebebiyle su kullanılamadığında
• Suyun çok uzak olduğu durumlarda

**Nasıl alınır?**
1️⃣ Niyet et (abdest veya gusül için)
2️⃣ Besmele çek
3️⃣ Elleri temiz toprağa/taşa vur
4️⃣ Ellerini yüzüne mesh et
5️⃣ Elleri tekrar toprağa vur
6️⃣ Sol elinle sağ kolunu dirseğe kadar mesh et
7️⃣ Sağ elinle sol kolunu dirseğe kadar mesh et

⚠️ Teyemmüm hem abdest hem gusül yerine geçer.
⚠️ Su bulunduğunda teyemmüm bozulur.

📌 Kaynak: Nisa 43, Maide 6`
  },
  // ═══ TEMEL KAVRAMLAR ═══
  {
    id: 'buyuk_gunahlar',
    question: 'Büyük günahlar nelerdir?',
    category: 'ahlak',
    keywords: ['büyük', 'günah', 'günahlar', 'kebire', 'haram'],
    answer: `İslam'da büyük günahlar (kebâir):

1. **Şirk** — Allah'a ortak koşmak (en büyük günah)
2. **Adam öldürmek** — Haksız yere can almak
3. **Zina** — Evlilik dışı ilişki
4. **İftira** — Namuslu kadına zina isnad etmek
5. **Faiz yemek** — Riba
6. **Yetim malı yemek**
7. **Savaştan kaçmak**
8. **Sihir yapmak**
9. **Anne-babaya isyan etmek**
10. **Yalan yere yemin etmek**
11. **Hırsızlık**
12. **İçki içmek**
13. **Kumar oynamak**
14. **Gıybet** — Arkadan konuşmak

📌 Hz. Peygamber: "Yedi helak edici günahtan kaçının..." (Buhari, Müslim)`
  },
  {
    id: 'dort_halife',
    question: 'Dört büyük halife kimlerdir?',
    category: 'tarih',
    keywords: ['halife', 'dört', 'büyük', 'hulefa', 'raşidin', 'ebubekir', 'ömer', 'osman', 'ali'],
    answer: `Hulefa-i Raşidin (Dört Büyük Halife):

1️⃣ **Hz. Ebubekir (632-634)** — "Sıddık". İlk halife. Ridde savaşları, Kuran'ın toplanması.
2️⃣ **Hz. Ömer (634-644)** — "Faruk" (hakkı batıldan ayıran). Kudüs'ün fethi, divan teşkilatı, hicri takvim.
3️⃣ **Hz. Osman (644-656)** — "Zinnureyn" (iki nur sahibi). Kuran'ın çoğaltılması, donanma kurulması.
4️⃣ **Hz. Ali (656-661)** — "İlmin kapısı, velayet aslanı". Hz. Peygamber'in damadı ve amcaoğlu.

📌 Bu dört halife dönemi İslam'ın altın çağının başlangıcıdır.`
  },
  {
    id: 'fikih_mezhepleri',
    question: 'Dört fıkıh mezhebi nelerdir?',
    category: 'mezhep',
    keywords: ['mezhep', 'dört', 'fıkıh', 'hanefi', 'şafii', 'maliki', 'hanbeli'],
    answer: `Dört büyük Sünni fıkıh mezhebi:

1️⃣ **Hanefi** — İmam-ı Azam Ebu Hanife (699-767). En yaygın mezhep. Türkiye, Balkanlar, Orta Asya, Pakistan, Hindistan. Kıyas ve istihsana önem verir.

2️⃣ **Şafii** — İmam Şafii (767-820). Mısır, Güneydoğu Asya, Doğu Afrika. Hadislere büyük önem verir.

3️⃣ **Maliki** — İmam Malik (711-795). Kuzey Afrika, Batı Afrika. Medine uygulamasına önem verir.

4️⃣ **Hanbeli** — İmam Ahmed bin Hanbel (780-855). Suudi Arabistan. Kuran ve sünnete sıkı bağlılık.

⚠️ Dört mezhep de haktır, aralarındaki farklar ibadetlerin detaylarındadır, temelde birleşirler.

📌 Kaynak: İslam Tarihi, Fıkıh Usulü`
  },
  {
    id: 'kelimei_sehadet',
    question: 'Kelime-i Şehadet nedir?',
    category: 'temel',
    keywords: ['kelime', 'şehadet', 'şahadet', 'iman', 'müslüman', 'giriş'],
    answer: `Kelime-i Şehadet — İslam'a girişin ilk şartıdır:

🤲 **Arapça:** "Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abduhû ve resûlüh"

📝 **Anlamı:** "Şahitlik ederim ki Allah'tan başka ilah yoktur ve yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir."

**Kelime-i Tevhid** ise: "Lâ ilâhe illallâh Muhammedün Resûlullâh"
📝 "Allah'tan başka ilah yoktur, Muhammed Allah'ın elçisidir."

📌 Bu iki cümle İslam'ın temel formülleridir. Kalbiyle tasdik edip diliyle söyleyen kişi Müslüman olur.`
  },
  {
    id: 'ramazan_fazileti',
    question: "Ramazan'ın faziletleri nelerdir?",
    category: 'oruç',
    keywords: ['ramazan', 'fazilet', 'önem', 'sevap', 'mübarek'],
    answer: `Ramazan ayının faziletleri:

🌙 Kuran-ı Kerim bu ayda inmeye başlamıştır
🌙 Cennet kapıları açılır, cehennem kapıları kapanır
🌙 Şeytanlar zincire vurulur
🌙 Bin aydan daha hayırlı **Kadir Gecesi** bu aydadır
🌙 Her oruçluya iftar vaktinde kabul olunan bir dua hakkı vardır
🌙 Oruç tutan günahlarından arınır
🌙 Hz. Peygamber: "Kim inanarak ve karşılığını Allah'tan bekleyerek Ramazan orucunu tutarsa, geçmiş günahları bağışlanır" (Buhari)

**Ramazan ibadetleri:** Oruç (farz), teravih namazı (sünnet), Kuran hatmi, itikaf, sadaka, iftar vermek.

📌 Kaynak: Bakara 185, Buhari, Müslim`
  },
  {
    id: 'cuma_namazi',
    question: 'Cuma namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['cuma', 'namaz', 'nasıl', 'farz', 'erkek', 'hutbe'],
    answer: `Cuma namazı her Müslüman erkeğe farzdır (Cuma 62:9):

**Cuma namazı sırası:**
1️⃣ İlk sünnet: 4 rekat (öğle namazı ilk sünneti gibi)
2️⃣ Hutbe: İmam minbere çıkar, hutbe okur (dinlemek vaciptir)
3️⃣ Farz: 2 rekat (imam arkasında cemaatle kılınır)
4️⃣ Son sünnet: 4 rekat
5️⃣ Vaktin son sünneti: 4 rekat (çoğu alime göre)

**Cuma namazının şartları:**
• Erkek olmak
• Hür olmak
• Mukim olmak (yolcu olmamak)
• Sağlıklı olmak
• Camiye gitmeye engel olmamak

⚠️ Cuma namazı öğle namazının yerine kılınır. Cuma kılınca ayrıca öğle kılınmaz.

📌 Kaynak: Cuma Suresi 9, Hanefi Fıkhı`
  },
  {
    id: 'bayram_namazi',
    question: 'Bayram namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['bayram', 'namaz', 'nasıl', 'kılınır', 'tekbir', 'ramazan', 'kurban'],
    answer: `Bayram namazı 2 rekat olup vaciptir (Hanefi):

**1. Rekat:**
• Niyet et, İftitah tekbiri al
• Sübhaneke oku
• 3 fazla tekbir al (her tekbirde elleri kaldır, aşağı bırak, 3.'de bağla)
• Fatiha + sure oku
• Rükû ve secde

**2. Rekat:**
• Fatiha + sure oku
• 3 fazla tekbir al
• 4. tekbirle rükûya git
• Secde yap, son oturuş
• Selam ver

**Sonra:** İmam hutbe okur (bayram hutbesi namazdan sonradır, cumanın aksine).

⚠️ Bayram namazı güneş doğduktan ~50 dakika sonra kılınır.
⚠️ Ramazan bayramında namazdan önce fitre verilir.

📌 Kaynak: Hanefi Fıkhı`
  },
  {
    id: 'teravih_namazi',
    question: 'Teravih namazı kaç rekattır?',
    category: 'namaz',
    keywords: ['teravih', 'rekat', 'ramazan', 'gece', 'sünnet', 'namaz'],
    answer: `Teravih namazı Ramazan'da yatsı namazından sonra kılınan sünnet-i müekkede namazdır:

📌 **Hanefi'de:** 20 rekat (5 × 4 rekat veya 10 × 2 rekat), her 4 rekatta bir selam verilir.
📌 **Şafii'de:** 20 rekat
📌 **Hanbeli'de:** 20 rekat
📌 **Bazı görüşlere göre:** 8 rekat (Hz. Aişe hadisi)

**Nasıl kılınır?**
• 2 rekatta bir selam vererek (10 selamla 20 rekat)
• veya 4 rekatta bir selam vererek (5 selamla 20 rekat)
• Her 4 rekat arasında kısa istirahat (teravihin adı buradan gelir: "dinlenmeler")

⚠️ Teravih cemaatle kılınması daha faziletlidir.
⚠️ Teravihten sonra vitir namazı kılınır.

📌 Hz. Peygamber: "Ramazan'ın gecelerini ihya eden, geçmiş günahları bağışlanır" (Buhari)`
  },
  {
    id: 'kunut_dualari',
    question: 'Kunut duaları nelerdir?',
    category: 'dua',
    keywords: ['kunut', 'dua', 'vitir', 'namaz'],
    answer: `Vitir namazının 3. rekatında okunan kunut duaları:

🤲 **1. Kunut Duası:**
"Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîke. Ve nü'minü bike ve netûbü ileyke ve netevekkelü aleyke ve nüsnî aleykel hayra küllehû neşkürüke ve lâ nekfürüke ve nahleu ve netrükü men yefcürük."

📝 *"Allah'ım! Senden yardım ister, bağışlanma ister, hidayet isteriz..."*

🤲 **2. Kunut Duası:**
"Allâhümme iyyâke na'büdü ve leke nüsallî ve nescüdü ve ileyke nes'â ve nahfidü nercû rahmeteke ve nahşâ azâbeke inne azâbeke bil küffâri mülhık."

📝 *"Allah'ım! Yalnız sana ibadet eder, namaz kılar ve secde ederiz..."*

📌 Bilmiyorsan 3 kez "Rabbenâ âtinâ..." okuyabilirsin.`
  },
  // ═══ EK BİLGİLER ═══
  {
    id: 'ilk_inen_sure',
    question: 'İlk inen sure hangisidir?',
    category: 'kuran',
    keywords: ['ilk', 'inen', 'sure', 'ayet', 'vahiy', 'alak', 'ikra'],
    answer: `İlk inen ayetler **Alak Suresi**'nin ilk 5 ayetidir:

📖 "İkra' bismi rabbikellezî halak. Halakal insâne min alak. İkra' ve rabbükel ekrem. Ellezî alleme bil kalem. Allemel insâne mâ lem ya'lem."

📝 "Yaratan Rabbinin adıyla oku! O, insanı bir alak'tan (asılıp tutunan zigot) yarattı. Oku! Rabbin en büyük kerem sahibidir. O, kalemle öğretendir. İnsana bilmediğini öğretti."

📌 Bu ayetler Hira mağarasında, Ramazan ayında, Hz. Muhammed 40 yaşındayken Cebrail aracılığıyla gelmiştir (610 yılı).`
  },
  {
    id: 'ayet_kürsi',
    question: 'Ayetel Kürsi nedir?',
    category: 'kuran',
    keywords: ['ayetel kürsi', 'ayet', 'bakara', '255', 'koruma', 'dua'],
    answer: `Ayetel Kürsi — Kuran'ın en faziletli ayetlerinden biri (Bakara 255):

🕌 "Allâhü lâ ilâhe illâ hüvel hayyül kayyûm. Lâ te'huzühû sinetüv ve lâ nevm. Lehû mâ fis semâvâti ve mâ fil ard. Men zellezî yeşfeu indehû illâ bi iznih. Ya'lemü mâ beyne eydîhim ve mâ halfehüm. Ve lâ yuhîtûne bi şey'in min ilmihî illâ bi mâ şâ'. Vesia kürsiyyühüs semâvâti vel ard. Ve lâ yeûdühû hıfzuhümâ ve hüvel aliyyül azîm."

📝 "Allah, kendisinden başka ilah olmayan, diri ve kayyumdur. Onu ne uyuklama ne de uyku tutmaz. Göklerde ve yerde ne varsa hepsi O'nundur..."

📌 Hz. Peygamber: "Her namazdan sonra Ayetel Kürsi okuyanı cennete girmekten yalnızca ölüm engeller" (Nesai)`
  },
  {
    id: 'gusul_gerektiren',
    question: 'Hangi durumlarda gusül abdesti almak gerekir?',
    category: 'temizlik',
    keywords: ['gusül', 'gerektirir', 'farz', 'cünüp', 'hayız', 'nifas', 'boy abdesti'],
    answer: `Gusül abdestini farz kılan durumlar:

1️⃣ **Cünüplük** — Cinsel ilişki veya meni gelmesi (uyanıkken veya rüyada)
2️⃣ **Hayız** — Kadınların adet kanamasının sona ermesi
3️⃣ **Nifas** — Doğum sonrası kanamanın sona ermesi
4️⃣ **İslam'a giriş** — Müslüman olan kişinin gusül alması (ihtilaflı, çoğunluk gerekli der)

**Gusülsüz yapılamayan ibadetler:**
❌ Namaz kılmak
❌ Kuran'a dokunmak ve okumak (ezberden)
❌ Kabe'yi tavaf etmek
❌ Camiye girmek (Hanefi'de mekruh, geçilmek hariç)

📌 Cünüp olan kişi yemek yiyebilir, uyuyabilir ama gusül almadan namaz kılamaz.`
  },
  {
    id: 'miras_hukuku',
    question: "İslam'da miras nasıl paylaşılır?",
    category: 'fıkıh',
    keywords: ['miras', 'paylaşım', 'hak', 'hisse', 'varis', 'oğul', 'kız'],
    answer: `İslam miras hukukunun temel ilkeleri (Nisa 11-12):

**Birinci derecede varisler:**
• **Oğul:** Kızın 2 katı pay alır (aile reisliği ve nafaka yükümlülüğü sebebiyle)
• **Kız:** Tek ise malın yarısı, birden fazla ise 2/3
• **Eş (koca):** Çocuk varsa 1/4, yoksa 1/2
• **Eş (kadın):** Çocuk varsa 1/8, yoksa 1/4
• **Anne:** Çocuk varsa 1/6, yoksa 1/3
• **Baba:** Çocuk varsa 1/6

**Önemli kurallar:**
• Vasiyetle en fazla malın 1/3'ü varisler dışına bırakılabilir
• Borçlar ve cenaze masrafları önce ödenir
• Kâtil mirasçı olamaz

📌 Kaynak: Nisa Suresi 11-12-176`
  },
  {
    id: 'nikah_sartlari',
    question: "İslam'da nikahın şartları nelerdir?",
    category: 'fıkıh',
    keywords: ['nikah', 'evlilik', 'şart', 'mehr', 'düğün', 'şahit'],
    answer: `İslam'da nikahın rükünleri ve şartları:

**Rükünleri (olmazsa olmazlar):**
1️⃣ **İcab ve kabul** — Tarafların "kabul ettim" demesi
2️⃣ **İki şahit** — En az iki erkek veya bir erkek iki kadın şahit

**Şartları:**
• Tarafların rızası (zorlama nikahı geçersizdir)
• Kadının mehir hakkı (erkeğin kadına verdiği/vereceği mal)
• Evlenme engeli bulunmaması (akrabalık, süt kardeşliği vb.)
• Kadının iddeti dolmuş olması (önceki evlilikten sonra bekleme süresi)

**Sünnetleri:**
• Hutbe okunması
• İlan edilmesi (gizli nikah mekruh)
• Düğün yemeği (velime)

📌 Hz. Peygamber: "Nikahımı ilan edin ve mescitlerde kıyın" (Tirmizi)`
  },

  // ═══ SİYER ═══
  {
    id: 'peygamber_hayati',
    question: "Hz. Muhammed'in hayatı nasıldı?",
    category: 'siyer',
    keywords: ['peygamber', 'muhammed', 'hayat', 'siyer', 'peygamberimiz', 'resul'],
    answer: `Hz. Muhammed (s.a.v.)'in hayatı kısaca:

**Doğum ve Çocukluk:**
• 571 M. Mekke'de doğdu (Fil Yılı)
• Babası Abdullah doğmadan, annesi Âmine 6 yaşında vefat etti
• Dedesi Abdülmuttalib ve amcası Ebû Tâlib büyüttü
• Sütannesi Halîme'nin yanında çöl hayatı

**Gençlik:**
• "El-Emîn" (güvenilir) lakabıyla tanındı
• 25 yaşında Hz. Hatice ile evlendi
• Hılfu'l-Fudûl (erdemliler paktı) üyesi

**Peygamberlik (610-632):**
• 40 yaşında Hira mağarasında ilk vahiy (İkra!)
• 13 yıl Mekke dönemi — gizli/açık davet, zulüm
• 622'de Medine'ye hicret — İslam devleti kuruldu
• Bedir, Uhud, Hendek savaşları
• 630'da Mekke fethi — genel af ilan etti
• 632'de Veda Haccı ve vefat (63 yaşında)

📌 Kur'an: "Şüphesiz sen yüce bir ahlak üzeresin" (Kalem 4)`
  },
  {
    id: 'mekke_fethi',
    question: "Mekke'nin fethi nasıl gerçekleşti?",
    category: 'siyer',
    keywords: ['mekke', 'fetih', 'feth', 'fethedildi', 'nasıl', 'savaş'],
    answer: `Mekke'nin Fethi (630 M / Hicri 8):

**Sebep:** Hudeybiye Antlaşmasını müşriklerin bozması

**Hazırlık:**
• 10.000 kişilik ordu hazırlandı
• Gizlilik içinde hareket edildi
• Ebû Süfyan Hz. Abbas aracılığıyla Müslüman oldu

**Fetih:**
• 4 koldan şehre girildi
• Neredeyse kansız gerçekleşti (sadece 2-3 çatışma)
• Hz. Peygamber tevazu ile Mekke'ye girdi — başı secde halinde

**Genel Af:**
• "Bugün size kınama yoktur. Gidin, hepiniz serbestsiniz!"
• 13 yıl işkence edenleri affetti
• Kâbe'deki 360 put kırıldı
• Hz. Bilal Kâbe'nin üzerinde ezan okudu

📌 "Hak geldi, batıl zail oldu. Batıl zaten yok olmaya mahkumdur." (İsra 81)`
  },
  {
    id: 'hicret_nedir',
    question: 'Hicret nedir, neden yapıldı?',
    category: 'siyer',
    keywords: ['hicret', 'göç', 'medine', 'mekke', 'neden', 'yesrib'],
    answer: `Hicret — Mekke'den Medine'ye Göç (622 M):

**Neden:**
• Mekke'de 13 yıllık davet, artan işkence ve zulüm
• Müslümanların can güvenliği kalmadı
• Akabe Biatları ile Medineliler Hz. Peygamber'i davet etti

**Süreç:**
• Önce sahabiler birer ikişer göç etti
• Hz. Peygamber ve Hz. Ebû Bekir en son çıktı
• Müşrikler suikast planladı (evini sardılar)
• Hz. Ali yatağına yattı — Hz. Peygamber mucizevî çıkış
• Sevr Mağarası'nda 3 gün saklandılar

**Medine'ye Varış:**
• Kuba'da ilk mescid inşa edildi
• Muazzam bir karşılama yapıldı
• İslam devletinin temelleri atıldı
• Hicri takvimin başlangıcı

📌 "Üzülme, Allah bizimle beraberdir" (Tevbe 40)`
  },
  {
    id: 'veda_hutbesi',
    question: 'Veda Hutbesi nedir, ne söylendi?',
    category: 'siyer',
    keywords: ['veda', 'hutbe', 'hutbesi', 'son', 'arafat', 'hac'],
    answer: `Veda Hutbesi — İnsan Hakları Beyannamesi (632 M):

Hz. Peygamber'in Arafat'ta 100.000+ sahabiye hitabı:

**Ana İlkeler:**
1️⃣ **Can ve mal dokunulmazlığı**: "Canlarınız, mallarınız, namuslarınız dokunulmazdır"
2️⃣ **Eşitlik**: "Arap'ın Arap olmayana üstünlüğü yoktur. Üstünlük ancak takvadadır"
3️⃣ **Cahiliye adetleri**: "Tüm cahiliye adetleri kaldırılmıştır"
4️⃣ **Faiz yasağı**: "Cahiliyedeki tüm faiz alacakları kaldırılmıştır"
5️⃣ **Kadın hakları**: "Kadınlara iyi davranın, onlar sizin yanınızda güçsüzdür"
6️⃣ **Emanet**: "Size iki emanet bırakıyorum: Allah'ın Kitabı ve Sünnetim"
7️⃣ **Kardeşlik**: "Hepiniz Âdem'in çocuklarısınız, Âdem topraktandır"

📌 "Burada bulunanlar bulunmayanlara iletsin. Belki ulaştırılan, işitenden daha iyi anlar."`
  },

  // ═══ TASAVVUF VE AHLAK ═══
  {
    id: 'tasavvuf_nedir',
    question: 'Tasavvuf nedir?',
    category: 'tasavvuf',
    keywords: ['tasavvuf', 'tarikat', 'sufi', 'sufizm', 'zühd', 'ihsan'],
    answer: `Tasavvuf — İslam'ın Manevi Boyutu:

**Tanım:** Kalbi arındırma, nefsi terbiye etme ve Allah'a yakınlaşma ilmi

**Temel Kavramlar:**
• **İhsan**: "Allah'ı görüyormuş gibi ibadet etmek" (Cibril hadisi)
• **Zühd**: Dünyaya bağlanmamak
• **Tevekkül**: Sebeplere sarılıp sonucu Allah'a bırakmak
• **Zikir**: Allah'ı sürekli anmak
• **Murakabe**: Nefsi kontrol altında tutmak

**Önemli Mutasavvıflar:**
• Hasan-ı Basrî (zühd ekolünün öncüsü)
• Cüneyd-i Bağdâdî (Tasavvufun "sultanı")
• Abdülkadir Geylânî (Kadiri tarikatı)
• Mevlânâ Celâleddin Rûmî
• İmam-ı Gazâlî (İhyâu Ulûmi'd-Dîn)
• İmam-ı Rabbânî (Mektubât)

📌 Tasavvuf, şeriata aykırı olamaz. Edep ve ahlak temelidir.`
  },
  {
    id: 'guzel_ahlak',
    question: "İslam'da güzel ahlak nedir?",
    category: 'ahlak',
    keywords: ['ahlak', 'güzel', 'edep', 'adab', 'davranış', 'karakter'],
    answer: `İslam'da Güzel Ahlak:

Hz. Peygamber: "Ben güzel ahlakı tamamlamak için gönderildim" (Muvatta)

**Temel Ahlaki Değerler:**
1️⃣ **Doğruluk (Sıdk)**: Sözde ve davranışta dürüstlük
2️⃣ **Emanet**: Güvenilir olmak
3️⃣ **Adalet**: Hakkı hak sahibine vermek
4️⃣ **Merhamet**: Tüm canlılara şefkat
5️⃣ **Cömertlik**: İhtiyaç sahiplerine vermek
6️⃣ **Sabır**: Zorluklar karşısında dayanmak
7️⃣ **Şükür**: Nimetleri takdir etmek
8️⃣ **Tevazu**: Alçakgönüllülük
9️⃣ **Affetmek**: Kin tutmamak
🔟 **İyilik yapmak (İhsan)**: Herkese iyilikle davranmak

**Kaçınılacak Kötü Huylar:**
• Yalan, gıybet, iftira, kibir, haset, cimrilik, israf

📌 "Kıyamette müminin terazisinde güzel ahlaktan daha ağır bir şey yoktur" (Tirmizi)`
  },

  // ═══ MEZHEP SORULARI ═══
  {
    id: 'mezhep_nedir',
    question: 'Mezhep nedir, neden var?',
    category: 'mezhep',
    keywords: ['mezhep', 'nedir', 'neden', 'hanefi', 'şafii', 'maliki', 'hanbeli'],
    answer: `Mezhep — İslam Hukuk Ekolleri:

**Neden var?**
• Kur'an ve Sünnet'in bazı konuları genel bırakması
• Farklı islam alimlerin farklı anlayışları
• Zamanın ve coğrafyanın getirdiği farklılıklar
• İctihad kapısının açık olması

**4 Büyük Fıkıh Mezhebi:**

1️⃣ **Hanefi** (İmam-ı Azam Ebû Hanife, ö. 767)
   • En geniş alan — kıyas ve istihsan ağırlıklı
   • Türkiye, Balkanlar, Orta Asya, Güney Asya

2️⃣ **Maliki** (İmam Malik, ö. 795)
   • Medine ehlinin ameli + Muvatta
   • Kuzey Afrika, Endülüs

3️⃣ **Şafii** (İmam Şafii, ö. 820)
   • Usul-ü fıkhın kurucusu — er-Risale
   • Mısır, Güneydoğu Asya, Yemen

4️⃣ **Hanbeli** (İmam Ahmed bin Hanbel, ö. 855)
   • Hadise en bağlı mezhep — Müsned
   • Suudi Arabistan, Körfez ülkeleri

📌 Tüm mezhepler hak mezheptir. Aralarındaki farklar rahmet ve zenginliktir.`
  },

  // ═══ İMAN ve AKAİD ═══
  {
    id: 'iman_sartlari',
    question: 'İmanın şartları nelerdir?',
    category: 'iman',
    keywords: ['iman', 'şart', 'amentü', 'inanmak', 'altı', '6'],
    answer: `İmanın 6 Şartı (Âmentü):

1️⃣ **Allah'a İman**
   • Varlığı, birliği, sıfatları
   • 14 sıfat (6 Zâtî + 8 Sübûtî)

2️⃣ **Meleklere İman**
   • Nurdan yaratılmış, emre itaatkâr
   • Cebrail, Mikail, Azrail, İsrafil ve diğerleri

3️⃣ **Kitaplara İman**
   • Tevrat, Zebur, İncil, Kur'an
   • Son kitap Kur'an korunmuştur

4️⃣ **Peygamberlere İman**
   • Hz. Âdem'den Hz. Muhammed'e (124.000 rivayet)
   • Kur'an'da 25 peygamber ismi geçer

5️⃣ **Ahiret Gününe İman**
   • Kıyamet, mahşer, mizan, sırat
   • Cennet ve cehennem

6️⃣ **Kadere İman**
   • Hayrın ve şerrin Allah'tan olduğu
   • Kul kendi iradesini kullanır

📌 "Cibril hadisi": Hz. Cebrail'in Hz. Peygamber'e sorduğu iman sorusu (Müslim)`
  },
  {
    id: 'kader_nedir',
    question: 'Kader nedir, özgür irade var mı?',
    category: 'iman',
    keywords: ['kader', 'kaza', 'irade', 'özgür', 'alınyazısı', 'tevekkül'],
    answer: `Kader ve İrade — İslam'da Anlayış:

**Kader nedir?**
• Allah'ın her şeyi önceden bilmesi (İlm-i İlahi)
• Levh-i Mahfuz'da yazılmış olması
• Allah'ın dilemesi ve yaratması

**Özgür irade var mı?**
• EVET — İnsan "cüz'î irade" sahibidir
• İnsan tercih yapabilir, Allah yaratır
• Bu yüzden sorumlu tutulur
• "Dileyen iman etsin, dileyen inkâr etsin" (Kehf 29)

**Ehl-i Sünnet görüşü (Mâtürîdî/Eş'arî):**
• Cebr (zorlama) yok — insan robot değil
• Allah herkesin ne yapacağını bilir ama zorlamaz
• Bilmek = Zorlamak değildir

**Pratik Yaklaşım:**
1. Sebeplere sarıl (çalış, gayret et)
2. Sonucu Allah'a bırak (tevekkül)
3. Başa gelene sabret
4. Günahı kadere bağlama

📌 "Bağla, sonra tevekkül et" (Tirmizi)`
  },

  // ═══ CENAZE ═══
  {
    id: 'cenaze_namazı',
    question: 'Cenaze namazı nasıl kılınır?',
    category: 'cenaze',
    keywords: ['cenaze', 'namaz', 'ölü', 'ölüm', 'defin', 'nasıl'],
    answer: `Cenaze Namazı — Farz-ı Kifaye:

**Özelliği:** Rükû ve secdesi yoktur, ayakta kılınır.

**Nasıl kılınır:**
1️⃣ **1. Tekbir:** Niyet + Sübhaneke
2️⃣ **2. Tekbir:** Salli-Bârik (salavat)
3️⃣ **3. Tekbir:** Cenaze duası:
   "Allahümmağfir li hayyina ve meyyitina ve şahidina ve ğaibina ve sağirina ve kebirina ve zekerina ve ünsana..."
4️⃣ **4. Tekbir:** "Rabbena atina..." + Selam (sağa-sola)

**Cenaze duasının devamı:**
"Allahümme men ahyeytehu minna feahyihi alel İslam. Ve men teveffeytehu minna feteveffehü alel iman."

**Önemli notlar:**
• Gıyabi cenaze namazı kılınabilir
• Çocuk cenazesinde farklı dua okunur
• Cenaze bekletilmez, acele edilir

📌 "Kim cenaze namazını kılarsa bir kırat ecir alır" (Buhari)`
  },

  // ═══ DUA VE ZİKİR ═══
  {
    id: 'dua_adabi',
    question: 'Dua nasıl yapılır, adabı nedir?',
    category: 'dualar',
    keywords: ['dua', 'nasıl', 'adab', 'etmek', 'istemek', 'kabul'],
    answer: `Dua Adabı — Allah'tan İsteme:

**Duanın Şartları:**
1. **Helal kazanç** — Haram yiyen kişinin duası kabul olmaz
2. **Samimi niyet** — Kalben isteyerek
3. **Güzel zan** — "Allah kabul edecek" inancıyla

**Adabı:**
1️⃣ Abdestli olmak (tercih)
2️⃣ Kıbleye yönelmek
3️⃣ Hamd ve salavatla başlamak
4️⃣ Elleri kaldırmak
5️⃣ İstek konusunda ısrar etmek
6️⃣ "Âmin" demek
7️⃣ Yüze mesh etmek

**Kabul zamanları:**
• Ezan ile kamet arası
• Secdede
• Cuma günü icabet saati
• Seher vakti (sabah namazından önce)
• Ramazan geceleri
• Yolcunun, mazlumun duası
• Oruçlunun iftar anında

📌 "Dua ibadetin özüdür" (Tirmizi)
📌 "Rabbinize yalvararak ve gizlice dua edin" (A'raf 55)`
  },
  {
    id: 'zikirler',
    question: 'Günlük hangi zikirleri okumalıyız?',
    category: 'dualar',
    keywords: ['zikir', 'günlük', 'tesbihat', 'tesbih', 'sübhanallah', 'elhamdülillah'],
    answer: `Günlük Temel Zikirler:

**Namaz Sonrası Tesbihat:**
• 33 kez "Sübhanallah"
• 33 kez "Elhamdülillah"
• 33 kez "Allâhu Ekber"
• 1 kez kelime-i tevhid tamamlar = 100

**Sabah-Akşam Zikirleri:**
• Ayetel Kürsi (1 kez)
• İhlas-Felak-Nas (3'er kez)
• Seyyidü'l-İstiğfar (1 kez)
• "Sübhanallahi ve bi hamdihi" (100 kez)
• "La ilahe illallahu vahdehu la şerike leh..." (10 kez)
• Salavat (10 kez)

**Genel Zikirler:**
• "Estağfirullah" (günde 100 kez)
• "La havle vela kuvvete illa billah" (sıkıntıda)
• "Hasbiyallahu ve ni'mel vekil" (zor zamanda)
• "İnna lillahi ve inna ileyhi raciun" (musibet anında)

📌 "Diliniz her zaman Allah'ın zikriyle ıslak olsun" (Tirmizi)`
  },

  // ═══ GÜNCEL MESELELER ═══
  {
    id: 'faiz_haram',
    question: 'Faiz neden haramdır?',
    category: 'fıkıh',
    keywords: ['faiz', 'riba', 'kredi', 'banka', 'haram', 'neden'],
    answer: `Faiz (Riba) — Kesin Haram:

**Kur'an'da 4 ayrı yerde yasaklanmıştır:**
• Bakara 275-279, Âl-i İmran 130, Nisa 161, Rum 39

**Neden haram?**
1️⃣ **Zulüm**: Zor durumdaki insanı sömürür
2️⃣ **Adaletsizlik**: Risk paylaşılmaz, hep borçlu kaybeder
3️⃣ **Tembellik**: Emeksiz kazanç, üretim teşvik edilmez
4️⃣ **Sınıf farkı**: Zengin daha zengin, fakir daha fakir olur
5️⃣ **Sosyal çürüme**: Toplumsal dayanışma zayıflar

**Hz. Peygamber'in uyarısı:**
"Faiz yiyeni, yedireni, yazdıranı ve şahitlerini Allah lanetlemiştir" (Müslim)

**Alternatifler:**
• Karz-ı hasen (faizsiz borç)
• Katılım bankacılığı
• Mudaraba, müşareke (ortaklık)
• Tekafül (İslami sigorta)

📌 "Allah faizi mahveder, sadakaları ise bereketlendirir" (Bakara 276)`
  },
  {
    id: 'helal_gida',
    question: 'Helal gıda nedir, nelere dikkat etmeliyiz?',
    category: 'fıkıh',
    keywords: ['helal', 'haram', 'gıda', 'yemek', 'domuz', 'jelatin', 'et'],
    answer: `Helal Gıda — İslami Beslenme:

**Kesin Haram Gıdalar:**
🚫 Domuz eti ve tüm ürünleri (jelatin dahil)
🚫 Ölü hayvan (meyte — boğulmuş, düşmüş)
🚫 Kan
🚫 Allah'tan başkası adına kesilen
🚫 Alkollü içecekler

**Helal Etler:**
✅ Sığır, koyun, keçi, deve, tavşan, geyik
✅ Tavuk, hindi, kaz, bıldırcın
✅ Balık (Hanefi: sadece balık, Şafii: tüm deniz ürünleri)

**Dikkat Edilecekler:**
• Besmele ile kesim (makine kesimde ihtilaf var)
• E-kodları kontrol: E120 (böcek), E441 (domuz jelatin)
• Peynirdeki maya kaynağı
• Şeker ve ilaçlardaki alkol
• Helal sertifikası

📌 "Ey insanlar! Yeryüzündeki helal ve temiz şeylerden yiyin" (Bakara 168)`
  },

  // ═══ TEYEMMÜM ═══
  {
    id: 'teyemmum_nasil',
    question: 'Teyemmüm nasıl alınır?',
    category: 'temizlik',
    keywords: ['teyemmüm', 'toprak', 'su yok', 'mesh', 'nasıl'],
    answer: `Teyemmüm — su bulunamadığında veya kullanılamadığında abdest yerine geçer:

1️⃣ **Niyet et** — Abdest veya gusül yerine niyet et.
2️⃣ **Besmele çek**
3️⃣ İki avcu temiz toprağa/taşa vur, yüzünü mesh et.
4️⃣ Tekrar iki avcu toprağa vur, sağ ve sol kolunu dirseklere kadar mesh et.

**Ne zaman alınır?**
• Su bulunmadığında
• Su kullanınca hastalık riski olduğunda
• Suyun mesafesi 1 milden fazla olduğunda
• Vakit daraldığında (ihtilaf var)

📌 "Eğer su bulamazsanız temiz toprakla teyemmüm ediniz" (Mâide 6)`
  },

  // ═══ CUMA NAMAZI ═══
  {
    id: 'cuma_namazi',
    question: 'Cuma namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['cuma', 'cuma namazı', 'hutbe', 'kılmak'],
    answer: `Cuma Namazı — haftanın en faziletli namazı:

**Şartları:**
• Erkek, hür, mukim, sağlıklı Müslümana farzdır
• Kadınlar kılabilir ama farz değildir
• Şehir/kasaba içinde cemaatle kılınır

**Kılınışı:**
1️⃣ Cumanın ilk sünneti: 4 rekat (öğle namazı gibi)
2️⃣ Hutbe: İmam minbere çıkar, iki hutbe okur (dinlemek farzdır, konuşulmaz)
3️⃣ Cumanın farzı: 2 rekat (imamla cemaatle)
4️⃣ Cumanın son sünneti: 4 rekat

**Fazileti:**
• "Cuma günü benim üzerime çok salavat getirin" (Ebu Davud)
• Kehf suresi okunması sünnettir
• Cuma gününde duaların kabul olduğu bir saat vardır

📌 Toplam: 4 sünnet + 2 farz + 4 sünnet = 10 rekat`
  },

  // ═══ VİTİR NAMAZI ═══
  {
    id: 'vitir_namazi',
    question: 'Vitir namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['vitir', 'vitr', 'kunut', 'vacip', 'yatsı'],
    answer: `Vitir Namazı — yatsı namazından sonra kılınan vacip namaz:

**Hükmü:** Hanefi'de vacip, diğer mezheplerde sünnet-i müekkede.

**Kılınışı (3 rekat):**
1️⃣ Niyetle başla, iftitah tekbiri al
2️⃣ İlk 2 rekat normal namaz gibi kıl (Fatiha + sure)
3️⃣ 2. rekattan sonra otur, Ettehiyyatü oku
4️⃣ 3. rekatta ayağa kalk, Fatiha + sure oku
5️⃣ Rükûya gitmeden önce "Allahu Ekber" diyerek ellerini kaldır, **Kunut duaları** oku:
   - "Allahümme innâ nesteînüke ve nestagfiruke..."
   - "Allahümme iyyâke na'büdü..."
6️⃣ Rükû, secde, son oturuş, selam

📌 Ramazanda cemaatle teravih namazından sonra kılınır.`
  },

  // ═══ TERAVİH NAMAZI ═══
  {
    id: 'teravih_namazi',
    question: 'Teravih namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['teravih', 'ramazan', 'taravih', 'gece namazı'],
    answer: `Teravih Namazı — Ramazan gecelerinin özel ibadeti:

**Hükmü:** Sünnet-i müekkede (kadın-erkek herkese)
**Vakti:** Yatsı namazından sonra, vitirden önce

**Kılınışı:**
• 20 rekat (Hanefi ve Şafii) veya 8 rekat (bazı rivayetlere göre)
• 2 rekatta bir selam verilir (toplam 10 selam)
• Her 4 rekattan sonra kısa bir ara verilir ("terviha")
• Cemaatle veya tek başına kılınabilir

**Her rekatta okunacaklar:**
- Fatiha + herhangi bir sure/ayet

**Fazileti:**
"Kim inanarak ve sevabını Allah'tan bekleyerek Ramazan gecelerini ibadetle geçirirse geçmiş günahları bağışlanır." (Buhari, Müslim)

📌 Hz. Ömer (r.a.) döneminde 20 rekat olarak cemaatle kılınması yerleşmiştir.`
  },

  // ═══ CENAZE NAMAZI ═══
  {
    id: 'cenaze_namazi',
    question: 'Cenaze namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['cenaze', 'ölü', 'defin', 'namaz', 'tekbir'],
    answer: `Cenaze Namazı — farz-ı kifaye olan namaz:

**Hükmü:** Farz-ı kifaye (bir grup kılarsa diğerlerinden düşer)

**Kılınışı (4 tekbir, rükû ve secde yok):**
1️⃣ **1. Tekbir:** "Allahu Ekber" — Sübhaneke oku (sonuna "ve celle senâüke" eklenir)
2️⃣ **2. Tekbir:** "Allahu Ekber" — Salli-Bârik duaları oku
3️⃣ **3. Tekbir:** "Allahu Ekber" — Cenaze duası oku:
   "Allahümmagfir li hayyinâ ve meyyitinâ..."
4️⃣ **4. Tekbir:** "Allahu Ekber" — Sağa-sola selam ver

**Cenaze duası:**
"Allah'ım! Dirimizi, ölümüzü, burada olanı, olmayanı, küçüğümüzü, büyüğümüzü, erkeklerimizi, kadınlarımızı bağışla..."

📌 "Kim cenaze namazını kılarsa bir kırat sevab alır. Kim defnine kadar kalırsa iki kırat alır." (Buhari)`
  },

  // ═══ SEHIV SECDESİ ═══
  {
    id: 'sehiv_secdesi',
    question: 'Sehiv secdesi ne zaman yapılır?',
    category: 'namaz',
    keywords: ['sehiv', 'yanılma', 'secde', 'hata', 'unuttum'],
    answer: `Sehiv Secdesi — namazda yapılan hata/yanılma durumunda:

**Ne zaman gerekir?**
• Farz bir şeyi **geciktirme** (Fatiha'yı unutup zamm-ı sure okuyunca hatırlama)
• Vacip bir şeyi **terk etme** (Fatiha okumayı veya son oturuşta tehiyyatı unutma)
• Rekat sayısında **şüphe** (3 mü 4 mü kıldım?)
• Son oturışta **fazla bekleme**

**Nasıl yapılır?**
1️⃣ Son oturışta Ettehiyyatü'yü oku
2️⃣ Sağa selam ver
3️⃣ "Allahu Ekber" diyerek secdeye git → "Sübhane Rabbiyel A'lâ" (3 kez)
4️⃣ Otur → tekrar secde → otur
5️⃣ Ettehiyyatü + Salli-Bârik + Rabbena dualarını oku
6️⃣ İki tarafa selam ver

📌 "Sehiv secdesi, şeytanın burnunu yere sürmesidir" (Müslim)`
  },

  // ═══ İSLAM'IN BEŞ ŞARTI ═══
  {
    id: 'islamn_5_sarti',
    question: 'İslam\'ın beş şartı nelerdir?',
    category: 'iman',
    keywords: ['islam', 'beş şart', 'şart', 'iman', 'rükün', 'erkân'],
    answer: `İslam'ın 5 Şartı (Erkân-ı İslam):

1️⃣ **Kelime-i Şehadet** — "Eşhedü en lâ ilâhe illallah ve eşhedü enne Muhammeden abdühü ve resûlüh"
   Allah'tan başka ilah olmadığına ve Hz. Muhammed'in O'nun kulu ve elçisi olduğuna şehadet etmek.

2️⃣ **Namaz** — Günde 5 vakit namaz kılmak (farz)
   "Namaz dinin direğidir" (Tirmizi)

3️⃣ **Oruç** — Ramazan ayında oruç tutmak (farz)
   Fecirden güneş batışına kadar yeme-içme ve cinsel ilişkiden uzak durmak.

4️⃣ **Zekat** — Malın kırkta birini (nisab miktarına ulaşınca) ihtiyaç sahiplerine vermek (farz)

5️⃣ **Hac** — Ömürde bir kez, gücü yeten Müslümanın Kâbe'yi ziyaret etmesi (farz)

📌 "İslam beş şey üzerine bina edilmiştir..." (Buhari, Müslim — İbn Ömer'den)`
  },

  // ═══ İMANIN 6 ŞARTI ═══
  {
    id: 'imanin_6_sarti',
    question: 'İmanın altı şartı nelerdir?',
    category: 'iman',
    keywords: ['iman', 'altı', 'şart', 'amentü', '6 şart'],
    answer: `İmanın 6 Şartı (Amentü):

1️⃣ **Allah'a iman** — Tek Allah'ın varlığına ve birliğine inanmak. O'nun sıfatlarını bilmek.

2️⃣ **Meleklere iman** — Nurdan yaratılmış, günah işlemeyen varlıklar.
   Cebrail, Mikâil, İsrâfil, Azrâil ve diğer melekler.

3️⃣ **Kitaplara iman** — Allah'ın indirdiği 4 büyük kitap ve suhuflar:
   Tevrat, Zebur, İncil, Kur'an-ı Kerim (tahrif edilmemiş haliyle).

4️⃣ **Peygamberlere iman** — Hz. Âdem'den Hz. Muhammed'e 124.000 peygamber.

5️⃣ **Ahiret gününe iman** — Kıyamet, mahşer, hesap, cennet ve cehennemin varlığına inanmak.

6️⃣ **Kadere iman** — Hayır ve şerrin Allah'tan olduğuna inanmak. Kul irade sahibidir.

📌 "İman; Allah'a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe, kadere inanmandır" (Müslim — Cibril hadisi)`
  },

  // ═══ ALLAH'IN SIFATLARI ═══
  {
    id: 'allahin_sifatlari',
    question: 'Allah\'ın sıfatları nelerdir?',
    category: 'akaid',
    keywords: ['allah', 'sıfat', 'zati', 'subuti', 'esma', 'özellik'],
    answer: `Allah'ın Sıfatları:

**Zâtî Sıfatlar (6):**
1. **Vücûd** — Var olmak
2. **Kıdem** — Öncesinin olmaması (ezelî)
3. **Bekâ** — Sonunun olmaması (ebedî)
4. **Vahdâniyet** — Bir olmak, eşi benzeri olmamak
5. **Muhâlefetün lil-havâdis** — Yaratılmışlara benzememek
6. **Kıyâm bi-nefsihî** — Varlığı kendindendir, hiçbir şeye muhtaç değil

**Subûtî Sıfatlar (8):**
1. **Hayat** — Diri olmak
2. **İlim** — Bilmek (her şeyi bilir)
3. **Semi** — İşitmek (her şeyi işitir)
4. **Basar** — Görmek (her şeyi görür)
5. **İrâde** — Dilemek
6. **Kudret** — Güç yetirmek
7. **Kelâm** — Söylemek (konuşmak)
8. **Tekvîn** — Yaratmak

📌 "O'nun benzeri hiçbir şey yoktur" (Şûrâ 11)`
  },

  // ═══ BÜYÜK GÜNAHLAR ═══
  {
    id: 'buyuk_gunahlar',
    question: 'Büyük günahlar nelerdir?',
    category: 'ahlak',
    keywords: ['büyük günah', 'kebâir', 'günah', 'haram'],
    answer: `Büyük Günahlar (Kebâir):

Hadislerde açıkça belirtilen büyük günahlar:

1. **Şirk** — Allah'a ortak koşmak (en büyük günah)
2. **Adam öldürmek** — Haksız yere can almak
3. **Zina** — Evlilik dışı ilişki
4. **Faiz yemek** — Riba
5. **Yetim malı yemek**
6. **Savaştan kaçmak**
7. **Namuslu kadına iftira** (kazf)
8. **Sihir/büyü yapmak**
9. **Anne-babaya isyan** (ukûk-i vâlideyn)
10. **Yalancı şahitlik**
11. **İçki içmek**
12. **Kumar oynamak**
13. **Hırsızlık**
14. **Gıybet** (arkadan konuşma)
15. **Kibirlenme**

📌 "Yedi helak edici günahtan sakının..." (Buhari, Müslim)
⚠️ Büyük günahlardan tövbe ile dönülür. Allah Gafûr ve Rahîm'dir.`
  },

  // ═══ TÖVBE ═══
  {
    id: 'tovbe_nasil',
    question: 'Tövbe nasıl yapılır?',
    category: 'ahlak',
    keywords: ['tövbe', 'tevbe', 'istiğfar', 'pişmanlık', 'af', 'günah'],
    answer: `Tövbe — Günahtan dönüş:

**Tövbenin Şartları (Nasûh Tövbe):**
1. **Pişmanlık duymak** — Yaptığı günahtan kalben üzülmek
2. **Günahı hemen terk etmek** — O an bırakmak
3. **Bir daha yapmamaya azmetmek** — Kararlı olmak
4. **Kul hakkı varsa iade etmek** — Hakkı sahibine vermek

**Tövbe duaları:**
🤲 "Estağfirullâhe'l-azîm ellezî lâ ilâhe illâ hüve'l-Hayyü'l-Kayyûme ve etûbü ileyh"
🤲 "Rabbigfir lî ve tüb aleyye inneke ente't-Tevvâbu'r-Rahîm"

**Seyyidü'l-İstiğfar:**
"Allahümme ente Rabbî, lâ ilâhe illâ ente, halaktenî ve ene abdüke..."

📌 "Ey iman edenler! Allah'a nasuh bir tövbe ile tövbe edin" (Tahrîm 8)
📌 "Günahından tövbe eden, hiç günah işlememiş gibidir" (İbn Mâce)`
  },

  // ═══ SADAKA VE HAYIR ═══
  {
    id: 'sadaka_hayir',
    question: 'Sadaka ve hayır nedir, nasıl yapılır?',
    category: 'ibadet',
    keywords: ['sadaka', 'hayır', 'infak', 'bağış', 'yardım'],
    answer: `Sadaka — Allah rızası için yapılan her iyilik:

**Sadaka Çeşitleri:**
• **Mal sadakası** — Para, yiyecek, giyecek vermek
• **Sadaka-i câriye** — Sürekli sevap kazandıran (cami, çeşme, okul yaptırmak)
• **Gülümsemek** — "Kardeşine gülümsemen sadakadır" (Tirmizi)
• **Güzel söz söylemek**
• **İyiliği emretmek, kötülükten sakındırmak**
• **Yoldan eziyet veren şeyi kaldırmak**

**Fazileti:**
📌 "Sadaka, güneşli günde eriyen buz gibi günahları eritir" (Hadis)
📌 "Mallarını Allah yolunda harcayanların durumu, yedi başak veren bir taneye benzer" (Bakara 261)

**Adabı:**
• Gizli vermek daha faziletlidir
• Başa kakmamak, incitmemek
• Helal kazançtan vermek
• Sağ elin verdiğini sol el bilmesin (Buhari)`
  },

  // ═══ HAC ═══
  {
    id: 'hac_nasil',
    question: 'Hac nasıl yapılır?',
    category: 'hac',
    keywords: ['hac', 'kabe', 'arafat', 'ihram', 'tavaf', 'sa\'y'],
    answer: `Hac — İslam'ın 5. şartı, ömürde bir kez farzdır:

**Haccın Farzları:**
1. **İhram** — Mikatta ihrama girmek, niyet etmek
2. **Arafat vakfesi** — 9 Zilhicce'de Arafat'ta bulunmak
3. **Ziyaret tavafı** — Kâbe'yi 7 kez tavaf etmek

**Haccın Vacipleri:**
• Say (Safa-Merve arası 7 kez)
• Müzdelife vakfesi
• Şeytan taşlama (Cemerat)
• Tıraş olmak
• Vedâ tavafı

**Sıralama (Kısa):**
📅 8 Zilhicce: Mina'ya çıkış
📅 9 Zilhicce: Arafat vakfesi → akşam Müzdelife
📅 10 Zilhicce: Cemerat → Kurban → Tıraş → Ziyaret tavafı
📅 11-12-13 Zilhicce: Mina'da kalma, taşlama

📌 "Haccı ve umreyi Allah için tamamlayın" (Bakara 196)`
  },

  // ═══ UMRE ═══
  {
    id: 'umre_nasil',
    question: 'Umre nasıl yapılır?',
    category: 'hac',
    keywords: ['umre', 'kabe', 'tavaf', 'ihram', 'mikat'],
    answer: `Umre — Hac mevsimi dışında yapılabilen ibadet:

**Hükmü:** Hanefi'de sünnet-i müekkede, Şafii'de vacip.

**Umrenin Yapılışı:**
1️⃣ **İhram** — Mikatta ihrama gir, niyet et, telbiye getir:
   "Lebbeyk Allahümme lebbeyk, lebbeyke lâ şerîke leke lebbeyk..."
2️⃣ **Tavaf** — Hacer-i Esved hizasından başlayarak Kâbe'yi 7 kez dön
   • İlk 3 turda erkekler hızlı yürür (remel)
3️⃣ **Sa'y** — Safa tepesinden başlayarak Merve'ye 7 kez git-gel
4️⃣ **Tıraş** — Erkekler saçı kazır veya kısaltır, kadınlar uçlarından keser
5️⃣ **İhramdan çık**

📌 "Bir umre diğer umreye kadar olan günahlara kefarettir" (Buhari, Müslim)`
  },

  // ═══ FİTRE ═══
  {
    id: 'fitre_nedir',
    question: 'Fitre nedir, kimlere verilir?',
    category: 'zekat',
    keywords: ['fitre', 'sadaka-i fıtır', 'ramazan', 'bayram'],
    answer: `Fitre (Sadaka-i Fıtır):

**Nedir?** Ramazan bayramından önce verilmesi vacip olan sadaka.

**Kimlere farzdır?** Temel ihtiyaçları dışında nisab miktarı mala sahip her Müslümana.

**Ne kadar?** Kişi başına (aile reisi tüm bakmakla yükümlü olduğu kişiler için):
• Buğday: Yarım sa' (~1460 gr)
• Arpa: Bir sa' (~2920 gr)
• Hurma/Kuru üzüm: Bir sa'
• Günümüzde: Diyanet her yıl fitre miktarını belirler

**Kimlere verilir?** Zekat verilebilecek 8 sınıfa:
Fakirler, miskinler, borçlular, yolda kalmışlar...

**Ne zaman?** Bayram namazından önce verilmesi sünnettir. Ramazan içinde de verilebilir.

📌 "Rasûlullah (s.a.v.) Ramazan orucunun fitresini farz kıldı" (Buhari, Müslim)`
  },

  // ═══ ZEKAT ═══
  {
    id: 'zekat_nasil',
    question: 'Zekat nasıl verilir, kimlere verilir?',
    category: 'zekat',
    keywords: ['zekat', 'zekât', 'nisab', 'vermek', 'kimlere'],
    answer: `Zekat — İslam'ın 4. şartı:

**Kimlere farzdır?**
• Akıl, baliğ, hür Müslüman
• Nisab miktarı malı olan
• Üzerinden 1 yıl (havl) geçen

**Nisab miktarı:**
• Altın: 80.18 gram (20 miskal)
• Gümüş: 561.2 gram (200 dirhem)
• Para: Altın nisabının karşılığı TL

**Oran:** Malın %2.5'i (kırkta biri)

**Kimlere verilir? (8 sınıf — Tevbe 60):**
1. Fakirler 2. Miskinler 3. Zekat toplayıcıları
4. Müellefe-i kulûb 5. Köle azadı 6. Borçlular
7. Fi sebilillah 8. Yolda kalmışlar

**Kimlere verilmez?**
❌ Anne-baba, eş, çocuklar (nafakası size ait olan)
❌ Gayrimüslimler (Hanefi'de)
❌ Zenginlere

📌 "Onların mallarından sadaka (zekat) al ki onları temizlesin" (Tevbe 103)`
  },

  // ═══ KURBAN ═══
  {
    id: 'kurban_nasil',
    question: 'Kurban nasıl kesilir, kimlere vaciptir?',
    category: 'ibadet',
    keywords: ['kurban', 'bayram', 'kesmek', 'vacip', 'adak', 'et'],
    answer: `Kurban — Zilhicce'nin 10-12. günlerinde ibadet:

**Hükmü:** Hanefi'de vacip, diğer mezheplerde sünnet-i müekkede.

**Kimlere vacip?**
Akıl, baliğ, mukim, nisab miktarı mala sahip Müslümana.

**Kurban olacak hayvan şartları:**
• Koyun/keçi: 1 yaşını doldurmuş (1 kişi)
• Sığır: 2 yaşını doldurmuş (7 kişiye kadar)
• Deve: 5 yaşını doldurmuş (7 kişiye kadar)
• Sağlıklı olmalı (kör, topal, hasta, zayıf olmamalı)

**Kesim vakti:** Bayram namazından sonra, 3. günün akşamına kadar.

**Et dağıtımı (müstehap):**
• 1/3 aileye
• 1/3 akraba ve komşulara
• 1/3 fakirlere

📌 "Biz sana Kevser'i verdik. Şimdi sen Rabbin için namaz kıl ve kurban kes" (Kevser 1-2)`
  },

  // ═══ MEVLİD KANDİLİ ═══
  {
    id: 'kandil_geceleri',
    question: 'Kandil geceleri nelerdir?',
    category: 'ibadet',
    keywords: ['kandil', 'mevlid', 'regaib', 'miraç', 'beraat', 'kadir'],
    answer: `Kandil Geceleri — İslam'daki mübarek geceler:

🌙 **Mevlid Kandili** — Rebiülevvel ayının 12. gecesi
Hz. Muhammed'in (s.a.v.) doğum gecesi. Salavat, Kur'an, dua ile ihya edilir.

🌙 **Regaib Kandili** — Recep ayının ilk Cuma gecesi
Rahmet ve bereket gecesi. Nafile namaz ve dua.

🌙 **Miraç Kandili** — Recep ayının 27. gecesi
Hz. Peygamber'in göğe yolculuğu, 5 vakit namazın farz kılınması.

🌙 **Berat Kandili** — Şaban ayının 15. gecesi
Günahların affedilmesi, rızıkların takdir edilmesi.

🌙 **Kadir Gecesi** — Ramazan'ın son 10 gününde (muhtemelen 27. gece)
"Bin aydan hayırlı" (Kadr Suresi). Yılın en faziletli gecesi.

📌 Bu gecelerde yapılacaklar: Kur'an okumak, nafile namaz, tövbe, dua, sadaka vermek.`
  },

  // ═══ PEYGAMBERLER ═══
  {
    id: 'peygamberler_kimler',
    question: 'Kuran\'da geçen peygamberler kimlerdir?',
    category: 'iman',
    keywords: ['peygamber', 'nebi', 'resul', 'kuran', 'isim'],
    answer: `Kur'an'da İsmi Geçen 25 Peygamber:

1. Hz. Âdem 2. Hz. İdrîs 3. Hz. Nûh 4. Hz. Hûd
5. Hz. Sâlih 6. Hz. İbrâhîm 7. Hz. Lût 8. Hz. İsmâîl
9. Hz. İshâk 10. Hz. Yâkûb 11. Hz. Yûsuf 12. Hz. Eyyûb
13. Hz. Şuayb 14. Hz. Mûsâ 15. Hz. Hârûn 16. Hz. Dâvûd
17. Hz. Süleymân 18. Hz. İlyâs 19. Hz. Elyesa 20. Hz. Yûnus
21. Hz. Zekeriyyâ 22. Hz. Yahyâ 23. Hz. Îsâ 24. Hz. Zülkifl
25. Hz. Muhammed (s.a.v.) — Son peygamber

**"Ülü'l-Azm" (en sabırlı 5 peygamber):**
Hz. Nûh, Hz. İbrâhîm, Hz. Mûsâ, Hz. Îsâ, Hz. Muhammed

📌 Toplam peygamber sayısı: 124.000 (rivayet). Kur'an'da sadece 25'i isimle zikredilmiştir.
📌 "Biz senden önce de peygamberler gönderdik; onlardan sana anlattıklarımız da var, anlatmadıklarımız da" (Mü'min 78)`
  },

  // ═══ MEZHEP ═══
  {
    id: 'dort_mezhep',
    question: 'Dört büyük mezhep nelerdir?',
    category: 'fıkıh',
    keywords: ['mezhep', 'hanefi', 'şafii', 'maliki', 'hanbeli', 'dört'],
    answer: `Dört Büyük Fıkıh Mezhebi:

1️⃣ **Hanefi Mezhebi** — İmam Âzam Ebû Hanîfe (699-767)
   • En yaygın mezhep (Türkiye, Balkanlar, Orta Asya, Güney Asya)
   • Kıyâs ve re'ye en çok yer veren mezhep
   • Kolaylık ilkesine önem verir

2️⃣ **Mâlikî Mezhebi** — İmam Mâlik bin Enes (711-795)
   • Kuzey ve Batı Afrika, Endülüs
   • Medine halkının uygulamasına (amel-i ehl-i Medine) önem verir
   • Maslahat-ı mürsele ilkesini kullanır

3️⃣ **Şâfiî Mezhebi** — İmam Muhammed bin İdrîs eş-Şâfiî (767-820)
   • Mısır, Doğu Afrika, Güneydoğu Asya, Yemen
   • Hadise en çok önem veren mezhep
   • Usûl-i fıkıh ilminin kurucusu

4️⃣ **Hanbelî Mezhebi** — İmam Ahmed bin Hanbel (780-855)
   • Suudi Arabistan, Körfez ülkeleri
   • Kur'an ve Sünnete en sıkı bağlı kalan mezhep
   • Kıyas'ı en az kullanan mezhep

📌 Dört mezhep de Ehl-i Sünnet'tir ve hepsi haktır. Aralarındaki farklar teferruattadır.`
  },

  // ═══ EHL-İ SÜNNET ═══
  {
    id: 'ehli_sunnet',
    question: 'Ehl-i Sünnet ne demektir?',
    category: 'akaid',
    keywords: ['ehli sünnet', 'ehl-i sünnet', 'sünni', 'akaid', 'mezhep'],
    answer: `Ehl-i Sünnet ve'l-Cemaat:

**Tanım:** Hz. Peygamber'in sünneti ve sahabe cemaatinin yolunu takip eden ana İslam akımı.

**İnanç (Akaid) Mezhepleri:**
1. **Mâtürîdiyye** — İmam Mâtürîdî (Semerkand, ö.944)
   Akıl ve nakli dengeli kullanır. Türkiye ve Orta Asya'da yaygın.
2. **Eş'ariyye** — İmam Eş'arî (Basra, ö.936)
   Nakilden hareketle akıl kullanır. Arap dünyası ve Kuzey Afrika'da yaygın.

**Temel İlkeleri:**
✅ Kur'an ve Sünnet asıl kaynaktır
✅ Sahabe hepsine hürmet edilir (Hz. Ebubekir > Ömer > Osman > Ali sıralaması)
✅ 4 mezhep kabul edilir
✅ Kader, Allah'tandır ama kul sorumludur
✅ Büyük günah kişiyi imandan çıkarmaz
✅ Bid'at-ı seyyieden sakınılır

📌 Müslümanların yaklaşık %85-90'ı Ehl-i Sünnet'e mensuptur.`
  },

  // ═══ TASAVVUF ═══
  {
    id: 'tasavvuf_nedir',
    question: 'Tasavvuf nedir?',
    category: 'tasavvuf',
    keywords: ['tasavvuf', 'sufi', 'tarikat', 'zikir', 'nefis'],
    answer: `Tasavvuf — İslam'ın manevî boyutu:

**Tanım:** Nefsi terbiye ederek kalbi arındırma, Allah'a yakınlaşma ilmi. "İhsan" kavramına dayanır:
"Allah'ı görüyormuşsun gibi ibadet etmen..." (Cibril Hadisi)

**Temel Kavramlar:**
• **Zikir** — Allah'ı sürekli anmak
• **Nefis tezkiyesi** — İçsel arınma
• **Seyr-i sülûk** — Manevî yolculuk
• **Fena fillâh** — Benliği Allah'ta yok etme
• **Mürşid** — Yol gösteren rehber

**Nefsin mertebeleri:**
1. Nefs-i Emmâre (kötülüğü emreden)
2. Nefs-i Levvâme (kendini kınayan)
3. Nefs-i Mülhime (ilham alan)
4. Nefs-i Mutmainne (huzura eren)
5. Nefs-i Râzıye (razı olan)
6. Nefs-i Marzıyye (razı olunan)
7. Nefs-i Kâmile/Sâfiye (olgunlaşmış)

**Önemli mutasavvıflar:** Hasan-ı Basrî, Cüneyd-i Bağdâdî, İmam Gazâlî, Mevlânâ, Yûnus Emre, Abdülkâdir Geylânî, İbn Arabî.

📌 "Allah'ı çokça zikredin ki felâha eresiniz" (Cuma 10)`
  },

  // ═══ İSTİĞFAR ═══
  {
    id: 'istigfar_duasi',
    question: 'İstiğfar duası nedir?',
    category: 'dua',
    keywords: ['istiğfar', 'estağfirullah', 'af', 'tövbe', 'günah'],
    answer: `İstiğfar — Allah'tan bağışlanma dileme:

**Basit form:**
🤲 "Estağfirullah" (Allah'tan bağışlanma dilerim)
🤲 "Estağfirullâhe'l-azîm" (Yüce Allah'tan bağışlanma dilerim)
🤲 "Estağfirullâhe'l-azîm ellezî lâ ilâhe illâ hüve'l-Hayyü'l-Kayyûme ve etûbü ileyh"

**Seyyidü'l-İstiğfar (istiğfarın efendisi):**
🤲 "Allahümme ente Rabbî, lâ ilâhe illâ ente, halaktenî ve ene abdüke, ve ene alâ ahdike ve va'dike meste'tatü, eûzü bike min şerri mâ sana'tü, ebûu leke bi ni'metike aleyye ve ebûu bi zenbî, fağfir lî, feinnehû lâ yağfiru'z-zünûbe illâ ente."

**Fazileti:**
• Günde 100 kez söyleyen günahları deniz köpüğü kadar olsa bile bağışlanır (Buhari)
• Seyyidü'l-İstiğfar'ı sabah okuyan ve o gün ölürse cennetliktir (Buhari)

📌 "Rabbinden bağışlanma dile. Çünkü O çok bağışlayandır" (Nûh 10)`
  },

  // ═══ SABAH AKŞAM ZİKİRLERİ ═══
  {
    id: 'sabah_aksam_zikir',
    question: 'Sabah akşam okunacak dualar nelerdir?',
    category: 'dua',
    keywords: ['sabah', 'akşam', 'zikir', 'günlük', 'ezkar', 'vird'],
    answer: `Sabah-Akşam Okunacak Dualar (Ezkâr):

🌅 **Sabah (fecirden güneş doğana kadar) ve 🌇 Akşam (ikindiden güneş batana kadar):**

1. **Âyetü'l-Kürsî** — Bakara 255 (1 kez)
2. **İhlâs, Felak, Nâs sureleri** — Her biri 3'er kez
3. **"Sübhânallah"** — 33 kez
4. **"Elhamdülillah"** — 33 kez
5. **"Allahu Ekber"** — 33 kez (veya 34)
6. **"Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü'l-mülkü ve lehü'l-hamdü ve hüve alâ külli şey'in kadîr"** — 1 kez
7. **Seyyidü'l-İstiğfar** — 1 kez
8. **"Bismillâhillezî lâ yedurru ma'asmihi şey'ün fi'l-ardi ve lâ fi's-semâi ve hüve's-Semîu'l-Alîm"** — 3 kez
9. **"Radîtü billâhi Rabben ve bil-İslâmi dînen ve bi Muhammedin sallallâhu aleyhi ve selleme nebiyyen"** — 3 kez
10. **Hz. Peygamber'e salavat** — 10 kez

📌 Bu zikirleri okuyan korunma altına alınır (Buhari, Müslim, Tirmizi)`
  },

  // ═══ KUR'AN OKUMA ADABI ═══
  {
    id: 'kuran_okuma_adabi',
    question: 'Kuran okuma adabı nedir?',
    category: 'ibadet',
    keywords: ['kuran', 'okuma', 'adab', 'tilavet', 'euzü', 'besmele'],
    answer: `Kur'an-ı Kerim Okuma Adabı:

**Başlamadan önce:**
✅ Abdestli olmak (farz değil ama sünnettir)
✅ Kıbleye dönmek
✅ "Eûzü billâhi mine'ş-şeytâni'r-racîm" demek
✅ "Bismillâhirrahmânirrahîm" demek

**Okurken:**
✅ Tertîl ile (yavaş, güzel, tecvidli) okumak
✅ Sesli okumak daha faziletli (başkasını rahatsız etmiyorsa)
✅ Secde ayetlerinde tilavet secdesi yapmak (Hanefi'de vacip)
✅ Huşu ve tefekkürle okumak

**Tilavet secdesi gereken sure sayısı:** 14 yerde secde ayeti vardır

**Hatim duası:** Kur'an'ı baştan sona okuyunca hatim duası yapılır.

**Fazileti:**
📌 "Kim Kur'an'dan bir harf okursa ona bir hasene vardır, her hasene on misliyle katlanır" (Tirmizi)
📌 "Kur'an okuyan ve onunla amel eden kimseye 'Oku ve yüksel' denilir" (Ebu Davud)

⚠️ Not: Mushafa (Kur'an'a) abdestsiz dokunmak Hanefi ve Şafii'de caiz değildir.`
  },

  // ═══ AYET-EL KÜRSİ ═══
  {
    id: 'ayetel_kursi',
    question: 'Ayetel Kürsi nedir, fazileti nedir?',
    category: 'kuran',
    keywords: ['ayetel kürsi', 'bakara', '255', 'koruma', 'fazilet'],
    answer: `Âyetü'l-Kürsî — Bakara Suresi 255. ayet:

🕌 "Allâhü lâ ilâhe illâ hüve'l-Hayyü'l-Kayyûm. Lâ te'huzühû sinetün velâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard. Men zellezî yeşfeu indehû illâ bi iznihî. Ya'lemu mâ beyne eydîhim ve mâ halfehüm. Ve lâ yuhîtûne bi şey'in min ilmihî illâ bimâ şâe. Vesia kürsiyyühüs-semâvâti vel-ard. Ve lâ yeûdühû hıfzuhumâ ve hüvel-Aliyyü'l-Azîm."

📝 "Allah, O'ndan başka ilâh yoktur. O, Hayy ve Kayyûm'dur. O'nu ne uyuklama ne de uyku tutar. Göklerde ve yerde ne varsa O'nundur..."

**Fazileti:**
✨ "Kur'an'ın en büyük ayetidir" (Müslim)
✨ Yatmadan önce okuyan sabaha kadar Allah'ın koruması altındadır (Buhari)
✨ Her farz namazdan sonra okuyan cennete girer (Nesai)
✨ Nazar, kötülük ve şeytana karşı koruma

📌 Sabah, akşam ve yatmadan önce okunması sünnettir.`
  },

  // ═══ KIYAMET ALAMETLERİ ═══
  {
    id: 'kiyamet_alametleri',
    question: 'Kıyamet alametleri nelerdir?',
    category: 'akaid',
    keywords: ['kıyamet', 'alamet', 'mahşer', 'deccal', 'mehdi', 'son'],
    answer: `Kıyamet Alametleri:

**Küçük Alametler (birçoğu gerçekleşti):**
• İlmin azalması, cehaletin artması
• Emanete hıyanet
• Zinânın yaygınlaşması
• İçkinin yaygınlaşması
• Yüksek binalar yarışı
• Zaman daralması
• Fitne ve savaşların çoğalması
• Adam öldürmelerin artması

**Büyük Alametler (10 büyük alamet):**
1. **Deccal** — büyük fitne çıkaran varlık
2. **Hz. İsa'nın inmesi** — Deccali öldürecek
3. **Ye'cüc ve Me'cüc**
4. **Dâbbetü'l-Arz** — Yerden çıkacak canlı
5. **Güneşin batıdan doğması** — Tövbe kapısı kapanır
6. **Duman (Duhân)**
7. **3 büyük yer çökmesi** (Doğu, Batı, Arap Yarımadası)
8. **Aden'den çıkacak ateş**
9. **Mehdi'nin gelmesi** (bazı hadislerde)
10. **Kur'an'ın kaldırılması**

📌 "Kıyamet ne zaman?" sorusuna Hz. Peygamber: "Soru soran, ona ne hazırladı?" demiştir (Buhari)`
  },

  // ═══ CENNET ve CEHENNEM ═══
  {
    id: 'cennet_cehennem',
    question: 'Cennet ve cehennem nasıl bir yerdir?',
    category: 'akaid',
    keywords: ['cennet', 'cehennem', 'ahiret', 'ölüm', 'sonrası'],
    answer: `Cennet ve Cehennem — Ahiret Hayatı:

**Cennet:**
🌿 8 cennet derecesi vardır: Firdevs (en yüksek), Adn, Naîm, Me'vâ...
🌿 "Göz görmemiş, kulak duymamış ve insan kalbine gelmeyen nimetler" (Buhari)
🌿 Altından nehirler akar, süt, bal ve tertemiz su nehirleri
🌿 Yaşlanma, hastalık, ölüm, üzüntü yoktur
🌿 En büyük nimet: Allah'ı görmek (Rü'yetullah)

**Cehennem:**
🔥 7 kapısı/derecesi vardır: Cehennem, Lezâ, Hutame, Saîr, Sekar, Cahîm, Hâviye
🔥 "Yakıtı insanlar ve taşlar olan ateş" (Bakara 24)
🔥 Zakkum ağacı, kaynar su, ateşten elbiseler
🔥 Günahkâr müminler cezasını çektikten sonra cennete girer
🔥 Kâfirler ebedî kalır

**Amellerin karşılığı:**
İmanla birlikte salih ameller cennete, küfür cehenneme götürür.

📌 "Cennet, nefsin hoşuna gitmeyenlerle; cehennem, nefsin arzularıyla çevrilidir" (Müslim)`
  },

  // ═══ KABIR HAYATI ═══
  {
    id: 'kabir_hayati',
    question: 'Kabir hayatı (berzah) nedir?',
    category: 'akaid',
    keywords: ['kabir', 'berzah', 'münker', 'nekir', 'ölüm', 'sorgu'],
    answer: `Kabir Hayatı (Berzah Alemi):

**Ölüm anı:**
• Can verirken melek gelir
• Mümin için kolay, kâfir için zor olur

**Kabir sorgusu:**
Münker ve Nekir melekleri 3 soru sorar:
1. "Rabbin kim?" → Allah
2. "Dinin ne?" → İslam
3. "Bu adam (Peygamber) hakkında ne dersin?" → Allah'ın kulu ve Rasûlü

**Müminler için:** Kabir genişler, aydınlanır, cennet bahçesi olur.
**Kâfirler için:** Kabir daralır, azap başlar.

**Kabir azabından koruyan ameller:**
• Mülk suresi okumak (Tirmizi)
• Şehit olmak
• Cuma günü/gecesi vefat
• Göğüs hastalığından vefat

📌 "Kabir ya cennet bahçelerinden bir bahçe ya cehennem çukurlarından bir çukurdur" (Tirmizi)`
  },

  // ═══ SALAVAT ═══
  {
    id: 'salavat_nedir',
    question: 'Salavat nedir, nasıl getirilir?',
    category: 'dua',
    keywords: ['salavat', 'salat', 'selam', 'peygamber', 'salli', 'barik'],
    answer: `Salavat — Hz. Peygamber'e (s.a.v.) dua:

**Basit salavat:**
🤲 "Allahümme salli alâ Muhammed" (Allah'ım, Muhammed'e salât et)
🤲 "Sallallâhu aleyhi ve sellem" (Allah'ın salâtı ve selamı üzerine olsun)

**Salli duası (namazda okunan):**
"Allahümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."

**Bârik duası:**
"Allahümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."

**Fazileti:**
✨ "Bana bir salavat getirene Allah 10 salât eder" (Müslim)
✨ Cuma günü çokça salavat getirmek sünnettir
✨ Dua öncesi ve sonrası salavat okumak duanın kabulüne vesile
✨ Şefaat hakkı kazanma

📌 "Allah ve melekleri Peygamber'e salât eder. Ey iman edenler, siz de ona salât ve selam edin" (Ahzâb 56)`
  },

  // ═══ MÜSLÜMANIN HAK VE SORUMLULUKLARI ═══
  {
    id: 'musluman_haklari',
    question: 'Müslümanın müslüman üzerindeki hakları nelerdir?',
    category: 'ahlak',
    keywords: ['hak', 'sorumluluk', 'kardeşlik', 'komşu', 'müslüman'],
    answer: `Müslümanın Müslüman Üzerindeki 6 Hakkı:

Hz. Peygamber (s.a.v.) buyurmuştur:

1️⃣ **Karşılaştığında selam ver**
2️⃣ **Davet ederse git** (yemeğe, hayırlı işe)
3️⃣ **Nasihat isterse nasihat et**
4️⃣ **Hapşırınca "Yerhamükellah" de**
5️⃣ **Hastalandığında ziyaret et**
6️⃣ **Öldüğünde cenaze namazına katıl**
(Buhari, Müslim)

**Ek haklar ve sorumluluklar:**
• Gıybet etmemek (Hucurât 12)
• Su-i zan etmemek (kötü düşünmemek)
• Komşu hakkını gözetmek
• Sır saklamak
• Zulüm etmemek ve yardım etmek
• Alışverişte dürüst olmak

📌 "Müminler bir vücudun organları gibidir; bir yeri ağrırsa diğer organları da uykusuzluk ve ateşle ona ortak olur" (Buhari, Müslim)`
  },

  // ═══ BEDİR SAVAŞI ═══
  {
    id: 'bedir_savasi',
    question: 'Bedir Savaşı nasıl olmuştur?',
    category: 'siyer',
    keywords: ['bedir', 'savaş', 'gaza', 'müşrik', 'zafer', 'ilk'],
    answer: `Bedir Savaşı — İslam'ın ilk büyük zaferi:

📅 **Tarih:** 17 Ramazan 2/624 (13 Mart 624)

**Sebepler:**
• Mekkelilerin Müslümanların mallarını gasp etmesi
• Ebu Süfyan'ın ticaret kervanı meselesi
• Müşriklerin savaş kışkırtması

**Güçler:**
⚔️ Müslümanlar: 313 kişi (70 deve, 2 at)
⚔️ Müşrikler: ~1000 kişi (700 deve, 100 at)

**Sonuç:**
✅ Büyük İslam zaferi
✅ 70 müşrik öldürüldü, 70 esir alındı
✅ Müslümanlardan 14 şehit
✅ Ebu Cehil dahil müşrik liderleri öldürüldü

**Önemi:**
• İslam'ın ilk askeri zaferi
• Müslümanların güç kazanması
• "Furkan günü" olarak anılır (Enfâl 41)
• Allah meleklerle yardım etmiştir (Âl-i İmrân 123-125)

📌 "Andolsun, siz güçsüz iken Allah size Bedir'de yardım etti" (Âl-i İmrân 123)`
  },

  // ═══ HİCRET ═══
  {
    id: 'hicret_nedir',
    question: 'Hicret nedir, nasıl gerçekleşmiştir?',
    category: 'siyer',
    keywords: ['hicret', 'medine', 'göç', 'mekke', 'sevr', 'hicri'],
    answer: `Hicret — Mekke'den Medine'ye göç (622):

**Sebepleri:**
• Mekke'deki baskı ve işkenceler
• Müslümanlara boykot uygulanması
• Hz. Peygamber'e suikast planı

**Hicret süreci:**
1️⃣ Hz. Peygamber, Hz. Ebu Bekir ile Mekke'den gizlice çıktı
2️⃣ Sevr Mağarası'nda 3 gün saklandılar
   "Üzülme, Allah bizimle beraber" (Tevbe 40)
3️⃣ Müşrikler mağaraya kadar geldi ama örümcek ağı ve güvercinler onları gizledi
4️⃣ Kılavuz Abdullah bin Uraykıt farklı yoldan götürdü
5️⃣ Medine'ye vardıklarında Ensâr tarafından büyük coşkuyla karşılandı

**Medine'de ilk işler:**
• Mescid-i Nebevi inşası
• Ensar-Muhacir kardeşliği (Muâhât)
• Medine Vesikası (ilk anayasa)
• Pazar yeri kurulması

**Önemi:**
• Hicri takvimin başlangıcı
• İslam devletinin kuruluşu
• Dinî özgürlük ortamı

📌 Hz. Ömer döneminde hicret, takvim başlangıcı kabul edilmiştir.`
  },

  // ═══ NAMAZDA OKUNAN DUALAR ═══
  {
    id: 'namaz_dualari',
    question: 'Namazda okunan dualar nelerdir?',
    category: 'namaz',
    keywords: ['sübhaneke', 'ettehiyyatu', 'salli', 'barik', 'rabbena', 'namaz duaları'],
    answer: `Namazda Okunan Temel Dualar:

**1. Sübhâneke:**
"Sübhâneke Allahümme ve bihamdike ve tebârekesmüke ve teâlâ ceddüke ve lâ ilâhe gayrüke."

**2. Fâtiha Suresi (her rekatta farz):**
"Elhamdü lillâhi Rabbi'l-âlemîn. Errahmâni'r-rahîm. Mâliki yevmi'd-dîn..."

**3. Rükûda:** "Sübhâne Rabbiye'l-Azîm" (3 kez)
**4. Rükûdan doğrulunca:** "Semiallâhu limen hamideh" → "Rabbenâ leke'l-hamd"

**5. Secdede:** "Sübhâne Rabbiye'l-A'lâ" (3 kez)

**6. Ettehiyyâtü (oturuşta):**
"Et-tahiyyâtü lillâhi ve's-salavâtü ve't-tayyibâtü. Es-selâmü aleyke eyyühe'n-nebiyyü ve rahmetullâhi ve berekâtühü. Es-selâmü aleynâ ve alâ ibâdillâhi's-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühü ve rasûlüh."

**7. Salli ve Bârik** (son oturuşta)
**8. Rabbenâ duaları:**
"Rabbenâ âtinâ fi'd-dünyâ haseneten ve fi'l-âhireti haseneten ve kınâ azâbe'n-nâr."

📌 Bu dualar Hanefi mezhebine göredir.`
  },

  // ═══ İSTİHARE NAMAZI ═══
  {
    id: 'istihare_namazi',
    question: 'İstihare namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['istihare', 'karar', 'hayırlı', 'rüya', 'danışma'],
    answer: `İstihare Namazı — Hayırlı olanı Allah'tan isteme:

**Ne zaman kılınır?**
Önemli bir karar vermeden önce (evlilik, iş, taşınma vb.)

**Kılınışı:**
1️⃣ Abdest al
2️⃣ 2 rekat nafile namaz kıl (herhangi bir vakitte, kerahet vakitleri hariç)
   - 1. rekat: Fatiha + Kâfirûn suresi
   - 2. rekat: Fatiha + İhlâs suresi
3️⃣ Selamdan sonra istihare duasını oku:

**İstihare Duası:**
"Allahümme innî estehîruke bi ilmike ve estakdiruke bi kudretike ve es'elüke min fadlike'l-azîm. Fe inneke takdiru ve lâ akdiru ve ta'lemu ve lâ a'lemu ve ente allâmü'l-guyûb. Allahümme in künte ta'lemu enne hâze'l-emre hayrün lî fî dînî ve meâşî ve âkıbeti emrî fe'kdürhü lî ve yessirhü lî sümme bârik lî fîh. Ve in künte ta'lemu enne hâze'l-emre şerrün lî fî dînî ve meâşî ve âkıbeti emrî fa'srifhü annî va'srifnî anhu va'kdür liye'l-hayra haysü kâne sümme ardınî bih."

📌 7 gece üst üste kılınması tavsiye edilir.
📌 Rüya şart değildir — kalbinizde bir yönelme hissi oluşabilir.`
  },

  // ═══ PEYGAMBER EFENDİMİZİN HAYATI ═══
  {
    id: 'peygamber_hayati',
    question: 'Hz. Muhammed\'in hayatı hakkında bilgi verir misiniz?',
    category: 'siyer',
    keywords: ['peygamber', 'muhammed', 'hayat', 'biyografi', 'doğum', 'ölüm', 'yaşam'],
    answer: `Hz. Muhammed (s.a.v.) — Son Peygamber:

📅 **Doğum:** 571, Rebîülevvel 12, Mekke (Fil Olayı yılı)
👨‍👩‍👦 **Ailesi:** Babası Abdullah (doğmadan vefat), Annesi Âmine (6 yaşında vefat)
👴 **Vesayeti:** Dedesi Abdulmuttalip → amcası Ebu Talib

**Hayat kronolojisi:**
• 25 yaşında Hz. Hatice ile evlendi
• 35 yaş: Hacer-i Esved anlaşmazlığını çözdü
• **40 yaşında (610):** Hira Mağarası'nda ilk vahiy (Alak 1-5)
• 3 yıl gizli, sonra açık davet
• **52 yaşında (622):** Hicret → Medine
• Bedir (624), Uhud (625), Hendek (627) savaşları
• **Hudeybiye Antlaşması** (628)
• **Mekke Fethi** (630) — 10.000 kişilik ordu
• **Veda Haccı** (632) — 100.000+ Müslüman
• **63 yaşında (632):** Medine'de vefat (Rebîülevvel 12)

**Özellikleri:** Güvenilir (el-Emîn), doğru sözlü (es-Sâdık), merhametli, adaletli, alçakgönüllü.

📌 "Biz seni ancak âlemlere rahmet olarak gönderdik" (Enbiyâ 107)`
  },

  // ═══ MEKKE FETHİ ═══
  {
    id: 'mekke_fethi',
    question: 'Mekke\'nin fethi nasıl gerçekleşmiştir?',
    category: 'siyer',
    keywords: ['mekke', 'fetih', 'fethi', '630', 'kabe'],
    answer: `Mekke'nin Fethi — İslam'ın büyük zaferi:

📅 **Tarih:** 20 Ramazan 8/630 (11 Ocak 630)

**Sebepler:**
• Hudeybiye Antlaşması'nın bozulması
• Kureyş'in müttefiki Beni Bekir'in, Müslümanların müttefiki Huzâa'ya saldırması

**Fetih süreci:**
1️⃣ 10.000 kişilik ordu Mekke'ye yürüdü
2️⃣ Hz. Peygamber dört koldan şehre girdi
3️⃣ Neredeyse **kansız** gerçekleşti (sadece küçük çatışma)
4️⃣ Kâbe'deki 360 put kırıldı
   "Hak geldi, batıl yok oldu" (İsrâ 81)
5️⃣ Genel af ilan edildi: "Gidiniz, hepiniz serbestsiniz!"

**Sonuçları:**
• Kâbe putlardan temizlendi
• Mekkelilerin büyük çoğunluğu Müslüman oldu
• Arap Yarımadası'nda İslam hâkimiyeti başladı
• Hz. Bilal Kâbe'nin üstünde ezan okudu

📌 Hz. Peygamber Mekke'ye muzaffer olarak girerken alçakgönüllülükle başını devesinin boynu üzerine eğmişti.`
  },

  // ═══ VEDA HUTBESİ ═══
  {
    id: 'veda_hutbesi',
    question: 'Veda Hutbesi ne zaman yapılmıştır, ne söylemiştir?',
    category: 'siyer',
    keywords: ['veda', 'hutbe', 'arafat', 'hac', 'son', 'vasiyet'],
    answer: `Veda Hutbesi — Hz. Peygamber'in son vasiyeti:

📅 **Tarih:** 9 Zilhicce 10/632 — Arafat'ta, Veda Haccı'nda
👥 **Dinleyici:** 100.000'den fazla Müslüman

**Hutbenin ana mesajları:**

1️⃣ **Can ve mal dokunulmazlığı:**
"Kanlarınız, mallarınız, namuslarınız birbirinize haramdır."

2️⃣ **Faiz yasağı:** "Cahiliye faizi kaldırılmıştır"

3️⃣ **Kadın hakları:** "Kadınlar hakkında Allah'tan korkun"

4️⃣ **Eşitlik:** "Arabın Arap olmayana üstünlüğü yoktur. Üstünlük ancak takvadadır."

5️⃣ **Emanet:** "Size iki şey bırakıyorum: Allah'ın Kitabı ve Sünneti"

6️⃣ **Kardeşlik:** "Tüm Müslümanlar kardeştir"

7️⃣ **Sorumluluk:** "Herkes kendi günahından sorumludur"

📌 Bu hutbenin ardından Mâide 3 nazil oldu: "Bugün dininizi tamamladım, nimetimi üzerinize kemâle erdirdim..."

⚠️ İnsan hakları evrensel beyannamesinden 1400 yıl önce söylenmiştir.`
  },

  // ═══ SALAVAT GETİRMENİN FAZİLETİ ═══
  {
    id: 'esmaulhusna',
    question: 'Allah\'ın 99 ismi (Esmaül Hüsna) nelerdir?',
    category: 'akaid',
    keywords: ['esma', 'hüsna', '99 isim', 'allah', 'isim'],
    answer: `Esmâü'l-Hüsnâ — Allah'ın 99 Güzel İsmi:

**En çok bilinen isimlerden bazıları:**
1. **er-Rahmân** — Çok merhametli (tüm yaratılmışlara)
2. **er-Rahîm** — Çok esirgeyen (müminlere özel)
3. **el-Melik** — Mülkün sahibi
4. **el-Kuddûs** — Eksikliklerden münezzeh
5. **es-Selâm** — Esenlik veren
6. **el-Mü'min** — Güven veren
7. **el-Azîz** — Güçlü, yenilmez
8. **el-Cebbâr** — İradesini yürüten
9. **el-Hâlık** — Yaratan
10. **el-Gaffâr** — Çok bağışlayan
11. **el-Vehhâb** — Karşılıksız veren
12. **er-Rezzâk** — Rızık veren
13. **el-Alîm** — Her şeyi bilen
14. **es-Semî** — Her şeyi işiten
15. **el-Basîr** — Her şeyi gören
16. **el-Hakîm** — Hikmet sahibi
17. **el-Vedûd** — Çok seven
18. **eş-Şekûr** — Şükrü kabul eden
19. **el-Hayy** — Diri
20. **el-Kayyûm** — Kendi kendine var olan

📌 "Kim bunları (99 ismi) sayarsa (ezberleyip amel ederse) cennete girer" (Buhari, Müslim)
📌 "En güzel isimler Allah'ındır; O'na onlarla dua edin" (A'râf 180)`
  },

  // ═══ NİKAH ═══
  {
    id: 'nikah_nasil',
    question: 'İslam\'da nikah nasıl kıyılır?',
    category: 'fıkıh',
    keywords: ['nikah', 'evlilik', 'düğün', 'mehir', 'şahit'],
    answer: `İslam'da Nikah:

**Nikahın Şartları (Rükünleri):**
1. **İcap ve Kabul** — Tarafların birbirine "kabul ettim" demesi
2. **Şahitler** — En az 2 erkek veya 1 erkek + 2 kadın şahit
3. **Velî** — Kadının velisinin izni (Hanefi'de baliğa kadın kendi akdini yapabilir)
4. **Mehir** — Erkeğin kadına verdiği para/mal (farz)

**Nikah kıyma adımları:**
1️⃣ Hutbe (hamd, salavat, ayet okuma)
2️⃣ Kadına "Falan kişiyle şu kadar mehir ile seni nikahladım" denir
3️⃣ Erkeğe "Kabul ettim" dedirtilir (üç kez)
4️⃣ Dua edilir
5️⃣ Evlilik ilan edilir (gizli nikah mekruhtur)

**Mehir:** Kadının hakkıdır, iade etmek zorunda değildir.

**Nikahta haram olan kadınlar:** Anne, kız, kız kardeş, hala, teyze, süt kardeş, kayınvalide...

📌 "Nikahım sünnetimdendir. Kim sünnetimden yüz çevirirse benden değildir" (Buhari, Müslim)`
  },

  // ═══ NAMAZ TESBİHATI ═══
  {
    id: 'namaz_sonrasi_tesbihat',
    question: 'Namaz sonrası tesbihat nasıl yapılır?',
    category: 'dua',
    keywords: ['tesbihat', 'namaz sonrası', 'sübhanallah', 'elhamdülillah', 'allahu ekber'],
    answer: `Namaz Sonrası Tesbihat:

**Farz namazlardan sonra sırasıyla:**

1️⃣ **3 kez: "Estağfirullah"**
2️⃣ **Âyetü'l-Kürsî** (Bakara 255) okumak
3️⃣ **33 kez: "Sübhânallah"** (Allah'ı tenzih ederim)
4️⃣ **33 kez: "Elhamdülillah"** (Allah'a hamd olsun)
5️⃣ **33 kez: "Allahu Ekber"** (Allah en büyüktür)
6️⃣ **1 kez: "Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü'l-mülkü ve lehü'l-hamdü ve hüve alâ külli şey'in kadîr"**

**Ek tavsiyeler:**
• İhlâs, Felak, Nâs sureleri (1'er veya 3'er kez)
• Kişisel dua (elleri açarak)
• Salavat

**Fazileti:**
📌 "Kim her namazdan sonra 33 kez sübhanallah, 33 kez elhamdülillah, 33 kez Allahu ekber derse günahları deniz köpüğü kadar olsa bile bağışlanır" (Müslim)

📌 Bu zikirler ~2-3 dakika sürer ve büyük sevabı vardır.`
  },

  // ═══ MUHARREM AYI ve AŞURE ═══
  {
    id: 'muharrem_asure',
    question: 'Muharrem ayı ve Aşure günü nedir?',
    category: 'ibadet',
    keywords: ['muharrem', 'aşure', 'oruç', 'kerbela', 'haram ay'],
    answer: `Muharrem Ayı ve Aşure Günü:

**Muharrem:** Hicri takvimin 1. ayı, "haram aylardan" biri.

**Aşure Günü:** Muharrem'in 10. günü

**Önemli olaylar:**
• Hz. Musa ve İsrailoğulları'nın denizden geçmesi
• Hz. Nuh'un gemisinin Cudi dağına oturması
• Hz. Yunus'un balığın karnından kurtulması

**Aşure Orucu:**
📌 Hz. Peygamber: "Ramazan'dan sonra en faziletli oruç Muharrem orucudur" (Müslim)
📌 Aşure günü orucu bir önceki yılın günahlarına kefarettir

**Nasıl tutulur?**
• 9-10 Muharrem (1 gün öncesiyle birlikte) — en faziletli
• Veya 10-11 Muharrem
• Sadece 10 Muharrem de tutulabilir (mekruh diyen var)

**Kerbela olayı (680):** Hz. Hüseyin'in şehadeti. Her Müslümanın üzüntü duyduğu trajik olay.

📌 Aşure tatlısı yapma geleneği Hz. Nuh'un gemideki malzemelerle yemek yapmasına dayanır (gelenek).`
  },

  // ═══ İSLAM'DA KADIN HAKLARI ═══
  {
    id: 'kadin_haklari_islam',
    question: 'İslam\'da kadın hakları nelerdir?',
    category: 'fıkıh',
    keywords: ['kadın', 'hak', 'tesettür', 'miras', 'eşitlik', 'örtünme'],
    answer: `İslam'da Kadın Hakları:

**Temel haklar:**
✅ **Mülkiyet hakkı** — Kadın kendi malının sahibidir, kimse karışamaz
✅ **Miras hakkı** — "Erkeklere pay olduğu gibi kadınlara da pay vardır" (Nisâ 7)
✅ **Eğitim hakkı** — "İlim öğrenmek kadın-erkek her Müslümana farzdır" (İbn Mace)
✅ **Evlilik seçme hakkı** — Zorla evlendirme İslam'da yasaktır
✅ **Mehir hakkı** — Evlilikte erkeğin kadına verdiği mal
✅ **Boşanma talep hakkı** (Muhâla'a)
✅ **Şahitlik ve ticaret hakkı**
✅ **İbadet hakkı** — Namaz, hac, oruç kadına da farzdır

**Hz. Peygamber'in kadınlara yaklaşımı:**
📌 "En hayırlınız, eşlerine en iyi davrananınızdır" (Tirmizi)
📌 "Kadınlar hakkında Allah'tan sakının" (Veda Hutbesi)

**İslam tarihinde kadınlar:**
• Hz. Hatice — İlk Müslüman, başarılı iş kadını
• Hz. Ayşe — Binlerce hadis rivayet eden alime
• Rufeyda el-Eslemiyye — İlk kadın cerrah/hemşire
• Fatıma el-Fihrî — İlk üniversitenin (Karaviyyin) kurucusu`
  },

  // ═══ GECE NAMAZI (TEHECCÜD) ═══
  {
    id: 'teheccud_namazi',
    question: 'Teheccüd (gece) namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['teheccüd', 'gece', 'nafile', 'kıyam', 'seher'],
    answer: `Teheccüd Namazı — Gece ibadeti:

**Hükmü:** Nafile (ama en faziletli nafile namaz)
**Vakti:** Yatsı namazından sonra, imsak vaktine kadar. Gecenin son üçte biri en faziletli.

**Kılınışı:**
• 2 rekatta bir selam vererek kılınır
• En az 2, en fazla 12 rekat (8 rekat en yaygın)
• Her rekatta Fatiha + uzun sureler okunması tavsiye edilir

**Fazileti:**
📌 "Farz namazlardan sonra en faziletli namaz gece namazıdır" (Müslim)
📌 "Rabbiniz her gece dünya semasına iner ve 'Dua eden yok mu, kabul edeyim; isteyen yok mu, vereyim; af dileyen yok mu, affedeyim' buyurur" (Buhari)
📌 Hz. Peygamber teheccüd namazını hiç terk etmezdi

**Tavsiye:**
• Uyanınca önce 2 kısa rekat kılıp sonra uzun rekatlar
• Seher vaktinde (fecirden hemen önce) dua etmek
• Düzenli kılmak için alarm kurmak

📌 "Kulun Rabbine en yakın olduğu an gecenin son kısmıdır" (Tirmizi)`
  },

  // ═══ İSLAM'DA HELAL KAZANÇ ═══
  {
    id: 'helal_kazanc',
    question: 'İslam\'da helal kazanç nedir?',
    category: 'fıkıh',
    keywords: ['helal', 'kazanç', 'ticaret', 'para', 'faiz', 'riba', 'haram'],
    answer: `İslam'da Helal Kazanç:

**Helal kazanç yolları:**
✅ Ticaret (alışveriş, satış)
✅ Çiftçilik, hayvancılık
✅ Zanaatkârlık, ustalık
✅ Maaşlı çalışma (helal işte)
✅ Ortaklık (müşareke, mudarebe)

**Haram gelir kaynakları:**
❌ **Faiz (Riba)** — "Allah alışverişi helal, faizi haram kılmıştır" (Bakara 275)
❌ **Kumar** — "Şeytan işi pislik" (Mâide 90)
❌ **Hırsızlık ve gasp**
❌ **Rüşvet**
❌ **Hile ve aldatma** — Ölçü ve tartıda hile
❌ **İçki ve uyuşturucu ticareti**
❌ **Fuhuş ve müstehcenlik**

**Faize alternatifler:**
• Murabaha (kâr paylaşımlı satış)
• Müşareke (ortaklık)
• İcâre (kiralama)
• Sukuk (İslami bono)
• Katılım bankacılığı

📌 "Helal rızık aramak farzdan sonra farzdır" (Beyhaki)
📌 "Hiç kimse kendi elinin emeğinden daha hayırlı bir yemek yememiştir" (Buhari)`
  },

  // ═══ DUA ADABI ═══
  {
    id: 'dua_adabi',
    question: 'Dua etmenin adabı nedir?',
    category: 'dua',
    keywords: ['dua', 'adab', 'kabul', 'şart', 'zaman', 'yer'],
    answer: `Dua Etmenin Adabı:

**Duadan önce:**
1. Abdestli olmak (tercih edilir)
2. Kıbleye dönmek
3. Allah'a hamd ile başlamak (Elhamdülillah)
4. Hz. Peygamber'e salavat getirmek

**Dua ederken:**
5. Elleri açmak ve kaldırmak
6. Samimi, alçakgönüllü ve huşu ile dua etmek
7. Allah'ın isimlerini anarak dua etmek ( یا رحمن، یا رحیم)
8. Önce başkaları için, sonra kendisi için dua etmek
9. Israr etmek, tekrarlamak (3 kez)

**Duadan sonra:**
10. Tekrar salavat getirmek
11. Âmin demek
12. Ellerini yüzüne sürmek (ihtilaf var)

**Duanın kabul olduğu vakitler:**
⭐ Seher vakti (gecenin son üçte biri)
⭐ Ezan ile kamet arası
⭐ Farz namazlardan sonra
⭐ Cuma günü "icabet saati"
⭐ Yağmur yağarken
⭐ Arafat günü
⭐ Ramazan'da, özellikle iftar anı
⭐ Secdede iken ("Kulun Rabbine en yakın olduğu an secde anıdır" — Müslim)

📌 "Dua ibadetin özüdür" (Tirmizi)`
  },

  // ═══ HIZIR ALEYHİSSELAM ═══
  {
    id: 'hizir_as',
    question: 'Hızır aleyhisselam kim?',
    category: 'bilgi',
    keywords: ['hızır', 'hıdır', 'musa', 'kehf', 'ölümsüz'],
    answer: `Hızır (Hıdır) Aleyhisselam:

**Kur'an'da anılatışı:**
Kehf Suresi 60-82'de Hz. Musa ile yolculuğu anlatılır. "Kullarımızdan bir kul" olarak geçer.

**Hz. Musa ile olan 3 olay:**
1. **Gemiyi delmesi** — Zalim kral sağlam gemileri gasp ediyordu
2. **Çocuğu öldürmesi** — O çocuk büyüyünce anne-babasını küfre zorlayacaktı
3. **Duvarı onarması** — Duvarın altında yetim çocukların hazinesi vardı

**Ders:** Hızır'ın ilmi "ledünnî ilim" (Allah katından özel bilgi) idi. Zahiren kötü görünen şeylerde hikmet olabilir.

**Hızır hakkında görüşler:**
• Peygamber mi, veli mi? İhtilaf vardır
• Hâlâ yaşıyor mu? Çoğunluk görüşe göre hayatta
• İlyas ile buluştuğu rivayet edilir
• "Hıdrellez" geleneği Hızır ve İlyas'ın buluşmasına dayanır

📌 Hızır kıssasının ana mesajı: Allah'ın ilmi ve hikmeti sınırsızdır, kulun bilgisi sınırlıdır.`
  },

  // ═══ RAMAZAN ═══
  {
    id: 'ramazan_ibadetleri',
    question: 'Ramazan\'da hangi ibadetler yapılır?',
    category: 'ibadet',
    keywords: ['ramazan', 'oruç', 'iftar', 'sahur', 'teravih', 'kadir'],
    answer: `Ramazan Ayı İbadetleri:

**Farz olan:**
🌙 **Oruç** — Fecirden güneş batışına kadar yeme-içme-cinsel ilişkiden uzak durma

**Sünnet ve nafile ibadetler:**
🌙 **Sahur** — İmsak öncesi yemek "Sahura kalkın, sahurda bereket vardır" (Buhari)
🌙 **İftar** — Acele etmek sünnettir. Hurma, su veya tatlı ile açmak
🌙 **İftar duası** — "Allahümme leke sumtü ve bike âmentü ve aleyke tevekkeltü ve alâ rızkıke eftartü"
🌙 **Teravih namazı** — 20 rekat (Hanefi), yatsıdan sonra
🌙 **Kur'an hatmi** — Ramazan'da Kur'an'ı baştan sona okumak
🌙 **İtikâf** — Son 10 günde camide ibadet ile kalmak
🌙 **Fitre vermek** — Bayramdan önce

**Kadir Gecesi:**
✨ Son 10 gecede (muhtemelen 27. gece) aranır
✨ "Bin aydan hayırlıdır" (Kadr Suresi)
✨ "Allahümme inneke afuvvün tuhibbu'l-afve fa'fu annî" duası okunur

📌 "Ramazan geldiğinde cennet kapıları açılır, cehennem kapıları kapanır" (Buhari)`
  },

  // ═══ FATIHA SURESİ ═══
  {
    id: 'fatiha_suresi',
    question: 'Fatiha suresi nedir, anlamı nedir?',
    category: 'kuran',
    keywords: ['fatiha', 'elham', 'açılış', 'namaz', 'sure'],
    answer: `Fâtiha Suresi — Kur'an'ın Açılışı:

🕌 **Arapça (meali ile):**
1. Bismillâhirrahmânirrahîm
   — Rahman ve Rahim olan Allah'ın adıyla
2. Elhamdü lillâhi Rabbi'l-âlemîn
   — Hamd, alemlerin Rabbi Allah'a aittir
3. Er-Rahmâni'r-Rahîm
   — O, Rahman'dır, Rahim'dir
4. Mâliki yevmi'd-dîn
   — Hesap gününün sahibidir
5. İyyâke na'büdü ve iyyâke nesteîn
   — Yalnız sana ibadet eder, yalnız senden yardım dileriz
6. İhdina's-sırâta'l-müstakîm
   — Bizi doğru yola ilet
7. Sırâtallezîne en'amte aleyhim gayri'l-mağdûbi aleyhim velâ'd-dâllîn
   — Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil

**Özellikleri:**
• Kur'an'ın ilk suresi, 7 ayet (Mekki)
• "Seb'ul-Mesânî" ve "Ümmü'l-Kitâb" olarak da bilinir
• Her namazın her rekatında okunması farzdır
• Kur'an'ın özeti kabul edilir

📌 "Fatiha'sız namaz olmaz" (Buhari, Müslim)`
  },

  // ═══ İSLAM'DA ÇEVRE ve HAYVAN HAKLARI ═══
  {
    id: 'cevre_hayvan',
    question: 'İslam\'da çevre koruma ve hayvan hakları nedir?',
    category: 'ahlak',
    keywords: ['çevre', 'ağaç', 'hayvan', 'doğa', 'israf', 'tabiat'],
    answer: `İslam'da Çevre ve Hayvan Hakları:

**Çevre koruma:**
🌱 "Kıyamet koparken bile elinde bir fidan varsa onu dik" (Ahmed bin Hanbel)
🌱 İsraf yasağı: "Yiyin, için ama israf etmeyin" (A'râf 31)
🌱 Su israfı: Hz. Peygamber akan nehirde bile abdest alırken suyu israf etmeyi yasakladı
🌱 Ağaç kesmek savaşta bile yasaktır (Hz. Ebubekir'in orduya vasiyeti)
🌱 "Bir Müslüman ağaç diker, ondan bir insan veya hayvan yerse sadaka olur" (Buhari)

**Hayvan hakları:**
🐾 Hayvana eziyet etmek büyük günahtır
🐾 "Bir kadın bir kediyi hapsedip aç bıraktığı için cehenneme girdi" (Buhari)
🐾 "Susuz bir köpeğe su veren adamın günahları bağışlandı" (Buhari)
🐾 Hayvan dövüşü haramdır
🐾 Kesim acı çektirmeden yapılmalıdır: "Bıçağı iyi bileyin, hayvana eziyet etmeyin" (Müslim)
🐾 Hayvanı hedef tahtası yapmak yasaktır

**İnsan emanetçidir (halife):**
📌 "O, sizi yeryüzünün halifeleri kıldı" (En'âm 165)
Çevre koruması dinen bir sorumluluktur.`
  },

  // ═══ İSTİHARE NAMAZI ═══
  {
    id: 'istihare_namazi',
    question: 'İstihare namazı nasıl kılınır?',
    category: 'namaz',
    keywords: ['istihare', 'karar', 'namaz', 'dua', 'rüya', 'hayırlı', 'danışma'],
    answer: `İstihare Namazı — Hayırlısını Allah'tan İsteme:

**İstihare nedir?**
Önemli bir konuda (evlilik, iş, taşınma vb.) karar vermeden önce Allah'tan hayırlısını isteme ibadetidir.

**Nasıl kılınır?**
1️⃣ İki rekat nafile namaz kılınır
   ▸ 1. rekatta Fatiha + Kâfirûn suresi
   ▸ 2. rekatta Fatiha + İhlas suresi (tavsiye edilen)
2️⃣ Selam verdikten sonra **İstihare duası** okunur:
   "Allahümme innî estehîruke bi ilmike ve estakdiruke bi kudretike ve es'elüke min fadlike'l-azîm... Ey Allah'ım! İlminle senden hayırlısını isterim, kudretinle güç isterim, büyük lütfundan dilerim..."

**Sonuç nasıl anlaşılır?**
✅ Rüya şart değildir — asıl belirti işlerin kolaylaşması veya zorlaşmasıdır
✅ Kalbin o işe yönelmesi veya soğuması da göstergedir
✅ 7 gece arka arkaya kılınabilir

📌 Hz. Peygamber: "Biriniz bir işe azmettiğinde iki rekat namaz kılsın ve istihare duasını okusun" (Buhari)`
  },

  // ═══ KURBAN İBADETİ ═══
  {
    id: 'kurban_ibadeti',
    question: 'Kurban ibadeti nasıl yapılır? Kimlere vaciptir?',
    category: 'ibadet',
    keywords: ['kurban', 'bayram', 'kesim', 'koyun', 'sığır', 'vacip', 'et'],
    answer: `Kurban İbadeti:

**Kime vaciptir? (Hanefi)**
Akıllı, baliğ, mukim (seferi olmayan) ve nisab miktarı mala sahip Müslümanlara.

**Ne zaman kesilir?**
Zilhicce ayının 10-12. günleri (Kurban Bayramı). Bayram namazından sonra, 12. gün akşamına kadar.

**Hangi hayvanlar kurban edilir?**
🐑 Koyun/Keçi: 1 yaşını doldurmuş (1 kişi)
🐄 Sığır/Manda: 2 yaşını doldurmuş (7 kişiye kadar ortak)
🐫 Deve: 5 yaşını doldurmuş (7 kişiye kadar ortak)

**Kesim kuralları:**
✅ Besmele çekilir (zorunlu)
✅ Kıbleye döndürülür
✅ Keskin bıçakla boğazlanır
✅ Can çıkmadan yüzülmez

**Et taksimi (müstehap):**
• 1/3 fakirlere
• 1/3 akraba ve komşulara
• 1/3 aileye

📌 "Onların ne etleri ne kanları Allah'a ulaşır; O'na ulaşan sizin takvanızdır." (Hac 37)`
  },

  // ═══ GUSÜL ABDESTİ ═══
  {
    id: 'gusul_abdesti',
    question: 'Gusül abdesti nasıl alınır?',
    category: 'temizlik',
    keywords: ['gusül', 'boy', 'abdest', 'cünüp', 'yıkanma', 'farz'],
    answer: `Gusül (Boy) Abdesti:

**Ne zaman farz olur?**
• Cünüplük halinde (cinsel ilişki, rüyada ihtilam)
• Kadınlarda hayız (adet) ve nifas (lohusalık) sonunda
• Müslüman olduğunda (tercihen)

**Guslün farzları (3 tanedir):**
1️⃣ Ağza su vermek (mazmaza)
2️⃣ Burna su vermek (istinşak)
3️⃣ Tüm vücudu yıkamak (kuru yer kalmamalı)

**Sünnet üzere gusül:**
1. Elleri yıka
2. Avret yerini yıka
3. Normal abdest al
4. Baştan 3 kez su dök
5. Sağ omuzdan 3 kez su dök
6. Sol omuzdan 3 kez su dök
7. Tüm vücudu ovala, kuru yer bırakma

**Dikkat edilecekler:**
⚠️ Saç dipleri, kulak içleri, göbek çukuru, koltuk altları, parmak araları iyice yıkanmalı
⚠️ Diş teli, protez varsa altı da yıkanmalı
⚠️ Oje veya su geçirmeyen madde varsa çıkarılmalı

📌 Guslün farzları yerine geldiğinde gusül geçerlidir; sünnetleri olmasa da olur.`
  },

  // ═══ SADAKA-İ CARİYE ═══
  {
    id: 'sadaka_cariye',
    question: 'Sadaka-i cariye nedir?',
    category: 'ibadet',
    keywords: ['sadaka', 'cariye', 'devam', 'sevap', 'ölüm', 'hayır'],
    answer: `Sadaka-i Cariye — Sevabı Devam Eden Hayır:

**Hadis:** Hz. Peygamber ﷺ buyurdu:
"İnsan ölünce üç şey dışında ameli kesilir: Sadaka-i cariye, faydalı ilim, kendisine dua eden hayırlı evlat." (Müslim)

**Sadaka-i cariye örnekleri:**
🕌 Cami, mescit yaptırmak
🚰 Çeşme, su kuyusu açtırmak
📚 İlim öğretmek, kitap yazdırmak/dağıtmak
🏥 Hastane, okul yaptırmak
🌳 Ağaç dikmek
🛣 Yol, köprü yaptırmak
📖 Kur'an dağıtmak
💡 Faydalı bir proje/kurum kurmak

**Neden önemli?**
✅ Ölümden sonra da sevap kazandırır
✅ İnsanlara fayda verdikçe sevabı devam eder
✅ Vefat eden yakınlar adına da yapılabilir

📌 "Bir Müslüman bir ağaç diker de ondan insan, hayvan veya kuş yerse, bu kıyamet gününe kadar onun için sadaka olur." (Buhari)

Küçük bir hayır bile sadaka-i cariye olabilir — bir faydalı bilgi paylaşmak, bir kişiye Kur'an öğretmek gibi.`
  },
];

