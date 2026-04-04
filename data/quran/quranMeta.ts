// Kuran-ı Kerim Meta Verileri ve Yükleyici
// Elmalılı Hamdi Yazır Meali — Tüm 114 Sure, 6236 Ayet

export interface QuranVerse {
  number: number;
  arabic: string;
  turkish: string;
  topics?: string[];
}

export interface QuranSurah {
  number: number;
  nameArabic: string;
  nameTurkish: string;
  nameEnglish: string;
  revelationType: 'Mekki' | 'Medeni';
  verseCount: number;
  juz: number[];
  description: string;
  verses: QuranVerse[];
}

// 114 Sure Meta Bilgisi
export const surahMeta: Omit<QuranSurah, 'verses'>[] = [
  { number: 1, nameArabic: 'الفاتحة', nameTurkish: 'Fâtiha', nameEnglish: 'The Opening', revelationType: 'Mekki', verseCount: 7, juz: [1], description: "Kur'an'ın açılışı, namazda okunan en önemli sure" },
  { number: 2, nameArabic: 'البقرة', nameTurkish: 'Bakara', nameEnglish: 'The Cow', revelationType: 'Medeni', verseCount: 286, juz: [1,2,3], description: "Kur'an'ın en uzun suresi, hukuk ve şeriat konuları" },
  { number: 3, nameArabic: 'آل عمران', nameTurkish: 'Âl-i İmrân', nameEnglish: 'Family of Imran', revelationType: 'Medeni', verseCount: 200, juz: [3,4], description: 'İmran ailesi, Hz. İsa, Uhud savaşı' },
  { number: 4, nameArabic: 'النساء', nameTurkish: 'Nisâ', nameEnglish: 'The Women', revelationType: 'Medeni', verseCount: 176, juz: [4,5,6], description: 'Kadın hakları, aile hukuku, miras' },
  { number: 5, nameArabic: 'المائدة', nameTurkish: 'Mâide', nameEnglish: 'The Table Spread', revelationType: 'Medeni', verseCount: 120, juz: [6,7], description: 'Sofra, akitler, helal-haram' },
  { number: 6, nameArabic: 'الأنعام', nameTurkish: 'En\'âm', nameEnglish: 'The Cattle', revelationType: 'Mekki', verseCount: 165, juz: [7,8], description: 'Tevhid, şirk, hayvanlar' },
  { number: 7, nameArabic: 'الأعراف', nameTurkish: 'A\'râf', nameEnglish: 'The Heights', revelationType: 'Mekki', verseCount: 206, juz: [8,9], description: "A'raf ehli, peygamber kıssaları" },
  { number: 8, nameArabic: 'الأنفال', nameTurkish: 'Enfâl', nameEnglish: 'The Spoils of War', revelationType: 'Medeni', verseCount: 75, juz: [9,10], description: 'Ganimetler, Bedir savaşı' },
  { number: 9, nameArabic: 'التوبة', nameTurkish: 'Tevbe', nameEnglish: 'The Repentance', revelationType: 'Medeni', verseCount: 129, juz: [10,11], description: 'Tövbe, münafıklar, cihad' },
  { number: 10, nameArabic: 'يونس', nameTurkish: 'Yûnus', nameEnglish: 'Jonah', revelationType: 'Mekki', verseCount: 109, juz: [11], description: 'Hz. Yunus, iman, kader' },
  { number: 11, nameArabic: 'هود', nameTurkish: 'Hûd', nameEnglish: 'Hud', revelationType: 'Mekki', verseCount: 123, juz: [11,12], description: 'Hz. Hud, peygamber kıssaları' },
  { number: 12, nameArabic: 'يوسف', nameTurkish: 'Yûsuf', nameEnglish: 'Joseph', revelationType: 'Mekki', verseCount: 111, juz: [12,13], description: 'Hz. Yusuf kıssası' },
  { number: 13, nameArabic: 'الرعد', nameTurkish: 'Ra\'d', nameEnglish: 'The Thunder', revelationType: 'Medeni', verseCount: 43, juz: [13], description: 'Gök gürültüsü, Allah\'ın gücü' },
  { number: 14, nameArabic: 'إبراهيم', nameTurkish: 'İbrâhîm', nameEnglish: 'Abraham', revelationType: 'Mekki', verseCount: 52, juz: [13], description: 'Hz. İbrahim\'in duası' },
  { number: 15, nameArabic: 'الحجر', nameTurkish: 'Hicr', nameEnglish: 'The Rocky Tract', revelationType: 'Mekki', verseCount: 99, juz: [14], description: 'Hicr halkı, Kur\'an\'ın korunması' },
  { number: 16, nameArabic: 'النحل', nameTurkish: 'Nahl', nameEnglish: 'The Bee', revelationType: 'Mekki', verseCount: 128, juz: [14], description: 'Arı, Allah\'ın nimetleri' },
  { number: 17, nameArabic: 'الإسراء', nameTurkish: 'İsrâ', nameEnglish: 'The Night Journey', revelationType: 'Mekki', verseCount: 111, juz: [15], description: 'Gece yolculuğu, Miraç' },
  { number: 18, nameArabic: 'الكهف', nameTurkish: 'Kehf', nameEnglish: 'The Cave', revelationType: 'Mekki', verseCount: 110, juz: [15,16], description: 'Mağara ehli, Hz. Musa ve Hızır' },
  { number: 19, nameArabic: 'مريم', nameTurkish: 'Meryem', nameEnglish: 'Mary', revelationType: 'Mekki', verseCount: 98, juz: [16], description: 'Hz. Meryem, Hz. İsa, Hz. İbrahim' },
  { number: 20, nameArabic: 'طه', nameTurkish: 'Tâ-Hâ', nameEnglish: 'Ta-Ha', revelationType: 'Mekki', verseCount: 135, juz: [16], description: 'Hz. Musa kıssası' },
  { number: 21, nameArabic: 'الأنبياء', nameTurkish: 'Enbiyâ', nameEnglish: 'The Prophets', revelationType: 'Mekki', verseCount: 112, juz: [17], description: 'Peygamberler' },
  { number: 22, nameArabic: 'الحج', nameTurkish: 'Hac', nameEnglish: 'The Pilgrimage', revelationType: 'Medeni', verseCount: 78, juz: [17], description: 'Hac ibadeti, kurban' },
  { number: 23, nameArabic: 'المؤمنون', nameTurkish: 'Mü\'minûn', nameEnglish: 'The Believers', revelationType: 'Mekki', verseCount: 118, juz: [18], description: 'Müminlerin vasıfları' },
  { number: 24, nameArabic: 'النور', nameTurkish: 'Nûr', nameEnglish: 'The Light', revelationType: 'Medeni', verseCount: 64, juz: [18], description: 'Nur ayeti, tesettür, iffet' },
  { number: 25, nameArabic: 'الفرقان', nameTurkish: 'Furkân', nameEnglish: 'The Criterion', revelationType: 'Mekki', verseCount: 77, juz: [18,19], description: 'Hak ile batılı ayıran' },
  { number: 26, nameArabic: 'الشعراء', nameTurkish: 'Şuarâ', nameEnglish: 'The Poets', revelationType: 'Mekki', verseCount: 227, juz: [19], description: 'Şairler, peygamber kıssaları' },
  { number: 27, nameArabic: 'النمل', nameTurkish: 'Neml', nameEnglish: 'The Ant', revelationType: 'Mekki', verseCount: 93, juz: [19,20], description: 'Karınca, Hz. Süleyman' },
  { number: 28, nameArabic: 'القصص', nameTurkish: 'Kasas', nameEnglish: 'The Stories', revelationType: 'Mekki', verseCount: 88, juz: [20], description: 'Hz. Musa kıssası, Karun' },
  { number: 29, nameArabic: 'العنكبوت', nameTurkish: 'Ankebût', nameEnglish: 'The Spider', revelationType: 'Mekki', verseCount: 69, juz: [20,21], description: 'Örümcek, imtihan' },
  { number: 30, nameArabic: 'الروم', nameTurkish: 'Rûm', nameEnglish: 'The Romans', revelationType: 'Mekki', verseCount: 60, juz: [21], description: 'Romalılar, Allah\'ın ayetleri' },
  { number: 31, nameArabic: 'لقمان', nameTurkish: 'Lokmân', nameEnglish: 'Luqman', revelationType: 'Mekki', verseCount: 34, juz: [21], description: 'Lokman\'ın öğütleri' },
  { number: 32, nameArabic: 'السجدة', nameTurkish: 'Secde', nameEnglish: 'The Prostration', revelationType: 'Mekki', verseCount: 30, juz: [21], description: 'Secde, yaratılış' },
  { number: 33, nameArabic: 'الأحزاب', nameTurkish: 'Ahzâb', nameEnglish: 'The Combined Forces', revelationType: 'Medeni', verseCount: 73, juz: [21,22], description: 'Hendek savaşı, peygamber eşleri' },
  { number: 34, nameArabic: 'سبأ', nameTurkish: 'Sebe\'', nameEnglish: 'Sheba', revelationType: 'Mekki', verseCount: 54, juz: [22], description: 'Sebe halkı, Hz. Davud ve Süleyman' },
  { number: 35, nameArabic: 'فاطر', nameTurkish: 'Fâtır', nameEnglish: 'The Originator', revelationType: 'Mekki', verseCount: 45, juz: [22], description: 'Yaratıcı, melekler' },
  { number: 36, nameArabic: 'يس', nameTurkish: 'Yâsîn', nameEnglish: 'Ya-Sin', revelationType: 'Mekki', verseCount: 83, juz: [22,23], description: "Kur'an'ın kalbi, ahiret, deliller" },
  { number: 37, nameArabic: 'الصافات', nameTurkish: 'Sâffât', nameEnglish: 'Those Ranged in Ranks', revelationType: 'Mekki', verseCount: 182, juz: [23], description: 'Saf tutan melekler' },
  { number: 38, nameArabic: 'ص', nameTurkish: 'Sâd', nameEnglish: 'Sad', revelationType: 'Mekki', verseCount: 88, juz: [23], description: 'Hz. Davud, Hz. Süleyman, İblis' },
  { number: 39, nameArabic: 'الزمر', nameTurkish: 'Zümer', nameEnglish: 'The Groups', revelationType: 'Mekki', verseCount: 75, juz: [23,24], description: 'Topluluklar, ihlas' },
  { number: 40, nameArabic: 'غافر', nameTurkish: 'Mü\'min (Gâfir)', nameEnglish: 'The Forgiver', revelationType: 'Mekki', verseCount: 85, juz: [24], description: 'Bağışlayan, Firavun' },
  { number: 41, nameArabic: 'فصلت', nameTurkish: 'Fussilet', nameEnglish: 'Explained in Detail', revelationType: 'Mekki', verseCount: 54, juz: [24,25], description: 'Ayetlerin açıklanması' },
  { number: 42, nameArabic: 'الشورى', nameTurkish: 'Şûrâ', nameEnglish: 'The Consultation', revelationType: 'Mekki', verseCount: 53, juz: [25], description: 'İstişare, vahiy' },
  { number: 43, nameArabic: 'الزخرف', nameTurkish: 'Zuhruf', nameEnglish: 'The Gold Adornments', revelationType: 'Mekki', verseCount: 89, juz: [25], description: 'Altın süsler, tevhid' },
  { number: 44, nameArabic: 'الدخان', nameTurkish: 'Duhân', nameEnglish: 'The Smoke', revelationType: 'Mekki', verseCount: 59, juz: [25], description: 'Duman, kıyamet' },
  { number: 45, nameArabic: 'الجاثية', nameTurkish: 'Câsiye', nameEnglish: 'The Crouching', revelationType: 'Mekki', verseCount: 37, juz: [25], description: 'Diz çökenler, hesap günü' },
  { number: 46, nameArabic: 'الأحقاف', nameTurkish: 'Ahkâf', nameEnglish: 'The Wind-Curved Sandhills', revelationType: 'Mekki', verseCount: 35, juz: [26], description: 'Kum tepeleri, Ad kavmi' },
  { number: 47, nameArabic: 'محمد', nameTurkish: 'Muhammed', nameEnglish: 'Muhammad', revelationType: 'Medeni', verseCount: 38, juz: [26], description: 'Hz. Muhammed, savaş hükümleri' },
  { number: 48, nameArabic: 'الفتح', nameTurkish: 'Fetih', nameEnglish: 'The Victory', revelationType: 'Medeni', verseCount: 29, juz: [26], description: 'Mekke\'nin fethi, Hudeybiye' },
  { number: 49, nameArabic: 'الحجرات', nameTurkish: 'Hucurât', nameEnglish: 'The Rooms', revelationType: 'Medeni', verseCount: 18, juz: [26], description: 'Odalar, ahlak kuralları' },
  { number: 50, nameArabic: 'ق', nameTurkish: 'Kâf', nameEnglish: 'Qaf', revelationType: 'Mekki', verseCount: 45, juz: [26], description: 'Kaf, ölüm, yeniden diriliş' },
  { number: 51, nameArabic: 'الذاريات', nameTurkish: 'Zâriyât', nameEnglish: 'The Winnowing Winds', revelationType: 'Mekki', verseCount: 60, juz: [26,27], description: 'Rüzgarlar, yaratılış amacı' },
  { number: 52, nameArabic: 'الطور', nameTurkish: 'Tûr', nameEnglish: 'The Mount', revelationType: 'Mekki', verseCount: 49, juz: [27], description: 'Tur dağı, ahiret' },
  { number: 53, nameArabic: 'النجم', nameTurkish: 'Necm', nameEnglish: 'The Star', revelationType: 'Mekki', verseCount: 62, juz: [27], description: 'Yıldız, Miraç' },
  { number: 54, nameArabic: 'القمر', nameTurkish: 'Kamer', nameEnglish: 'The Moon', revelationType: 'Mekki', verseCount: 55, juz: [27], description: 'Ay, kıyamet saati' },
  { number: 55, nameArabic: 'الرحمن', nameTurkish: 'Rahmân', nameEnglish: 'The Beneficent', revelationType: 'Medeni', verseCount: 78, juz: [27], description: 'Rahman, nimetler' },
  { number: 56, nameArabic: 'الواقعة', nameTurkish: 'Vâkıa', nameEnglish: 'The Inevitable', revelationType: 'Mekki', verseCount: 96, juz: [27], description: 'Kıyamet, üç sınıf insan' },
  { number: 57, nameArabic: 'الحديد', nameTurkish: 'Hadîd', nameEnglish: 'The Iron', revelationType: 'Medeni', verseCount: 29, juz: [27], description: 'Demir, dünya hayatı' },
  { number: 58, nameArabic: 'المجادلة', nameTurkish: 'Mücâdele', nameEnglish: 'The Pleading Woman', revelationType: 'Medeni', verseCount: 22, juz: [28], description: 'Tartışan kadın, zihar' },
  { number: 59, nameArabic: 'الحشر', nameTurkish: 'Haşr', nameEnglish: 'The Exile', revelationType: 'Medeni', verseCount: 24, juz: [28], description: 'Sürgün, Allah\'ın isimleri' },
  { number: 60, nameArabic: 'الممتحنة', nameTurkish: 'Mümtehine', nameEnglish: 'She That is to be Examined', revelationType: 'Medeni', verseCount: 13, juz: [28], description: 'İmtihan edilen kadın' },
  { number: 61, nameArabic: 'الصف', nameTurkish: 'Saff', nameEnglish: 'The Ranks', revelationType: 'Medeni', verseCount: 14, juz: [28], description: 'Saf, cihad' },
  { number: 62, nameArabic: 'الجمعة', nameTurkish: 'Cum\'a', nameEnglish: 'Friday', revelationType: 'Medeni', verseCount: 11, juz: [28], description: 'Cuma namazı' },
  { number: 63, nameArabic: 'المنافقون', nameTurkish: 'Münâfikûn', nameEnglish: 'The Hypocrites', revelationType: 'Medeni', verseCount: 11, juz: [28], description: 'Münafıklar' },
  { number: 64, nameArabic: 'التغابن', nameTurkish: 'Tegâbün', nameEnglish: 'The Mutual Disillusion', revelationType: 'Medeni', verseCount: 18, juz: [28], description: 'Aldanma, iman' },
  { number: 65, nameArabic: 'الطلاق', nameTurkish: 'Talâk', nameEnglish: 'The Divorce', revelationType: 'Medeni', verseCount: 12, juz: [28], description: 'Boşanma hükümleri' },
  { number: 66, nameArabic: 'التحريم', nameTurkish: 'Tahrîm', nameEnglish: 'The Prohibition', revelationType: 'Medeni', verseCount: 12, juz: [28], description: 'Yasaklama, peygamber eşleri' },
  { number: 67, nameArabic: 'الملك', nameTurkish: 'Mülk', nameEnglish: 'The Sovereignty', revelationType: 'Mekki', verseCount: 30, juz: [29], description: 'Mülk, yaratılış, azap' },
  { number: 68, nameArabic: 'القلم', nameTurkish: 'Kalem', nameEnglish: 'The Pen', revelationType: 'Mekki', verseCount: 52, juz: [29], description: 'Kalem, ahlak' },
  { number: 69, nameArabic: 'الحاقة', nameTurkish: 'Hâkka', nameEnglish: 'The Reality', revelationType: 'Mekki', verseCount: 52, juz: [29], description: 'Gerçekleşecek olan, kıyamet' },
  { number: 70, nameArabic: 'المعارج', nameTurkish: 'Meâric', nameEnglish: 'The Ascending Stairways', revelationType: 'Mekki', verseCount: 44, juz: [29], description: 'Yükselme dereceleri' },
  { number: 71, nameArabic: 'نوح', nameTurkish: 'Nûh', nameEnglish: 'Noah', revelationType: 'Mekki', verseCount: 28, juz: [29], description: 'Hz. Nuh\'un daveti' },
  { number: 72, nameArabic: 'الجن', nameTurkish: 'Cin', nameEnglish: 'The Jinn', revelationType: 'Mekki', verseCount: 28, juz: [29], description: 'Cinler' },
  { number: 73, nameArabic: 'المزمل', nameTurkish: 'Müzzemmil', nameEnglish: 'The Enshrouded One', revelationType: 'Mekki', verseCount: 20, juz: [29], description: 'Örtünen, gece ibadeti' },
  { number: 74, nameArabic: 'المدثر', nameTurkish: 'Müddessir', nameEnglish: 'The Cloaked One', revelationType: 'Mekki', verseCount: 56, juz: [29], description: 'Bürünen, uyarı' },
  { number: 75, nameArabic: 'القيامة', nameTurkish: 'Kıyâme', nameEnglish: 'The Resurrection', revelationType: 'Mekki', verseCount: 40, juz: [29], description: 'Kıyamet, diriliş' },
  { number: 76, nameArabic: 'الإنسان', nameTurkish: 'İnsân', nameEnglish: 'The Human', revelationType: 'Medeni', verseCount: 31, juz: [29], description: 'İnsan, cennet nimetleri' },
  { number: 77, nameArabic: 'المرسلات', nameTurkish: 'Mürselât', nameEnglish: 'The Emissaries', revelationType: 'Mekki', verseCount: 50, juz: [29], description: 'Gönderilenler, kıyamet' },
  { number: 78, nameArabic: 'النبأ', nameTurkish: 'Nebe\'', nameEnglish: 'The Tidings', revelationType: 'Mekki', verseCount: 40, juz: [30], description: 'Büyük haber, kıyamet' },
  { number: 79, nameArabic: 'النازعات', nameTurkish: 'Nâziât', nameEnglish: 'Those Who Drag Forth', revelationType: 'Mekki', verseCount: 46, juz: [30], description: 'Can çekişenler, kıyamet' },
  { number: 80, nameArabic: 'عبس', nameTurkish: 'Abese', nameEnglish: 'He Frowned', revelationType: 'Mekki', verseCount: 42, juz: [30], description: 'Yüzünü ekşitti' },
  { number: 81, nameArabic: 'التكوير', nameTurkish: 'Tekvîr', nameEnglish: 'The Overthrowing', revelationType: 'Mekki', verseCount: 29, juz: [30], description: 'Güneşin dürülmesi' },
  { number: 82, nameArabic: 'الانفطار', nameTurkish: 'İnfitâr', nameEnglish: 'The Cleaving', revelationType: 'Mekki', verseCount: 19, juz: [30], description: 'Göğün yarılması' },
  { number: 83, nameArabic: 'المطففين', nameTurkish: 'Mutaffifîn', nameEnglish: 'The Defrauding', revelationType: 'Mekki', verseCount: 36, juz: [30], description: 'Ölçü ve tartıda hile' },
  { number: 84, nameArabic: 'الانشقاق', nameTurkish: 'İnşikâk', nameEnglish: 'The Sundering', revelationType: 'Mekki', verseCount: 25, juz: [30], description: 'Göğün yarılması' },
  { number: 85, nameArabic: 'البروج', nameTurkish: 'Bürûc', nameEnglish: 'The Mansions of the Stars', revelationType: 'Mekki', verseCount: 22, juz: [30], description: 'Burçlar, Ashab-ı Uhdud' },
  { number: 86, nameArabic: 'الطارق', nameTurkish: 'Târık', nameEnglish: 'The Morning Star', revelationType: 'Mekki', verseCount: 17, juz: [30], description: 'Gece yıldızı, yaratılış' },
  { number: 87, nameArabic: 'الأعلى', nameTurkish: 'A\'lâ', nameEnglish: 'The Most High', revelationType: 'Mekki', verseCount: 19, juz: [30], description: 'En yüce Rabbin adı' },
  { number: 88, nameArabic: 'الغاشية', nameTurkish: 'Gâşiye', nameEnglish: 'The Overwhelming', revelationType: 'Mekki', verseCount: 26, juz: [30], description: 'Bürüyecek felaket, kıyamet' },
  { number: 89, nameArabic: 'الفجر', nameTurkish: 'Fecr', nameEnglish: 'The Dawn', revelationType: 'Mekki', verseCount: 30, juz: [30], description: 'Şafak, Ad ve Semud' },
  { number: 90, nameArabic: 'البلد', nameTurkish: 'Beled', nameEnglish: 'The City', revelationType: 'Mekki', verseCount: 20, juz: [30], description: 'Şehir, iki yol' },
  { number: 91, nameArabic: 'الشمس', nameTurkish: 'Şems', nameEnglish: 'The Sun', revelationType: 'Mekki', verseCount: 15, juz: [30], description: 'Güneş, nefis' },
  { number: 92, nameArabic: 'الليل', nameTurkish: 'Leyl', nameEnglish: 'The Night', revelationType: 'Mekki', verseCount: 21, juz: [30], description: 'Gece, cömertlik ve cimrilik' },
  { number: 93, nameArabic: 'الضحى', nameTurkish: 'Duhâ', nameEnglish: 'The Morning Hours', revelationType: 'Mekki', verseCount: 11, juz: [30], description: 'Kuşluk vakti, teselli' },
  { number: 94, nameArabic: 'الشرح', nameTurkish: 'İnşirâh', nameEnglish: 'The Relief', revelationType: 'Mekki', verseCount: 8, juz: [30], description: 'Göğsün açılması' },
  { number: 95, nameArabic: 'التين', nameTurkish: 'Tîn', nameEnglish: 'The Fig', revelationType: 'Mekki', verseCount: 8, juz: [30], description: 'İncir ve zeytin' },
  { number: 96, nameArabic: 'العلق', nameTurkish: 'Alak', nameEnglish: 'The Clot', revelationType: 'Mekki', verseCount: 19, juz: [30], description: 'İlk inen ayetler, Oku emri' },
  { number: 97, nameArabic: 'القدر', nameTurkish: 'Kadr', nameEnglish: 'The Power', revelationType: 'Mekki', verseCount: 5, juz: [30], description: 'Kadir gecesi' },
  { number: 98, nameArabic: 'البينة', nameTurkish: 'Beyyine', nameEnglish: 'The Clear Proof', revelationType: 'Medeni', verseCount: 8, juz: [30], description: 'Açık delil' },
  { number: 99, nameArabic: 'الزلزلة', nameTurkish: 'Zilzâl', nameEnglish: 'The Earthquake', revelationType: 'Medeni', verseCount: 8, juz: [30], description: 'Deprem, kıyamet' },
  { number: 100, nameArabic: 'العاديات', nameTurkish: 'Âdiyât', nameEnglish: 'The Courser', revelationType: 'Mekki', verseCount: 11, juz: [30], description: 'Koşan atlar' },
  { number: 101, nameArabic: 'القارعة', nameTurkish: 'Kâria', nameEnglish: 'The Calamity', revelationType: 'Mekki', verseCount: 11, juz: [30], description: 'Kapıyı çalan felaket' },
  { number: 102, nameArabic: 'التكاثر', nameTurkish: 'Tekâsür', nameEnglish: 'The Rivalry in World Increase', revelationType: 'Mekki', verseCount: 8, juz: [30], description: 'Çoğalma yarışı' },
  { number: 103, nameArabic: 'العصر', nameTurkish: 'Asr', nameEnglish: 'The Declining Day', revelationType: 'Mekki', verseCount: 3, juz: [30], description: 'Asır, zaman' },
  { number: 104, nameArabic: 'الهمزة', nameTurkish: 'Hümeze', nameEnglish: 'The Traducer', revelationType: 'Mekki', verseCount: 9, juz: [30], description: 'Dedikoducu, mal yığan' },
  { number: 105, nameArabic: 'الفيل', nameTurkish: 'Fîl', nameEnglish: 'The Elephant', revelationType: 'Mekki', verseCount: 5, juz: [30], description: 'Fil olayı, Ebrehe' },
  { number: 106, nameArabic: 'قريش', nameTurkish: 'Kureyş', nameEnglish: 'Quraysh', revelationType: 'Mekki', verseCount: 4, juz: [30], description: 'Kureyş kabilesi' },
  { number: 107, nameArabic: 'الماعون', nameTurkish: 'Mâûn', nameEnglish: 'The Small Kindnesses', revelationType: 'Mekki', verseCount: 7, juz: [30], description: 'Yardım, yetim' },
  { number: 108, nameArabic: 'الكوثر', nameTurkish: 'Kevser', nameEnglish: 'The Abundance', revelationType: 'Mekki', verseCount: 3, juz: [30], description: 'Kevser havuzu' },
  { number: 109, nameArabic: 'الكافرون', nameTurkish: 'Kâfirûn', nameEnglish: 'The Disbelievers', revelationType: 'Mekki', verseCount: 6, juz: [30], description: 'Kafirler, din özgürlüğü' },
  { number: 110, nameArabic: 'النصر', nameTurkish: 'Nasr', nameEnglish: 'The Divine Support', revelationType: 'Medeni', verseCount: 3, juz: [30], description: 'Yardım ve fetih' },
  { number: 111, nameArabic: 'المسد', nameTurkish: 'Tebbet (Mesed)', nameEnglish: 'The Palm Fibre', revelationType: 'Mekki', verseCount: 5, juz: [30], description: 'Ebu Leheb' },
  { number: 112, nameArabic: 'الإخلاص', nameTurkish: 'İhlâs', nameEnglish: 'The Sincerity', revelationType: 'Mekki', verseCount: 4, juz: [30], description: 'Tevhid, Allah\'ın birliği' },
  { number: 113, nameArabic: 'الفلق', nameTurkish: 'Felak', nameEnglish: 'The Daybreak', revelationType: 'Mekki', verseCount: 5, juz: [30], description: 'Sabahın Rabbine sığınma' },
  { number: 114, nameArabic: 'الناس', nameTurkish: 'Nâs', nameEnglish: 'Mankind', revelationType: 'Mekki', verseCount: 6, juz: [30], description: 'İnsanların Rabbine sığınma' },
];

// Sure yükleme fonksiyonları
let loadedSurahs: Map<number, QuranSurah> = new Map();

export function getSurahMeta(surahNumber: number): Omit<QuranSurah, 'verses'> | undefined {
  return surahMeta.find(s => s.number === surahNumber);
}

export function searchSurahByName(name: string): Omit<QuranSurah, 'verses'>[] {
  const lower = name.toLowerCase().replace(/[âîûêô]/g, c => {
    const map: Record<string, string> = { 'â': 'a', 'î': 'i', 'û': 'u', 'ê': 'e', 'ô': 'o' };
    return map[c] || c;
  });
  return surahMeta.filter(s =>
    s.nameTurkish.toLowerCase().includes(lower) ||
    s.nameArabic.includes(name) ||
    s.nameEnglish.toLowerCase().includes(lower) ||
    s.description.toLowerCase().includes(lower)
  );
}

export function getAllSurahMeta(): Omit<QuranSurah, 'verses'>[] {
  return surahMeta;
}

// Cache'e sure yükle
export function registerSurah(surah: QuranSurah) {
  loadedSurahs.set(surah.number, surah);
}

export function getSurah(surahNumber: number): QuranSurah | undefined {
  return loadedSurahs.get(surahNumber);
}

export function getVerse(surahNumber: number, verseNumber: number): QuranVerse | undefined {
  const surah = loadedSurahs.get(surahNumber);
  if (!surah) return undefined;
  return surah.verses.find(v => v.number === verseNumber);
}

// Tüm yüklü surelerde ayet arama — kelime bazlı akıllı arama
export function searchVerses(query: string): { surah: number; surahName: string; verse: QuranVerse }[] {
  const lower = query.toLowerCase();
  const stopWords = ['bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında', 'bilgi', 'ver', 'söyle', 'anlat', 'kimdir', 'nelerdir', 'kaçtır', 'midir', 'mudur', 'mıdır'];
  const words = lower.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));
  
  if (words.length === 0) return [];

  const scored: { surah: number; surahName: string; verse: QuranVerse; score: number }[] = [];

  loadedSurahs.forEach((surah) => {
    surah.verses.forEach(verse => {
      const turkLower = verse.turkish.toLowerCase();
      let score = 0;
      
      // Tam ifade eşleşmesi (en yüksek puan)
      if (turkLower.includes(lower)) {
        score += 20;
      }
      
      // Kelime bazlı eşleşme
      for (const w of words) {
        if (turkLower.includes(w)) score += 4;
        // Kök eşleşme
        if (w.length >= 4) {
          const stem = w.slice(0, Math.min(w.length, 5));
          if (turkLower.includes(stem)) score += 1;
        }
      }
      
      // Topic eşleşmesi
      if (verse.topics) {
        for (const w of words) {
          if (verse.topics.some(t => t.toLowerCase().includes(w))) score += 5;
        }
      }
      
      // Arapça eşleşme
      if (verse.arabic.includes(query)) score += 15;
      
      if (score >= 4) {
        scored.push({ surah: surah.number, surahName: surah.nameTurkish, verse, score });
      }
    });
  });

  // Skora göre sırala
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 20).map(({ surah, surahName, verse }) => ({ surah, surahName, verse }));
}

// Konuya göre ayet arama
export function searchByTopic(topic: string): { surah: number; surahName: string; verse: QuranVerse }[] {
  const results: { surah: number; surahName: string; verse: QuranVerse }[] = [];
  const lower = topic.toLowerCase();

  loadedSurahs.forEach((surah) => {
    surah.verses.forEach(verse => {
      if (verse.topics && verse.topics.some(t => t.toLowerCase().includes(lower))) {
        results.push({ surah: surah.number, surahName: surah.nameTurkish, verse });
      }
      // Metin içinde de ara
      if (verse.turkish.toLowerCase().includes(lower)) {
        if (!results.find(r => r.surah === surah.number && r.verse.number === verse.number)) {
          results.push({ surah: surah.number, surahName: surah.nameTurkish, verse });
        }
      }
    });
  });

  return results;
}

export function getLoadedSurahCount(): number {
  return loadedSurahs.size;
}

export function getTotalVerseCount(): number {
  let count = 0;
  loadedSurahs.forEach(s => count += s.verses.length);
  return count;
}
