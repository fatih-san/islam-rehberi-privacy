// Sureler 61-70: Saff, Cuma, Münâfikûn, Teğâbün, Talâk, Tahrîm, Mülk, Kalem, Hâkka, Meâric
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 61. SAFF SURESİ =====
export const surah061: QuranSurah = {
  number: 61, nameArabic: 'الصف', nameTurkish: 'Saff', nameEnglish: 'The Ranks',
  revelationType: 'Medeni', verseCount: 14, juz: [28],
  description: 'Saf bağlama, Allah yolunda cihad, İsa\'nın müjdesi',
  verses: [
    { number: 2, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ', turkish: 'Ey iman edenler! Yapmadığınız şeyleri niçin söylüyorsunuz?', topics: ['söz', 'amel', 'tutarlılık'] },
    { number: 3, arabic: 'كَبُرَ مَقْتًا عِندَ اللَّهِ أَن تَقُولُوا مَا لَا تَفْعَلُونَ', turkish: 'Yapmadığınız şeyleri söylemeniz Allah katında büyük bir gazap sebebidir.', topics: ['söz', 'amel', 'ikiyüzlülük'] },
    { number: 6, arabic: 'وَإِذْ قَالَ عِيسَى ابْنُ مَرْيَمَ يَا بَنِي إِسْرَائِيلَ إِنِّي رَسُولُ اللَّهِ إِلَيْكُم مُّصَدِّقًا لِّمَا بَيْنَ يَدَيَّ مِنَ التَّوْرَاةِ وَمُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ', turkish: 'Meryem oğlu Îsâ "Ey İsrailoğulları! Ben sizin için Allah\'ın elçisiyim; benden önce gelen Tevrat\'ı doğrulayıcı ve benden sonra gelecek Ahmed adında bir peygamberi müjdeleyici olarak geldim" demişti.', topics: ['isa', 'ahmed', 'muhammed', 'müjde'] },
    { number: 13, arabic: 'نَصْرٌ مِّنَ اللَّهِ وَفَتْحٌ قَرِيبٌ', turkish: 'Allah\'tan yardım ve yakın bir fetih.', topics: ['yardım', 'fetih'] },
    { number: 14, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا أَنصَارَ اللَّهِ', turkish: 'Ey iman edenler! Allah\'ın yardımcıları olun.', topics: ['yardım', 'allah'] },
  ]
};
registerSurah(surah061);

// ===== 62. CUMA SURESİ =====
export const surah062: QuranSurah = {
  number: 62, nameArabic: 'الجمعة', nameTurkish: 'Cuma', nameEnglish: 'Friday',
  revelationType: 'Medeni', verseCount: 11, juz: [28],
  description: 'Cuma namazı, ilim',
  verses: [
    { number: 2, arabic: 'هُوَ الَّذِي بَعَثَ فِي الْأُمِّيِّينَ رَسُولًا مِّنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ', turkish: 'Ümmiler arasından, kendilerinden bir peygamber gönderen O\'dur. Onlara ayetlerini okuyor, onları arındırıyor, onlara Kitab\'ı ve hikmeti öğretiyor.', topics: ['peygamber', 'tezkiye', 'ilim', 'hikmet'] },
    { number: 9, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ', turkish: 'Ey iman edenler! Cuma günü namaz için çağrı yapıldığında hemen Allah\'ı anmaya koşun ve alışverişi bırakın.', topics: ['cuma', 'namaz', 'ticaret'] },
    { number: 10, arabic: 'فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ', turkish: 'Namaz kılındıktan sonra yeryüzüne dağılın ve Allah\'ın lütfundan nasibinizi arayın.', topics: ['çalışma', 'rızık', 'cuma'] },
  ]
};
registerSurah(surah062);

// ===== 63. MÜNÂFIKÛN SURESİ =====
export const surah063: QuranSurah = {
  number: 63, nameArabic: 'المنافقون', nameTurkish: 'Münâfikûn', nameEnglish: 'The Hypocrites',
  revelationType: 'Medeni', verseCount: 11, juz: [28],
  description: 'Münafıkların özellikleri',
  verses: [
    { number: 9, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُلْهِكُمْ أَمْوَالُكُمْ وَلَا أَوْلَادُكُمْ عَن ذِكْرِ اللَّهِ وَمَن يَفْعَلْ ذَٰلِكَ فَأُولَٰئِكَ هُمُ الْخَاسِرُونَ', turkish: 'Ey iman edenler! Mallarınız ve çocuklarınız sizi Allah\'ı anmaktan alıkoymasın. Kim bunu yaparsa işte onlar ziyana uğrayanlardır.', topics: ['mal', 'çocuk', 'zikir', 'gaflet'] },
    { number: 10, arabic: 'وَأَنفِقُوا مِن مَّا رَزَقْنَاكُم مِّن قَبْلِ أَن يَأْتِيَ أَحَدَكُمُ الْمَوْتُ', turkish: 'Herhangi birinize ölüm gelmeden önce size verdiğimiz rızıktan infak edin.', topics: ['infak', 'ölüm', 'hazırlık'] },
  ]
};
registerSurah(surah063);

// ===== 64. TEĞÂBÜN SURESİ =====
export const surah064: QuranSurah = {
  number: 64, nameArabic: 'التغابن', nameTurkish: 'Teğâbün', nameEnglish: 'The Mutual Disillusion',
  revelationType: 'Medeni', verseCount: 18, juz: [28],
  description: 'Aldanma günü, imtihan, takva',
  verses: [
    { number: 14, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّ مِنْ أَزْوَاجِكُمْ وَأَوْلَادِكُمْ عَدُوًّا لَّكُمْ فَاحْذَرُوهُمْ وَإِن تَعْفُوا وَتَصْفَحُوا وَتَغْفِرُوا فَإِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ', turkish: 'Ey iman edenler! Eşleriniz ve çocuklarınız arasında sizin düşmanlarınız vardır, onlardan sakının. Ama affeder, kusurlarını görmezlikten gelir ve bağışlarsanız, şüphesiz Allah da bağışlayıcı ve merhametlidir.', topics: ['aile', 'af', 'dikkat'] },
    { number: 16, arabic: 'فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ وَاسْمَعُوا وَأَطِيعُوا وَأَنفِقُوا خَيْرًا لِّأَنفُسِكُمْ وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ', turkish: 'Gücünüz yettiğince Allah\'tan korkun. Dinleyin, itaat edin ve kendi iyiliğinize olarak infak edin. Kim nefsinin cimriliğinden korunursa işte onlar kurtuluşa erenlerdir.', topics: ['takva', 'infak', 'cimrilik', 'kurtuluş'] },
  ]
};
registerSurah(surah064);

// ===== 65. TALÂK SURESİ =====
export const surah065: QuranSurah = {
  number: 65, nameArabic: 'الطلاق', nameTurkish: 'Talâk', nameEnglish: 'The Divorce',
  revelationType: 'Medeni', verseCount: 12, juz: [28],
  description: 'Boşanma hükümleri, rızık, tevekkül',
  verses: [
    { number: 2, arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا', turkish: 'Kim Allah\'tan korkarsa O ona bir çıkış yolu yaratır.', topics: ['takva', 'çıkış yolu', 'umut'] },
    { number: 3, arabic: 'وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا', turkish: 'Onu beklemediği yerden rızıklandırır. Kim Allah\'a tevekkül ederse O ona yeter. Allah emrini yerine getiricidir. Allah her şey için bir ölçü koymuştur.', topics: ['tevekkül', 'rızık', 'kader', 'ölçü'] },
    { number: 7, arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا مَا آتَاهَا سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا', turkish: 'Allah hiç kimseyi verdiği imkândan fazlasıyla yükümlü tutmaz. Allah zorluğun ardından kolaylık verecektir.', topics: ['kolaylık', 'zorluk', 'sorumluluk'] },
  ]
};
registerSurah(surah065);

// ===== 66. TAHRÎM SURESİ =====
export const surah066: QuranSurah = {
  number: 66, nameArabic: 'التحريم', nameTurkish: 'Tahrîm', nameEnglish: 'The Prohibition',
  revelationType: 'Medeni', verseCount: 12, juz: [28],
  description: 'Haram kılma, tövbe, Meryem',
  verses: [
    { number: 6, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ', turkish: 'Ey iman edenler! Kendinizi ve ailenizi yakıtı insanlar ve taşlar olan ateşten koruyun.', topics: ['aile', 'cehennem', 'koruma', 'sorumluluk'] },
    { number: 8, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَّصُوحًا', turkish: 'Ey iman edenler! Allah\'a nasûh (samimi) bir tövbe ile tövbe edin.', topics: ['tövbe', 'nasuh', 'samimiyet'] },
    { number: 12, arabic: 'وَمَرْيَمَ ابْنَتَ عِمْرَانَ الَّتِي أَحْصَنَتْ فَرْجَهَا فَنَفَخْنَا فِيهِ مِن رُّوحِنَا وَصَدَّقَتْ بِكَلِمَاتِ رَبِّهَا وَكُتُبِهِ وَكَانَتْ مِنَ الْقَانِتِينَ', turkish: 'İmrân kızı Meryem\'i de (misal verdi); iffetini korumuştu. Biz ona ruhumuzdan üfledik. O Rabbinin sözlerini ve kitaplarını tasdik etti ve gönülden itaat edenlerdendi.', topics: ['meryem', 'iffet', 'itaat'] },
  ]
};
registerSurah(surah066);

// ===== 67. MÜLK SURESİ =====
export const surah067: QuranSurah = {
  number: 67, nameArabic: 'الملك', nameTurkish: 'Mülk', nameEnglish: 'The Sovereignty',
  revelationType: 'Mekki', verseCount: 30, juz: [29],
  description: 'Hükümranlık, ölüm-hayat, yaratılıştaki mükemmellik',
  verses: [
    { number: 1, arabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', turkish: 'Hükümranlık elinde olan Allah yücedir. O her şeye gücü yetendir.', topics: ['allah', 'mülk', 'kudret'] },
    { number: 2, arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا وَهُوَ الْعَزِيزُ الْغَفُورُ', turkish: 'O, hanginizin daha güzel amel işleyeceğini denemek için ölümü ve hayatı yaratandır. O Azîz\'dir, Gafûr\'dur.', topics: ['ölüm', 'hayat', 'imtihan', 'amel'] },
    { number: 3, arabic: 'الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ', turkish: 'Yedi göğü tabaka tabaka yaratan O\'dur. Rahmân\'ın yaratışında bir aykırılık göremezsin. Gözünü çevir bir bak, bir bozukluk görebilir misin?', topics: ['gök', 'yaratılış', 'mükemmellik'] },
    { number: 10, arabic: 'وَقَالُوا لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِي أَصْحَابِ السَّعِيرِ', turkish: '"Eğer kulak vermiş veya aklımızı kullanmış olsaydık cehennem halkı arasında olmazdık" derler.', topics: ['akıl', 'kulak', 'pişmanlık', 'cehennem'] },
    { number: 15, arabic: 'هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ', turkish: 'Yeryüzünü size boyun eğdiren O\'dur. O halde yeryüzünde dolaşın ve O\'nun rızkından yiyin.', topics: ['yeryüzü', 'rızık', 'çalışma'] },
  ]
};
registerSurah(surah067);

// ===== 68. KALEM SURESİ =====
export const surah068: QuranSurah = {
  number: 68, nameArabic: 'القلم', nameTurkish: 'Kalem', nameEnglish: 'The Pen',
  revelationType: 'Mekki', verseCount: 52, juz: [29],
  description: 'Kalem, ahlak, bahçe sahipleri',
  verses: [
    { number: 1, arabic: 'ن وَالْقَلَمِ وَمَا يَسْطُرُونَ', turkish: 'Nûn. Kaleme ve yazdıklarına yemin olsun.', topics: ['kalem', 'yazı', 'yemin'] },
    { number: 4, arabic: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ', turkish: 'Sen elbette büyük bir ahlak üzeresin.', topics: ['peygamber', 'ahlak'] },
  ]
};
registerSurah(surah068);

// ===== 69. HÂKKA SURESİ =====
export const surah069: QuranSurah = {
  number: 69, nameArabic: 'الحاقة', nameTurkish: 'Hâkka', nameEnglish: 'The Reality',
  revelationType: 'Mekki', verseCount: 52, juz: [29],
  description: 'Gerçekleşen kıyamet, hesap',
  verses: [
    { number: 19, arabic: 'فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ فَيَقُولُ هَاؤُمُ اقْرَءُوا كِتَابِيَهْ', turkish: 'Kitabı sağından verilen "Alın, kitabımı okuyun!" der.', topics: ['hesap', 'amel defteri', 'cennet'] },
    { number: 25, arabic: 'وَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِشِمَالِهِ فَيَقُولُ يَا لَيْتَنِي لَمْ أُوتَ كِتَابِيَهْ', turkish: 'Kitabı solundan verilen "Keşke kitabım bana verilmeseydi!" der.', topics: ['hesap', 'amel defteri', 'pişmanlık'] },
  ]
};
registerSurah(surah069);

// ===== 70. MEÂRİC SURESİ =====
export const surah070: QuranSurah = {
  number: 70, nameArabic: 'المعارج', nameTurkish: 'Meâric', nameEnglish: 'The Ascending Stairways',
  revelationType: 'Mekki', verseCount: 44, juz: [29],
  description: 'Yükseliş, insanın tabiatı, namaz',
  verses: [
    { number: 19, arabic: 'إِنَّ الْإِنسَانَ خُلِقَ هَلُوعًا', turkish: 'Gerçekten insan çok hırslı (ve sabırsız) yaratılmıştır.', topics: ['insan', 'hırs', 'sabırsızlık'] },
    { number: 20, arabic: 'إِذَا مَسَّهُ الشَّرُّ جَزُوعًا', turkish: 'Kendisine kötülük dokunduğunda sızlanır.', topics: ['sabır', 'sızlanma'] },
    { number: 21, arabic: 'وَإِذَا مَسَّهُ الْخَيْرُ مَنُوعًا', turkish: 'İyilik dokunduğunda ise cimrilik eder.', topics: ['cimrilik', 'hırs'] },
    { number: 22, arabic: 'إِلَّا الْمُصَلِّينَ', turkish: 'Ancak namaz kılanlar hariç.', topics: ['namaz', 'kurtuluş'] },
    { number: 23, arabic: 'الَّذِينَ هُمْ عَلَىٰ صَلَاتِهِمْ دَائِمُونَ', turkish: 'Onlar namazlarına devam edenlerdir.', topics: ['namaz', 'devamlılık'] },
  ]
};
registerSurah(surah070);
