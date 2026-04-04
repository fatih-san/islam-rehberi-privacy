// Sureler 51-60: Zâriyât, Tûr, Necm, Kamer, Rahmân, Vâkıa, Hadîd, Mücâdele, Haşr, Mümtehine
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 51. ZÂRİYÂT SURESİ =====
export const surah051: QuranSurah = {
  number: 51, nameArabic: 'الذاريات', nameTurkish: 'Zâriyât', nameEnglish: 'The Winnowing Winds',
  revelationType: 'Mekki', verseCount: 60, juz: [26, 27],
  description: 'Rüzgârlar, İbrahim\'in misafirleri',
  verses: [
    { number: 18, arabic: 'وَبِالْأَسْحَارِ هُمْ يَسْتَغْفِرُونَ', turkish: 'Seher vakitlerinde bağışlanma dilerlerdi.', topics: ['seher', 'istiğfar', 'gece'] },
    { number: 19, arabic: 'وَفِي أَمْوَالِهِمْ حَقٌّ لِّلسَّائِلِ وَالْمَحْرُومِ', turkish: 'Mallarında isteyenin ve (isteyemeyip) mahrum kalanın hakkı vardı.', topics: ['infak', 'yoksul', 'hak'] },
    { number: 49, arabic: 'وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ', turkish: 'Her şeyden çift çift yarattık ki düşünesiniz.', topics: ['çift', 'yaratılış', 'tefekkür'] },
    { number: 56, arabic: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ', turkish: 'Ben cinleri ve insanları ancak bana kulluk etsinler diye yarattım.', topics: ['ibadet', 'yaratılış amacı', 'kulluk'] },
    { number: 58, arabic: 'إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ', turkish: 'Şüphesiz Allah rızık verendir, güç ve kuvvet sahibidir.', topics: ['rızık', 'allah', 'rezzak'] },
  ]
};
registerSurah(surah051);

// ===== 52. TÛR SURESİ =====
export const surah052: QuranSurah = {
  number: 52, nameArabic: 'الطور', nameTurkish: 'Tûr', nameEnglish: 'The Mount',
  revelationType: 'Mekki', verseCount: 49, juz: [27],
  description: 'Tûr dağı, cennet nimetleri',
  verses: [
    { number: 21, arabic: 'وَالَّذِينَ آمَنُوا وَاتَّبَعَتْهُمْ ذُرِّيَّتُهُم بِإِيمَانٍ أَلْحَقْنَا بِهِمْ ذُرِّيَّتَهُمْ وَمَا أَلَتْنَاهُم مِّنْ عَمَلِهِم مِّن شَيْءٍ', turkish: 'İman edip zürriyetleri de iman ile kendilerine uyanlar... Onların zürriyetlerini de kendilerine kattık. Amellerinden hiçbir şey eksiltmedik.', topics: ['aile', 'zürriyet', 'cennet'] },
    { number: 48, arabic: 'وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا وَسَبِّحْ بِحَمْدِ رَبِّكَ حِينَ تَقُومُ', turkish: 'Rabbinin hükmüne sabret, çünkü sen gözlerimizin önündesin. Kalktığında Rabbini hamd ile tesbih et.', topics: ['sabır', 'tesbih', 'allah', 'gözetim'] },
  ]
};
registerSurah(surah052);

// ===== 53. NECM SURESİ =====
export const surah053: QuranSurah = {
  number: 53, nameArabic: 'النجم', nameTurkish: 'Necm', nameEnglish: 'The Star',
  revelationType: 'Mekki', verseCount: 62, juz: [27],
  description: 'Yıldız, Miraç, heva',
  verses: [
    { number: 3, arabic: 'وَمَا يَنطِقُ عَنِ الْهَوَىٰ', turkish: 'O hevâdan konuşmaz.', topics: ['peygamber', 'vahiy'] },
    { number: 4, arabic: 'إِنْ هُوَ إِلَّا وَحْيٌ يُوحَىٰ', turkish: 'O ancak kendisine vahyolunan bir vahiydir.', topics: ['vahiy', 'kuran'] },
    { number: 39, arabic: 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ', turkish: 'İnsana ancak çalışmasının karşılığı vardır.', topics: ['çalışma', 'emek', 'hak'] },
    { number: 40, arabic: 'وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ', turkish: 'Ve onun çalışması ileride görülecektir.', topics: ['çalışma', 'hesap'] },
    { number: 42, arabic: 'وَأَنَّ إِلَىٰ رَبِّكَ الْمُنتَهَىٰ', turkish: 'Son varış Rabbinedir.', topics: ['allah', 'dönüş'] },
    { number: 43, arabic: 'وَأَنَّهُ هُوَ أَضْحَكَ وَأَبْكَىٰ', turkish: 'Güldüren de ağlatan da O\'dur.', topics: ['allah', 'kudret'] },
    { number: 48, arabic: 'وَأَنَّهُ هُوَ أَغْنَىٰ وَأَقْنَىٰ', turkish: 'Zengin eden de yoksul bırakan da O\'dur.', topics: ['allah', 'rızık'] },
    { number: 62, arabic: 'فَاسْجُدُوا لِلَّهِ وَاعْبُدُوا', turkish: 'Allah\'a secde edin ve O\'na kulluk edin.', topics: ['secde', 'ibadet'] },
  ]
};
registerSurah(surah053);

// ===== 54. KAMER SURESİ =====
export const surah054: QuranSurah = {
  number: 54, nameArabic: 'القمر', nameTurkish: 'Kamer', nameEnglish: 'The Moon',
  revelationType: 'Mekki', verseCount: 55, juz: [27],
  description: 'Ayın yarılması, geçmiş kavimler, ibret',
  verses: [
    { number: 1, arabic: 'اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ', turkish: 'Kıyamet yaklaştı ve ay yarıldı.', topics: ['kıyamet', 'ay', 'mucize'] },
    { number: 17, arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ', turkish: 'Andolsun Kur\'an\'ı öğüt almak için kolaylaştırdık. Öğüt alan var mı?', topics: ['kuran', 'kolaylık', 'öğüt'] },
    { number: 49, arabic: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ', turkish: 'Biz her şeyi bir ölçüye göre yarattık.', topics: ['kader', 'ölçü', 'yaratılış'] },
  ]
};
registerSurah(surah054);

// ===== 55. RAHMÂN SURESİ =====
export const surah055: QuranSurah = {
  number: 55, nameArabic: 'الرحمن', nameTurkish: 'Rahmân', nameEnglish: 'The Most Merciful',
  revelationType: 'Medeni', verseCount: 78, juz: [27],
  description: 'Allah\'ın nimetleri, cennet, "hangi nimetleri yalanlayabilirsiniz"',
  verses: [
    { number: 1, arabic: 'الرَّحْمَٰنُ', turkish: 'Rahmân.', topics: ['allah', 'rahman'] },
    { number: 2, arabic: 'عَلَّمَ الْقُرْآنَ', turkish: 'Kur\'an\'ı öğretti.', topics: ['kuran', 'öğretme'] },
    { number: 3, arabic: 'خَلَقَ الْإِنسَانَ', turkish: 'İnsanı yarattı.', topics: ['yaratılış', 'insan'] },
    { number: 4, arabic: 'عَلَّمَهُ الْبَيَانَ', turkish: 'Ona beyanı (konuşmayı) öğretti.', topics: ['beyan', 'konuşma', 'nimet'] },
    { number: 5, arabic: 'الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ', turkish: 'Güneş ve ay bir hesaba göre hareket ederler.', topics: ['güneş', 'ay', 'hesap', 'bilim'] },
    { number: 7, arabic: 'وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ', turkish: 'Göğü yükseltti ve mizanı koydu.', topics: ['gök', 'mizan', 'denge'] },
    { number: 8, arabic: 'أَلَّا تَطْغَوْا فِي الْمِيزَانِ', turkish: 'Tartıda taşkınlık etmeyin.', topics: ['adalet', 'mizan'] },
    { number: 9, arabic: 'وَأَقِيمُوا الْوَزْنَ بِالْقِسْطِ وَلَا تُخْسِرُوا الْمِيزَانَ', turkish: 'Tartıyı adaletle yapın, tartıda eksiltme yapmayın.', topics: ['adalet', 'tartı', 'dürüstlük'] },
    { number: 13, arabic: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ', turkish: 'Rabbinizin nimetlerinden hangisini yalanlayabilirsiniz?', topics: ['nimet', 'şükür'] },
    { number: 19, arabic: 'مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ', turkish: 'İki denizi salıverdi birbirine kavuşuyorlar.', topics: ['deniz', 'bilim', 'mucize'] },
    { number: 20, arabic: 'بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ', turkish: 'Aralarında bir engel vardır, birbirlerinin sınırını aşamazlar.', topics: ['deniz', 'berzah', 'bilim'] },
    { number: 26, arabic: 'كُلُّ مَنْ عَلَيْهَا فَانٍ', turkish: 'Yeryüzündeki her şey fanidir.', topics: ['fanilik', 'ölüm'] },
    { number: 27, arabic: 'وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ', turkish: 'Ancak celal ve ikram sahibi Rabbinin zâtı bâki kalacaktır.', topics: ['allah', 'beka', 'celal', 'ikram'] },
    { number: 33, arabic: 'يَا مَعْشَرَ الْجِنِّ وَالْإِنسِ إِنِ اسْتَطَعْتُمْ أَن تَنفُذُوا مِنْ أَقْطَارِ السَّمَاوَاتِ وَالْأَرْضِ فَانفُذُوا لَا تَنفُذُونَ إِلَّا بِسُلْطَانٍ', turkish: 'Ey cin ve insan toplulukları! Göklerin ve yerin sınırlarını aşıp geçmeye gücünüz yetiyorsa geçin. Ancak bir güç olmadan geçemezsiniz.', topics: ['uzay', 'güç', 'cin', 'insan'] },
    { number: 60, arabic: 'هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ', turkish: 'İyiliğin karşılığı iyilikten başka bir şey midir?', topics: ['ihsan', 'iyilik', 'mükâfat'] },
  ]
};
registerSurah(surah055);

// ===== 56. VÂKIA SURESİ =====
export const surah056: QuranSurah = {
  number: 56, nameArabic: 'الواقعة', nameTurkish: 'Vâkıa', nameEnglish: 'The Event',
  revelationType: 'Mekki', verseCount: 96, juz: [27],
  description: 'Kıyamet, üç grup insan, cennet ve cehennem',
  verses: [
    { number: 7, arabic: 'وَكُنتُمْ أَزْوَاجًا ثَلَاثَةً', turkish: 'Üç sınıf olursunuz.', topics: ['kıyamet', 'gruplar'] },
    { number: 10, arabic: 'وَالسَّابِقُونَ السَّابِقُونَ', turkish: 'Öne geçenler, öne geçenlerdir.', topics: ['sabıkun', 'hayır'] },
    { number: 11, arabic: 'أُولَٰئِكَ الْمُقَرَّبُونَ', turkish: 'İşte onlar (Allah\'a) yaklaştırılmış olanlardır.', topics: ['mukarrebun', 'cennet'] },
    { number: 57, arabic: 'نَحْنُ خَلَقْنَاكُمْ فَلَوْلَا تُصَدِّقُونَ', turkish: 'Sizi biz yarattık. Hâlâ tasdik etmez misiniz?', topics: ['yaratılış', 'iman'] },
    { number: 63, arabic: 'أَفَرَأَيْتُم مَّا تَحْرُثُونَ', turkish: 'Ektiğinizi gördünüz mü?', topics: ['tarım', 'nimet'] },
    { number: 68, arabic: 'أَفَرَأَيْتُمُ الْمَاءَ الَّذِي تَشْرَبُونَ', turkish: 'İçtiğiniz suyu gördünüz mü?', topics: ['su', 'nimet'] },
    { number: 71, arabic: 'أَفَرَأَيْتُمُ النَّارَ الَّتِي تُورُونَ', turkish: 'Yaktığınız ateşi gördünüz mü?', topics: ['ateş', 'nimet'] },
    { number: 77, arabic: 'إِنَّهُ لَقُرْآنٌ كَرِيمٌ', turkish: 'Bu şüphesiz değerli bir Kur\'an\'dır.', topics: ['kuran', 'değer'] },
    { number: 79, arabic: 'لَّا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ', turkish: 'Ona ancak temiz olanlar dokunabilir.', topics: ['kuran', 'temizlik', 'abdest'] },
  ]
};
registerSurah(surah056);

// ===== 57. HADÎD SURESİ =====
export const surah057: QuranSurah = {
  number: 57, nameArabic: 'الحديد', nameTurkish: 'Hadîd', nameEnglish: 'The Iron',
  revelationType: 'Medeni', verseCount: 29, juz: [27],
  description: 'Demir, infak, dünya hayatı, Allah\'ın sıfatları',
  verses: [
    { number: 3, arabic: 'هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ', turkish: 'O Evvel\'dir, Âhir\'dir, Zâhir\'dir, Bâtın\'dır. O her şeyi bilendir.', topics: ['allah', 'evvel', 'ahir', 'zahir', 'batın', 'esmaül hüsna'] },
    { number: 4, arabic: 'هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا وَمَا يَنزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ', turkish: 'Gökleri ve yeri altı günde yaratan, sonra Arş\'a istiva eden O\'dur. Yere gireni, ondan çıkanı, gökten ineni, oraya yükseleni bilir. Nerede olsanız O sizinle beraberdir.', topics: ['yaratılış', 'arş', 'allah', 'beraberlik'] },
    { number: 16, arabic: 'أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ', turkish: 'İman edenlerin kalplerinin Allah\'ın zikrine ve inen hakka karşı huşu duyma zamanı gelmedi mi?', topics: ['huşu', 'kalp', 'zikir'] },
    { number: 20, arabic: 'اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا لَعِبٌ وَلَهْوٌ وَزِينَةٌ وَتَفَاخُرٌ بَيْنَكُمْ وَتَكَاثُرٌ فِي الْأَمْوَالِ وَالْأَوْلَادِ', turkish: 'Bilin ki dünya hayatı bir oyun, eğlence, süs, aranızda övünme ve mal ve evlat çoğaltma yarışıdır.', topics: ['dünya', 'oyun', 'mal', 'övünme'] },
    { number: 22, arabic: 'مَا أَصَابَ مِن مُّصِيبَةٍ فِي الْأَرْضِ وَلَا فِي أَنفُسِكُمْ إِلَّا فِي كِتَابٍ مِّن قَبْلِ أَن نَّبْرَأَهَا', turkish: 'Yeryüzünde ve kendi nefislerinizde başınıza gelen hiçbir musibet yoktur ki biz onu yaratmadan önce bir kitapta yazılmış olmasın.', topics: ['kader', 'musibet', 'tevekkül'] },
    { number: 23, arabic: 'لِّكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ', turkish: 'Elinizden çıkana üzülmeyesiniz ve size verilene sevinip şımarmayasınız diye.', topics: ['sabır', 'şükür', 'denge', 'kader'] },
    { number: 25, arabic: 'وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ', turkish: 'Demiri de indirdik. Onda büyük bir kuvvet ve insanlar için faydalar vardır.', topics: ['demir', 'bilim', 'fayda'] },
  ]
};
registerSurah(surah057);

// ===== 58. MÜCÂDELE SURESİ =====
export const surah058: QuranSurah = {
  number: 58, nameArabic: 'المجادلة', nameTurkish: 'Mücâdele', nameEnglish: 'The Pleading Woman',
  revelationType: 'Medeni', verseCount: 22, juz: [28],
  description: 'Tartışma, gizli konuşma, Allah\'ın ilmi',
  verses: [
    { number: 7, arabic: 'أَلَمْ تَرَ أَنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَا يَكُونُ مِن نَّجْوَىٰ ثَلَاثَةٍ إِلَّا هُوَ رَابِعُهُمْ وَلَا خَمْسَةٍ إِلَّا هُوَ سَادِسُهُمْ', turkish: 'Görmedin mi ki Allah göklerdeki ve yerdeki her şeyi bilir? Üç kişinin gizli konuştuğu yerde mutlaka O dördüncüleridir, beş kişinin yanında mutlaka O altıncılarıdır.', topics: ['allah', 'ilim', 'beraberlik'] },
    { number: 11, arabic: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ', turkish: 'Allah içinizden iman edenleri ve ilim verilenleri derecelerle yükseltir.', topics: ['ilim', 'iman', 'derece'] },
  ]
};
registerSurah(surah058);

// ===== 59. HAŞR SURESİ =====
export const surah059: QuranSurah = {
  number: 59, nameArabic: 'الحشر', nameTurkish: 'Haşr', nameEnglish: 'The Exile',
  revelationType: 'Medeni', verseCount: 24, juz: [28],
  description: 'Sürgün, fey, Allah\'ın isimleri',
  verses: [
    { number: 9, arabic: 'وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ', turkish: 'Kendileri ihtiyaç içinde olsalar bile başkalarını kendilerine tercih ederler. Kim nefsinin cimriliğinden korunursa işte onlar kurtuluşa erenlerdir.', topics: ['îsar', 'cömertlik', 'cimrilik', 'kurtuluş'] },
    { number: 18, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ وَاتَّقُوا اللَّهَ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ', turkish: 'Ey iman edenler! Allah\'tan korkun. Herkes yarın için ne hazırladığına baksın. Allah\'tan korkun. Allah yaptıklarınızdan haberdardır.', topics: ['takva', 'muhasebe', 'ahiret'] },
    { number: 19, arabic: 'وَلَا تَكُونُوا كَالَّذِينَ نَسُوا اللَّهَ فَأَنسَاهُمْ أَنفُسَهُمْ أُولَٰئِكَ هُمُ الْفَاسِقُونَ', turkish: 'Allah\'ı unutan ve bu yüzden Allah\'ın da onlara kendilerini unutturduğu kimseler gibi olmayın. Onlar fâsıklardır.', topics: ['allah', 'unutma', 'nefis'] },
    { number: 22, arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ هُوَ الرَّحْمَٰنُ الرَّحِيمُ', turkish: 'O, kendisinden başka ilah olmayan Allah\'tır. Gaybı da görünen âlemi de bilendir. O Rahmân\'dır, Rahîm\'dir.', topics: ['allah', 'tevhid', 'esmaül hüsna', 'gayb'] },
    { number: 23, arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ', turkish: 'O, kendisinden başka ilah olmayan Allah\'tır. Melik\'tir, Kuddûs\'tür, Selâm\'dır, Mü\'min\'dir, Müheymin\'dir, Azîz\'dir, Cebbâr\'dır, Mütekebbir\'dir. Allah müşriklerin ortak koştuklarından münezzehtir.', topics: ['allah', 'esmaül hüsna', 'tevhid'] },
    { number: 24, arabic: 'هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ وَهُوَ الْعَزِيزُ الْحَكِيمُ', turkish: 'O Allah\'tır, Hâlık\'tır, Bâri\'dir, Musavvir\'dir. En güzel isimler O\'nundur. Göklerde ve yerde ne varsa O\'nu tesbih eder. O Azîz\'dir, Hakîm\'dir.', topics: ['allah', 'esmaül hüsna', 'yaratılış', 'tesbih'] },
  ]
};
registerSurah(surah059);

// ===== 60. MÜMTEHİNE SURESİ =====
export const surah060: QuranSurah = {
  number: 60, nameArabic: 'الممتحنة', nameTurkish: 'Mümtehine', nameEnglish: 'The Woman Examined',
  revelationType: 'Medeni', verseCount: 13, juz: [28],
  description: 'İmtihan, dostluk, düşmanlık sınırları',
  verses: [
    { number: 7, arabic: 'عَسَى اللَّهُ أَن يَجْعَلَ بَيْنَكُمْ وَبَيْنَ الَّذِينَ عَادَيْتُم مِّنْهُم مَّوَدَّةً وَاللَّهُ قَدِيرٌ وَاللَّهُ غَفُورٌ رَّحِيمٌ', turkish: 'Allah sizinle düşmanlarınız arasına sevgi koyabilir. Allah güçlüdür, bağışlayıcı ve merhametlidir.', topics: ['barış', 'sevgi', 'allah'] },
    { number: 8, arabic: 'لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ', turkish: 'Allah, sizinle din uğrunda savaşmayan ve sizi yurtlarınızdan çıkarmayanlara iyilik etmenizi ve onlara adil davranmanızı yasaklamaz. Allah adil davrananları sever.', topics: ['adalet', 'barış', 'hoşgörü', 'iyilik'] },
  ]
};
registerSurah(surah060);
