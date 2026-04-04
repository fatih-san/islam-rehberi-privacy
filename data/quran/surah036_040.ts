// Sureler 36-40: Yâsîn, Sâffât, Sâd, Zümer, Mü'min — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 36. YÂSÎN SURESİ =====
export const surah036: QuranSurah = {
  number: 36, nameArabic: 'يس', nameTurkish: 'Yâsîn', nameEnglish: 'Ya-Sin',
  revelationType: 'Mekki', verseCount: 83, juz: [22, 23],
  description: 'Kur\'an\'ın kalbi, ölüm ve diriliş, deliller',
  verses: [
    { number: 1, arabic: 'يس', turkish: 'Yâ Sîn.', topics: ['huruf-u mukattaa'] },
    { number: 2, arabic: 'وَالْقُرْآنِ الْحَكِيمِ', turkish: 'Hikmetli Kur\'an\'a yemin olsun ki...', topics: ['kuran', 'hikmet'] },
    { number: 3, arabic: 'إِنَّكَ لَمِنَ الْمُرْسَلِينَ', turkish: 'Sen elbette gönderilmiş peygamberlerdensin.', topics: ['peygamber'] },
    { number: 4, arabic: 'عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ', turkish: 'Dosdoğru yol üzeresin.', topics: ['sırat-ı müstakim'] },
    { number: 9, arabic: 'وَجَعَلْنَا مِن بَيْنِ أَيْدِيهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ', turkish: 'Önlerinden bir sed, arkalarından bir sed çektik de onları örttük, artık göremezler.', topics: ['gaflet', 'basiret'] },
    { number: 12, arabic: 'إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُّبِينٍ', turkish: 'Ölüleri ancak biz diriltiriz. Onların işlediklerini ve bıraktıkları izleri yazarız. Her şeyi apaçık bir kitapta sayıp dökmüşüzdür.', topics: ['diriliş', 'hesap', 'iz'] },
    { number: 33, arabic: 'وَآيَةٌ لَّهُمُ الْأَرْضُ الْمَيْتَةُ أَحْيَيْنَاهَا وَأَخْرَجْنَا مِنْهَا حَبًّا فَمِنْهُ يَأْكُلُونَ', turkish: 'Ölü toprak onlar için bir ayettir. Onu diriltir, ondan taneler çıkarırız da ondan yerler.', topics: ['diriliş', 'tarım', 'nimet'] },
    { number: 36, arabic: 'سُبْحَانَ الَّذِي خَلَقَ الْأَزْوَاجَ كُلَّهَا مِمَّا تُنبِتُ الْأَرْضُ وَمِنْ أَنفُسِهِمْ وَمِمَّا لَا يَعْلَمُونَ', turkish: 'Yerin bitirdiklerinden, kendilerinden ve bilmediklerinden bütün çiftleri yaratan Allah münezzehtir.', topics: ['yaratılış', 'çift'] },
    { number: 38, arabic: 'وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ', turkish: 'Güneş kendisi için belirlenen yerde akar. Bu Azîz ve Alîm olan Allah\'ın takdiridir.', topics: ['güneş', 'kader', 'allah'] },
    { number: 40, arabic: 'لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ', turkish: 'Ne güneş aya yetişebilir, ne de gece gündüzü geçer. Her biri bir yörüngede yüzer.', topics: ['güneş', 'ay', 'yörünge', 'bilim'] },
    { number: 58, arabic: 'سَلَامٌ قَوْلًا مِّن رَّبٍّ رَّحِيمٍ', turkish: 'Rahîm olan Rabden bir selam vardır.', topics: ['cennet', 'selam', 'rahmet'] },
    { number: 78, arabic: 'وَضَرَبَ لَنَا مَثَلًا وَنَسِيَ خَلْقَهُ قَالَ مَن يُحْيِي الْعِظَامَ وَهِيَ رَمِيمٌ', turkish: 'Kendi yaratılışını unutarak bize bir misal getirdi: "Şu çürümüş kemikleri kim diriltecek?" dedi.', topics: ['diriliş', 'yaratılış'] },
    { number: 79, arabic: 'قُلْ يُحْيِيهَا الَّذِي أَنشَأَهَا أَوَّلَ مَرَّةٍ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ', turkish: 'De ki: "Onları ilk defa yaratan diriltecek. O her yaratılışı bilendir."', topics: ['diriliş', 'allah'] },
    { number: 82, arabic: 'إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ', turkish: 'O bir şeyi dilediğinde buyruğu sadece "Ol!" demektir; hemen oluverir.', topics: ['allah', 'kudret', 'kun feyekun'] },
    { number: 83, arabic: 'فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ', turkish: 'Her şeyin mülkü (hükümranlığı) elinde olan Allah münezzehtir ve O\'na döndürüleceksiniz.', topics: ['allah', 'mülk', 'dönüş'] },
  ]
};
registerSurah(surah036);

// ===== 37. SÂFFÂT SURESİ =====
export const surah037: QuranSurah = {
  number: 37, nameArabic: 'الصافات', nameTurkish: 'Sâffât', nameEnglish: 'Those Ranged in Ranks',
  revelationType: 'Mekki', verseCount: 182, juz: [23],
  description: 'Melekler, peygamber kıssaları, İbrahim\'in oğlu',
  verses: [
    { number: 4, arabic: 'إِنَّ إِلَٰهَكُمْ لَوَاحِدٌ', turkish: 'Şüphesiz ilahınız birdir.', topics: ['tevhid'] },
    { number: 5, arabic: 'رَّبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا وَرَبُّ الْمَشَارِقِ', turkish: 'Göklerin, yerin ve ikisi arasındakilerin Rabbi, doğuların da Rabbidir.', topics: ['allah', 'rab'] },
    { number: 100, arabic: 'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ', turkish: '(İbrahim:) "Rabbim! Bana salihlerden (bir evlat) bağışla."', topics: ['ibrahim', 'dua', 'evlat'] },
    { number: 102, arabic: 'فَلَمَّا بَلَغَ مَعَهُ السَّعْيَ قَالَ يَا بُنَيَّ إِنِّي أَرَىٰ فِي الْمَنَامِ أَنِّي أَذْبَحُكَ فَانظُرْ مَاذَا تَرَىٰ قَالَ يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ', turkish: '(Oğlu) koşacak çağa erişince "Yavrucuğum! Rüyamda seni boğazladığımı görüyorum. Bir bak ne dersin?" dedi. (Oğlu) "Babacığım! Emrolunduğunu yap. İnşallah beni sabredenlerden bulacaksın" dedi.', topics: ['ibrahim', 'ismail', 'kurban', 'itaat', 'sabır'] },
    { number: 107, arabic: 'وَفَدَيْنَاهُ بِذِبْحٍ عَظِيمٍ', turkish: 'Biz ona büyük bir kurban fidye verdik.', topics: ['kurban', 'fidye', 'ibrahim'] },
    { number: 180, arabic: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ', turkish: 'İzzet sahibi Rabbin onların nitelemelerinden münezzehtir.', topics: ['allah', 'tenzih'] },
    { number: 181, arabic: 'وَسَلَامٌ عَلَى الْمُرْسَلِينَ', turkish: 'Gönderilmiş peygamberlere selam olsun.', topics: ['peygamber', 'selam'] },
    { number: 182, arabic: 'وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', turkish: 'Âlemlerin Rabbi Allah\'a hamd olsun.', topics: ['hamd', 'allah'] },
  ]
};
registerSurah(surah037);

// ===== 38. SÂD SURESİ =====
export const surah038: QuranSurah = {
  number: 38, nameArabic: 'ص', nameTurkish: 'Sâd', nameEnglish: 'Sad',
  revelationType: 'Mekki', verseCount: 88, juz: [23],
  description: 'Hz. Davud, Hz. Süleyman, Hz. Eyyub, İblis',
  verses: [
    { number: 17, arabic: 'اصْبِرْ عَلَىٰ مَا يَقُولُونَ وَاذْكُرْ عَبْدَنَا دَاوُودَ ذَا الْأَيْدِ إِنَّهُ أَوَّابٌ', turkish: 'Onların söylediklerine sabret ve güçlü kulumuz Dâvûd\'u an. O daima Allah\'a yönelirdi.', topics: ['sabır', 'davud', 'tövbe'] },
    { number: 24, arabic: 'وَظَنَّ دَاوُودُ أَنَّمَا فَتَنَّاهُ فَاسْتَغْفَرَ رَبَّهُ وَخَرَّ رَاكِعًا وَأَنَابَ', turkish: 'Dâvûd kendisini denediğimizi anladı; Rabbinden bağışlanma diledi, rükûya kapanıp tövbe etti.', topics: ['davud', 'istiğfar', 'tövbe'] },
    { number: 26, arabic: 'يَا دَاوُودُ إِنَّا جَعَلْنَاكَ خَلِيفَةً فِي الْأَرْضِ فَاحْكُم بَيْنَ النَّاسِ بِالْحَقِّ وَلَا تَتَّبِعِ الْهَوَىٰ فَيُضِلَّكَ عَن سَبِيلِ اللَّهِ', turkish: '"Ey Dâvûd! Biz seni yeryüzünde halife kıldık. İnsanlar arasında hak ile hükmet. Hevâya uyma, sonra seni Allah yolundan saptırır."', topics: ['halifelik', 'adalet', 'heva'] },
    { number: 29, arabic: 'كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ', turkish: 'Sana indirdiğimiz mübarek bir Kitaptır. Ayetlerini düşünsünler ve akıl sahipleri öğüt alsınlar.', topics: ['kuran', 'tefekkür', 'akıl'] },
    { number: 44, arabic: 'وَخُذْ بِيَدِكَ ضِغْثًا فَاضْرِب بِّهِ وَلَا تَحْنَثْ إِنَّا وَجَدْنَاهُ صَابِرًا نِّعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ', turkish: '"Eline bir demet sap al da onunla vur, yeminini bozma." Gerçekten biz onu sabreden bulduk. Ne güzel kuldu! Daima Allah\'a yönelirdi.', topics: ['eyyub', 'sabır', 'yemin'] },
    { number: 82, arabic: 'قَالَ فَبِعِزَّتِكَ لَأُغْوِيَنَّهُمْ أَجْمَعِينَ', turkish: '(İblis) "Senin izzetine yemin olsun ki onların hepsini azdıracağım" dedi.', topics: ['iblis', 'şeytan', 'saptırma'] },
    { number: 83, arabic: 'إِلَّا عِبَادَكَ مِنْهُمُ الْمُخْلَصِينَ', turkish: '"Ancak aralarındaki ihlaslı kulların hariç."', topics: ['ihlas', 'şeytan'] },
  ]
};
registerSurah(surah038);

// ===== 39. ZÜMER SURESİ =====
export const surah039: QuranSurah = {
  number: 39, nameArabic: 'الزمر', nameTurkish: 'Zümer', nameEnglish: 'The Groups',
  revelationType: 'Mekki', verseCount: 75, juz: [23, 24],
  description: 'İhlas, tövbe, rahmet, gruplar halinde cennet/cehennem',
  verses: [
    { number: 9, arabic: 'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ إِنَّمَا يَتَذَكَّرُ أُولُو الْأَلْبَابِ', turkish: 'De ki: "Bilenlerle bilmeyenler bir olur mu? Ancak akıl sahipleri düşünüp öğüt alır."', topics: ['ilim', 'akıl', 'bilgi'] },
    { number: 10, arabic: 'قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا رَبَّكُمْ لِلَّذِينَ أَحْسَنُوا فِي هَٰذِهِ الدُّنْيَا حَسَنَةٌ وَأَرْضُ اللَّهِ وَاسِعَةٌ إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ', turkish: 'De ki: "Ey iman eden kullarım! Rabbinizden korkun. Bu dünyada iyilik edenlere iyilik vardır. Allah\'ın yeri geniştir. Sabredenlere mükâfatları hesapsız ödenecektir."', topics: ['sabır', 'mükâfat', 'ihsan'] },
    { number: 22, arabic: 'أَفَمَن شَرَحَ اللَّهُ صَدْرَهُ لِلْإِسْلَامِ فَهُوَ عَلَىٰ نُورٍ مِّن رَّبِّهِ', turkish: 'Allah\'ın göğsünü İslam\'a açtığı ve Rabbinden bir nur üzere olan kimse (kalbi katılaşan gibi midir)?', topics: ['hidayet', 'nur', 'kalp'] },
    { number: 53, arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ', turkish: 'De ki: "Ey kendi nefisleri aleyhine aşırı giden kullarım! Allah\'ın rahmetinden ümit kesmeyin. Allah bütün günahları bağışlar. Muhakkak O çok bağışlayıcı, çok merhamet edicidir."', topics: ['rahmet', 'mağfiret', 'tövbe', 'ümit', 'günahlar'] },
    { number: 54, arabic: 'وَأَنِيبُوا إِلَىٰ رَبِّكُمْ وَأَسْلِمُوا لَهُ مِن قَبْلِ أَن يَأْتِيَكُمُ الْعَذَابُ ثُمَّ لَا تُنصَرُونَ', turkish: 'Azap gelmeden önce Rabbinize dönün, O\'na teslim olun. Sonra size yardım edilmez.', topics: ['tövbe', 'teslim'] },
    { number: 71, arabic: 'وَسِيقَ الَّذِينَ كَفَرُوا إِلَىٰ جَهَنَّمَ زُمَرًا', turkish: 'İnkâr edenler gruplar halinde cehenneme sevk edilirler.', topics: ['cehennem', 'ahiret'] },
    { number: 73, arabic: 'وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا حَتَّىٰ إِذَا جَاءُوهَا وَفُتِحَتْ أَبْوَابُهَا وَقَالَ لَهُمْ خَزَنَتُهَا سَلَامٌ عَلَيْكُمْ طِبْتُمْ فَادْخُلُوهَا خَالِدِينَ', turkish: 'Rablerine karşı gelmekten sakınanlar da gruplar halinde cennete sevk edilir. Oraya varıp kapıları açıldığında bekçileri "Selam size, hoş geldiniz! Giriniz ebediyen kalacaksınız" der.', topics: ['cennet', 'selam', 'takva'] },
  ]
};
registerSurah(surah039);

// ===== 40. MÜ'MİN (GÂFİR) SURESİ =====
export const surah040: QuranSurah = {
  number: 40, nameArabic: 'غافر', nameTurkish: 'Mü\'min (Gâfir)', nameEnglish: 'The Forgiver',
  revelationType: 'Mekki', verseCount: 85, juz: [24],
  description: 'Firavun\'un mümin akrabası, dua, bağışlama',
  verses: [
    { number: 7, arabic: 'الَّذِينَ يَحْمِلُونَ الْعَرْشَ وَمَنْ حَوْلَهُ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ وَيُؤْمِنُونَ بِهِ وَيَسْتَغْفِرُونَ لِلَّذِينَ آمَنُوا رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ', turkish: 'Arşı taşıyanlar ve çevresindekiler Rablerini hamd ile tesbih ederler, O\'na iman ederler ve iman edenler için bağışlanma dilerler: "Rabbimiz! Sen her şeyi rahmet ve ilimle kuşattın. Tövbe edip senin yoluna uyanlara mağfiret et ve onları cehennem azabından koru."', topics: ['arş', 'melek', 'istiğfar', 'dua', 'rahmet'] },
    { number: 28, arabic: 'وَقَالَ رَجُلٌ مُّؤْمِنٌ مِّنْ آلِ فِرْعَوْنَ يَكْتُمُ إِيمَانَهُ أَتَقْتُلُونَ رَجُلًا أَن يَقُولَ رَبِّيَ اللَّهُ', turkish: 'Firavun ailesinden imanını gizleyen mümin bir adam "Rabbim Allah\'tır dedi diye bir adamı öldürüyor musunuz?" dedi.', topics: ['iman', 'cesaret', 'firavun'] },
    { number: 44, arabic: 'فَسَتَذْكُرُونَ مَا أَقُولُ لَكُمْ وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ', turkish: 'Size söylediğimi hatırlayacaksınız. Ben işimi Allah\'a havale ediyorum. Allah kullarını görendir.', topics: ['tevekkül', 'tefviz', 'allah'] },
    { number: 60, arabic: 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ', turkish: 'Rabbiniz "Bana dua edin, size cevap vereyim. Bana kulluk etmekten büyüklenen kimseler aşağılanmış olarak cehenneme gireceklerdir" dedi.', topics: ['dua', 'icabet', 'kibir'] },
  ]
};
registerSurah(surah040);
