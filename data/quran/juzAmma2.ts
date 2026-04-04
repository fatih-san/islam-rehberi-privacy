// Cüz Amma — Kalan Sureler (79-92, 98, 100-102) — Tam Metin
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 79. NÂZİÂT SURESİ =====
export const surah079: QuranSurah = {
  number: 79, nameArabic: 'النازعات', nameTurkish: 'Nâziât', nameEnglish: 'Those Who Drag Forth',
  revelationType: 'Mekki', verseCount: 46, juz: [30],
  description: 'Çekip çıkaranlar, kıyamet, Hz. Musa, Firavun',
  verses: [
    { number: 1, arabic: 'وَالنَّازِعَاتِ غَرْقًا', turkish: 'Şiddetle çekip çıkaranlara andolsun.', topics: ['yemin', 'melek'] },
    { number: 2, arabic: 'وَالنَّاشِطَاتِ نَشْطًا', turkish: 'Usulca çözüp alanlara,', topics: ['melek'] },
    { number: 3, arabic: 'وَالسَّابِحَاتِ سَبْحًا', turkish: 'Yüzüp yüzüp gidenlere,', topics: ['melek'] },
    { number: 4, arabic: 'فَالسَّابِقَاتِ سَبْقًا', turkish: 'Yarışıp öne geçenlere,', topics: ['melek'] },
    { number: 5, arabic: 'فَالْمُدَبِّرَاتِ أَمْرًا', turkish: 'İşleri çekip çevirenlere andolsun ki,', topics: ['melek', 'idare'] },
    { number: 6, arabic: 'يَوْمَ تَرْجُفُ الرَّاجِفَةُ', turkish: 'O gün sarsıcı olan sarsacak.', topics: ['kıyamet'] },
    { number: 7, arabic: 'تَتْبَعُهَا الرَّادِفَةُ', turkish: 'Onu peşinden gelen takip edecek.', topics: ['kıyamet'] },
    { number: 8, arabic: 'قُلُوبٌ يَوْمَئِذٍ وَاجِفَةٌ', turkish: 'O gün kalpler titreyecektir.', topics: ['kıyamet', 'korku'] },
    { number: 9, arabic: 'أَبْصَارُهَا خَاشِعَةٌ', turkish: 'Gözleri düşük olacaktır.', topics: ['kıyamet'] },
    { number: 10, arabic: 'يَقُولُونَ أَإِنَّا لَمَرْدُودُونَ فِي الْحَافِرَةِ', turkish: 'Diyorlar ki: "Biz eski hâlimize mi döndürüleceğiz?"', topics: ['inkâr', 'diriliş'] },
    { number: 11, arabic: 'أَإِذَا كُنَّا عِظَامًا نَّخِرَةً', turkish: '"Çürümüş kemikler olduktan sonra mı?"', topics: ['inkâr', 'diriliş'] },
    { number: 12, arabic: 'قَالُوا تِلْكَ إِذًا كَرَّةٌ خَاسِرَةٌ', turkish: '"O takdirde bu hüsranlı bir dönüş olur" dediler.', topics: ['inkâr'] },
    { number: 13, arabic: 'فَإِنَّمَا هِيَ زَجْرَةٌ وَاحِدَةٌ', turkish: 'Oysa o, bir tek haykırıştan ibarettir.', topics: ['kıyamet', 'sur'] },
    { number: 14, arabic: 'فَإِذَا هُم بِالسَّاهِرَةِ', turkish: 'Bir de bakarsın onlar dümdüz yerdedirler.', topics: ['kıyamet', 'diriliş'] },
    { number: 15, arabic: 'هَلْ أَتَاكَ حَدِيثُ مُوسَىٰ', turkish: 'Mûsâ\'nın haberi sana geldi mi?', topics: ['musa', 'peygamber'] },
    { number: 16, arabic: 'إِذْ نَادَاهُ رَبُّهُ بِالْوَادِ الْمُقَدَّسِ طُوًى', turkish: 'Hani Rabbi ona kutsal vadide, Tuvâ\'da seslenmişti:', topics: ['musa', 'tur', 'vahiy'] },
    { number: 17, arabic: 'اذْهَبْ إِلَىٰ فِرْعَوْنَ إِنَّهُ طَغَىٰ', turkish: '"Firavun\'a git! Çünkü o azmıştır."', topics: ['firavun', 'tebliğ', 'azgınlık'] },
    { number: 18, arabic: 'فَقُلْ هَل لَّكَ إِلَىٰ أَن تَزَكَّىٰ', turkish: '"Ona de ki: Arınmak ister misin?"', topics: ['tebliğ', 'arınma'] },
    { number: 19, arabic: 'وَأَهْدِيَكَ إِلَىٰ رَبِّكَ فَتَخْشَىٰ', turkish: '"Seni Rabbine yönelteyim de O\'na saygı duyasın?"', topics: ['hidayet', 'haşyet'] },
    { number: 20, arabic: 'فَأَرَاهُ الْآيَةَ الْكُبْرَىٰ', turkish: 'Ve ona büyük mucizeyi gösterdi.', topics: ['mucize', 'musa'] },
    { number: 21, arabic: 'فَكَذَّبَ وَعَصَىٰ', turkish: 'Fakat o yalanladı ve isyan etti.', topics: ['firavun', 'inkâr'] },
    { number: 22, arabic: 'ثُمَّ أَدْبَرَ يَسْعَىٰ', turkish: 'Sonra sırtını dönüp koştu.', topics: ['firavun'] },
    { number: 23, arabic: 'فَحَشَرَ فَنَادَىٰ', turkish: 'Topladı ve bağırdı.', topics: ['firavun', 'kibir'] },
    { number: 24, arabic: 'فَقَالَ أَنَا رَبُّكُمُ الْأَعْلَىٰ', turkish: '"Ben sizin en yüce Rabbinizim!" dedi.', topics: ['firavun', 'kibir', 'şirk'] },
    { number: 25, arabic: 'فَأَخَذَهُ اللَّهُ نَكَالَ الْآخِرَةِ وَالْأُولَىٰ', turkish: 'Allah onu ahiret ve dünya azabıyla yakaladı.', topics: ['azap', 'firavun', 'helak'] },
    { number: 26, arabic: 'إِنَّ فِي ذَٰلِكَ لَعِبْرَةً لِّمَن يَخْشَىٰ', turkish: 'Şüphesiz bunda Allah\'tan korkan kimseler için bir ibret vardır.', topics: ['ibret', 'haşyet'] },
    { number: 27, arabic: 'أَأَنتُمْ أَشَدُّ خَلْقًا أَمِ السَّمَاءُ بَنَاهَا', turkish: 'Siz mi yaratılış bakımından daha çetinsiniz, yoksa gök mü? Onu Allah bina etti.', topics: ['yaratılış', 'gök'] },
    { number: 28, arabic: 'رَفَعَ سَمْكَهَا فَسَوَّاهَا', turkish: 'Onu yükseltip düzenledi.', topics: ['yaratılış'] },
    { number: 29, arabic: 'وَأَغْطَشَ لَيْلَهَا وَأَخْرَجَ ضُحَاهَا', turkish: 'Gecesini kararttı, gündüzünü ağarttı.', topics: ['gece', 'gündüz', 'yaratılış'] },
    { number: 30, arabic: 'وَالْأَرْضَ بَعْدَ ذَٰلِكَ دَحَاهَا', turkish: 'Ondan sonra yeryüzünü döşedi.', topics: ['yaratılış', 'yer'] },
    { number: 31, arabic: 'أَخْرَجَ مِنْهَا مَاءَهَا وَمَرْعَاهَا', turkish: 'Ondan suyunu ve otlağını çıkardı.', topics: ['yaratılış', 'su', 'nimet'] },
    { number: 32, arabic: 'وَالْجِبَالَ أَرْسَاهَا', turkish: 'Dağları sağlam bir şekilde yerleştirdi.', topics: ['yaratılış', 'dağ'] },
    { number: 33, arabic: 'مَتَاعًا لَّكُمْ وَلِأَنْعَامِكُمْ', turkish: 'Sizin ve hayvanlarınızın faydalanması için.', topics: ['nimet', 'hayvan'] },
    { number: 34, arabic: 'فَإِذَا جَاءَتِ الطَّامَّةُ الْكُبْرَىٰ', turkish: 'En büyük felaket geldiğinde,', topics: ['kıyamet'] },
    { number: 35, arabic: 'يَوْمَ يَتَذَكَّرُ الْإِنسَانُ مَا سَعَىٰ', turkish: 'O gün insan ne için çalıştığını hatırlar.', topics: ['kıyamet', 'amel'] },
    { number: 36, arabic: 'وَبُرِّزَتِ الْجَحِيمُ لِمَن يَرَىٰ', turkish: 'Ve cehennem, gören herkes için açılıp ortaya konur.', topics: ['kıyamet', 'cehennem'] },
    { number: 37, arabic: 'فَأَمَّا مَن طَغَىٰ', turkish: 'Kim azgınlık ettiyse,', topics: ['azgınlık'] },
    { number: 38, arabic: 'وَآثَرَ الْحَيَاةَ الدُّنْيَا', turkish: 'Ve dünya hayatını tercih ettiyse,', topics: ['dünya', 'tercih'] },
    { number: 39, arabic: 'فَإِنَّ الْجَحِيمَ هِيَ الْمَأْوَىٰ', turkish: 'Şüphesiz onun varacağı yer cehennemdir.', topics: ['cehennem'] },
    { number: 40, arabic: 'وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ', turkish: 'Kim de Rabbinin huzurunda durmaktan korkmuş ve nefsini hevadan alıkoymuşsa,', topics: ['takva', 'nefis', 'korku'] },
    { number: 41, arabic: 'فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ', turkish: 'Şüphesiz cennet onun varacağı yerdir.', topics: ['cennet', 'takva'] },
    { number: 42, arabic: 'يَسْأَلُونَكَ عَنِ السَّاعَةِ أَيَّانَ مُرْسَاهَا', turkish: 'Sana kıyametin ne zaman kopacağını soruyorlar.', topics: ['kıyamet', 'soru'] },
    { number: 43, arabic: 'فِيمَ أَنتَ مِن ذِكْرَاهَا', turkish: 'Onu anlatmak nerede, sen nerede?', topics: ['kıyamet'] },
    { number: 44, arabic: 'إِلَىٰ رَبِّكَ مُنتَهَاهَا', turkish: 'Onun son bilgisi Rabbine aittir.', topics: ['kıyamet', 'gayb'] },
    { number: 45, arabic: 'إِنَّمَا أَنتَ مُنذِرُ مَن يَخْشَاهَا', turkish: 'Sen ancak ondan korkanları uyarıcısın.', topics: ['uyarı', 'haşyet'] },
    { number: 46, arabic: 'كَأَنَّهُمْ يَوْمَ يَرَوْنَهَا لَمْ يَلْبَثُوا إِلَّا عَشِيَّةً أَوْ ضُحَاهَا', turkish: 'Onu gördükleri gün, dünyada bir akşamdan ya da kuşluk vaktinden fazla kalmamış olacaklar.', topics: ['kıyamet', 'zaman'] },
  ]
};
registerSurah(surah079);

// ===== 80. ABESE SURESİ =====
export const surah080: QuranSurah = {
  number: 80, nameArabic: 'عبس', nameTurkish: 'Abese', nameEnglish: 'He Frowned',
  revelationType: 'Mekki', verseCount: 42, juz: [30],
  description: 'Yüzünü ekşitti, âmâ sahabi',
  verses: [
    { number: 1, arabic: 'عَبَسَ وَتَوَلَّىٰ', turkish: 'Yüzünü ekşitti ve döndü.', topics: ['peygamber', 'uyarı'] },
    { number: 2, arabic: 'أَن جَاءَهُ الْأَعْمَىٰ', turkish: 'Kendisine kör geldi diye.', topics: ['âmâ', 'eşitlik'] },
    { number: 3, arabic: 'وَمَا يُدْرِيكَ لَعَلَّهُ يَزَّكَّىٰ', turkish: 'Ne bilirsin, belki o arınacaktı?', topics: ['arınma', 'tebliğ'] },
    { number: 4, arabic: 'أَوْ يَذَّكَّرُ فَتَنفَعَهُ الذِّكْرَىٰ', turkish: 'Veya öğüt alacak, o öğüt ona fayda verecekti.', topics: ['öğüt', 'fayda'] },
    { number: 5, arabic: 'أَمَّا مَنِ اسْتَغْنَىٰ', turkish: 'Zenginlik taslayan kimseye gelince,', topics: ['kibir', 'zenginlik'] },
    { number: 6, arabic: 'فَأَنتَ لَهُ تَصَدَّىٰ', turkish: 'Sen ona yöneliyorsun.', topics: ['ayrımcılık'] },
    { number: 7, arabic: 'وَمَا عَلَيْكَ أَلَّا يَزَّكَّىٰ', turkish: 'Onun arınmamasından sana ne?', topics: ['sorumluluk'] },
    { number: 8, arabic: 'وَأَمَّا مَن جَاءَكَ يَسْعَىٰ', turkish: 'Sana koşarak gelen kimseye gelince,', topics: ['samimi', 'arayış'] },
    { number: 9, arabic: 'وَهُوَ يَخْشَىٰ', turkish: 'Ve o Allah\'tan korkarak gelmişken,', topics: ['haşyet'] },
    { number: 10, arabic: 'فَأَنتَ عَنْهُ تَلَهَّىٰ', turkish: 'Sen onunla ilgilenmiyorsun.', topics: ['uyarı'] },
    { number: 11, arabic: 'كَلَّا إِنَّهَا تَذْكِرَةٌ', turkish: 'Hayır! Şüphesiz bunlar bir öğüttür.', topics: ['öğüt', 'kuran'] },
    { number: 12, arabic: 'فَمَن شَاءَ ذَكَرَهُ', turkish: 'Dileyen ondan öğüt alır.', topics: ['irade'] },
    { number: 13, arabic: 'فِي صُحُفٍ مُّكَرَّمَةٍ', turkish: 'O, değerli sahifelerdedir.', topics: ['kuran', 'şeref'] },
    { number: 14, arabic: 'مَّرْفُوعَةٍ مُّطَهَّرَةٍ', turkish: 'Yükseltilmiş, tertemiz kılınmış.', topics: ['kuran'] },
    { number: 15, arabic: 'بِأَيْدِي سَفَرَةٍ', turkish: 'Yazıcıların ellerindedir.', topics: ['melek', 'yazıcı'] },
    { number: 16, arabic: 'كِرَامٍ بَرَرَةٍ', turkish: 'Değerli ve itaatkâr olanların.', topics: ['melek'] },
    { number: 17, arabic: 'قُتِلَ الْإِنسَانُ مَا أَكْفَرَهُ', turkish: 'Kahrolası insan ne kadar da nankör!', topics: ['nankörlük', 'insan'] },
    { number: 18, arabic: 'مِنْ أَيِّ شَيْءٍ خَلَقَهُ', turkish: 'Allah onu neden yarattı?', topics: ['yaratılış'] },
    { number: 19, arabic: 'مِن نُّطْفَةٍ خَلَقَهُ فَقَدَّرَهُ', turkish: 'Bir nutfeden (damladan) yarattı ve onu biçimlendirdi.', topics: ['yaratılış', 'nutfe'] },
    { number: 20, arabic: 'ثُمَّ السَّبِيلَ يَسَّرَهُ', turkish: 'Sonra ona yolu kolaylaştırdı.', topics: ['hidayet', 'kolaylık'] },
    { number: 21, arabic: 'ثُمَّ أَمَاتَهُ فَأَقْبَرَهُ', turkish: 'Sonra onu öldürdü de kabre koydurdu.', topics: ['ölüm', 'kabir'] },
    { number: 22, arabic: 'ثُمَّ إِذَا شَاءَ أَنشَرَهُ', turkish: 'Sonra dilediği zaman onu yeniden diriltir.', topics: ['diriliş'] },
    { number: 23, arabic: 'كَلَّا لَمَّا يَقْضِ مَا أَمَرَهُ', turkish: 'Hayır! İnsan, Allah\'ın ona emrettiğini yerine getirmedi.', topics: ['sorumluluk', 'itaat'] },
    { number: 24, arabic: 'فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ', turkish: 'İnsan yiyeceğine bir baksın.', topics: ['yemek', 'nimet', 'tefekkür'] },
    { number: 25, arabic: 'أَنَّا صَبَبْنَا الْمَاءَ صَبًّا', turkish: 'Biz suyu bol bol indirdik.', topics: ['su', 'nimet'] },
    { number: 26, arabic: 'ثُمَّ شَقَقْنَا الْأَرْضَ شَقًّا', turkish: 'Sonra yeryüzünü iyice yardık.', topics: ['yaratılış', 'toprak'] },
    { number: 27, arabic: 'فَأَنبَتْنَا فِيهَا حَبًّا', turkish: 'Orada taneler bitirdik.', topics: ['bitki', 'rızık'] },
    { number: 28, arabic: 'وَعِنَبًا وَقَضْبًا', turkish: 'Üzümler ve yoncalar,', topics: ['bitki', 'nimet'] },
    { number: 29, arabic: 'وَزَيْتُونًا وَنَخْلًا', turkish: 'Zeytinler ve hurmalar,', topics: ['zeytin', 'hurma', 'nimet'] },
    { number: 30, arabic: 'وَحَدَائِقَ غُلْبًا', turkish: 'Ağaçları birbirine girmiş bahçeler,', topics: ['bahçe', 'nimet'] },
    { number: 31, arabic: 'وَفَاكِهَةً وَأَبًّا', turkish: 'Meyveler ve çayırlar.', topics: ['meyve', 'nimet'] },
    { number: 32, arabic: 'مَّتَاعًا لَّكُمْ وَلِأَنْعَامِكُمْ', turkish: 'Sizin ve hayvanlarınızın geçimi için.', topics: ['rızık', 'nimet'] },
    { number: 33, arabic: 'فَإِذَا جَاءَتِ الصَّاخَّةُ', turkish: 'O kulakları sağır eden ses geldiğinde,', topics: ['kıyamet'] },
    { number: 34, arabic: 'يَوْمَ يَفِرُّ الْمَرْءُ مِنْ أَخِيهِ', turkish: 'O gün kişi kardeşinden kaçar.', topics: ['kıyamet', 'korku'] },
    { number: 35, arabic: 'وَأُمِّهِ وَأَبِيهِ', turkish: 'Annesinden ve babasından.', topics: ['kıyamet', 'aile'] },
    { number: 36, arabic: 'وَصَاحِبَتِهِ وَبَنِيهِ', turkish: 'Eşinden ve çocuklarından.', topics: ['kıyamet', 'aile'] },
    { number: 37, arabic: 'لِكُلِّ امْرِئٍ مِّنْهُمْ يَوْمَئِذٍ شَأْنٌ يُغْنِيهِ', turkish: 'O gün onlardan her birinin başından aşkın işi vardır.', topics: ['kıyamet', 'hesap'] },
    { number: 38, arabic: 'وُجُوهٌ يَوْمَئِذٍ مُّسْفِرَةٌ', turkish: 'O gün birtakım yüzler parlayacak.', topics: ['kıyamet', 'cennet'] },
    { number: 39, arabic: 'ضَاحِكَةٌ مُّسْتَبْشِرَةٌ', turkish: 'Gülecek, sevinecek.', topics: ['cennet', 'sevinç'] },
    { number: 40, arabic: 'وَوُجُوهٌ يَوْمَئِذٍ عَلَيْهَا غَبَرَةٌ', turkish: 'Ve o gün birtakım yüzler de toz toprak içinde olacak.', topics: ['kıyamet', 'cehennem'] },
    { number: 41, arabic: 'تَرْهَقُهَا قَتَرَةٌ', turkish: 'Karanlık kaplayacak onları.', topics: ['cehennem', 'karanlık'] },
    { number: 42, arabic: 'أُولَٰئِكَ هُمُ الْكَفَرَةُ الْفَجَرَةُ', turkish: 'İşte onlar kâfirlerdir, günahkârlardır.', topics: ['kâfir', 'günahkâr'] },
  ]
};
registerSurah(surah079);

// ===== 81. TEKVİR SURESİ =====
export const surah081: QuranSurah = {
  number: 81, nameArabic: 'التكوير', nameTurkish: 'Tekvîr', nameEnglish: 'The Overthrowing',
  revelationType: 'Mekki', verseCount: 29, juz: [30],
  description: 'Güneşin dürülmesi, kıyamet',
  verses: [
    { number: 1, arabic: 'إِذَا الشَّمْسُ كُوِّرَتْ', turkish: 'Güneş dürülüp söndürüldüğünde,', topics: ['kıyamet', 'güneş'] },
    { number: 2, arabic: 'وَإِذَا النُّجُومُ انكَدَرَتْ', turkish: 'Yıldızlar bulanıp döküldüğünde,', topics: ['kıyamet', 'yıldız'] },
    { number: 3, arabic: 'وَإِذَا الْجِبَالُ سُيِّرَتْ', turkish: 'Dağlar yürütüldüğünde,', topics: ['kıyamet', 'dağ'] },
    { number: 4, arabic: 'وَإِذَا الْعِشَارُ عُطِّلَتْ', turkish: 'Gebe develer başıboş bırakıldığında,', topics: ['kıyamet'] },
    { number: 5, arabic: 'وَإِذَا الْوُحُوشُ حُشِرَتْ', turkish: 'Vahşi hayvanlar bir araya toplandığında,', topics: ['kıyamet', 'hayvan'] },
    { number: 6, arabic: 'وَإِذَا الْبِحَارُ سُجِّرَتْ', turkish: 'Denizler kaynatıldığında,', topics: ['kıyamet', 'deniz'] },
    { number: 7, arabic: 'وَإِذَا النُّفُوسُ زُوِّجَتْ', turkish: 'Ruhlar bedenlerle birleştirildiğinde,', topics: ['kıyamet', 'ruh'] },
    { number: 8, arabic: 'وَإِذَا الْمَوْءُودَةُ سُئِلَتْ', turkish: 'Diri diri gömülen kız çocuğuna sorulduğunda,', topics: ['kız çocuğu', 'adalet', 'cahiliye'] },
    { number: 9, arabic: 'بِأَيِّ ذَنبٍ قُتِلَتْ', turkish: '"Hangi günahtan dolayı öldürüldü?" diye.', topics: ['adalet', 'kız çocuğu'] },
    { number: 10, arabic: 'وَإِذَا الصُّحُفُ نُشِرَتْ', turkish: 'Amel defterleri açıldığında,', topics: ['kıyamet', 'amel defteri'] },
    { number: 11, arabic: 'وَإِذَا السَّمَاءُ كُشِطَتْ', turkish: 'Gök sıyrılıp açıldığında,', topics: ['kıyamet'] },
    { number: 12, arabic: 'وَإِذَا الْجَحِيمُ سُعِّرَتْ', turkish: 'Cehennem alevlendirildiğinde,', topics: ['cehennem'] },
    { number: 13, arabic: 'وَإِذَا الْجَنَّةُ أُزْلِفَتْ', turkish: 'Cennet yaklaştırıldığında,', topics: ['cennet'] },
    { number: 14, arabic: 'عَلِمَتْ نَفْسٌ مَّا أَحْضَرَتْ', turkish: 'Her kişi ne getirdiğini bilir.', topics: ['hesap', 'amel'] },
    { number: 15, arabic: 'فَلَا أُقْسِمُ بِالْخُنَّسِ', turkish: 'Geri dönenlere yemin ederim.', topics: ['yemin', 'yıldız'] },
    { number: 16, arabic: 'الْجَوَارِ الْكُنَّسِ', turkish: 'Akıp gidenlere, gizlenenlere.', topics: ['yıldız'] },
    { number: 17, arabic: 'وَاللَّيْلِ إِذَا عَسْعَسَ', turkish: 'Kararmaya başladığında geceye,', topics: ['gece'] },
    { number: 18, arabic: 'وَالصُّبْحِ إِذَا تَنَفَّسَ', turkish: 'Ağarmaya yüz tuttuğunda sabaha andolsun ki,', topics: ['sabah'] },
    { number: 19, arabic: 'إِنَّهُ لَقَوْلُ رَسُولٍ كَرِيمٍ', turkish: 'Bu (Kur\'an) şerefli bir elçinin (Cebrail) sözüdür.', topics: ['kuran', 'cebrail'] },
    { number: 20, arabic: 'ذِي قُوَّةٍ عِندَ ذِي الْعَرْشِ مَكِينٍ', turkish: 'Güçlüdür, Arş\'ın sahibi katında itibar sahibidir.', topics: ['cebrail', 'melek'] },
    { number: 21, arabic: 'مُّطَاعٍ ثَمَّ أَمِينٍ', turkish: 'Orada kendisine itaat edilen, güvenilir biridir.', topics: ['cebrail', 'güven'] },
    { number: 22, arabic: 'وَمَا صَاحِبُكُم بِمَجْنُونٍ', turkish: 'Arkadaşınız (Muhammed) bir deli değildir.', topics: ['peygamber'] },
    { number: 23, arabic: 'وَلَقَدْ رَآهُ بِالْأُفُقِ الْمُبِينِ', turkish: 'Andolsun onu apaçık ufukta gördü.', topics: ['cebrail', 'vahiy'] },
    { number: 24, arabic: 'وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ', turkish: 'O gaybın bilgisini esirgemez.', topics: ['gayb', 'peygamber'] },
    { number: 25, arabic: 'وَمَا هُوَ بِقَوْلِ شَيْطَانٍ رَّجِيمٍ', turkish: 'Bu (Kur\'an), kovulmuş şeytanın sözü değildir.', topics: ['kuran', 'şeytan'] },
    { number: 26, arabic: 'فَأَيْنَ تَذْهَبُونَ', turkish: 'Öyleyse nereye gidiyorsunuz?', topics: ['uyarı'] },
    { number: 27, arabic: 'إِنْ هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ', turkish: 'O (Kur\'an), âlemler için ancak bir öğüttür.', topics: ['kuran', 'öğüt', 'âlemler'] },
    { number: 28, arabic: 'لِمَن شَاءَ مِنكُمْ أَن يَسْتَقِيمَ', turkish: 'Içinizden doğru yolda olmak isteyenler için.', topics: ['hidayet', 'irade'] },
    { number: 29, arabic: 'وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ', turkish: 'Alemlerin Rabbi Allah dilemedikçe siz dileyemezsiniz.', topics: ['irade', 'allah', 'kader'] },
  ]
};
registerSurah(surah081);

// ===== 82. İNFİTÂR SURESİ =====
export const surah082: QuranSurah = {
  number: 82, nameArabic: 'الانفطار', nameTurkish: 'İnfitâr', nameEnglish: 'The Cleaving',
  revelationType: 'Mekki', verseCount: 19, juz: [30],
  description: 'Göğün yarılması, kıyamet',
  verses: [
    { number: 1, arabic: 'إِذَا السَّمَاءُ انفَطَرَتْ', turkish: 'Gök yarıldığı zaman,', topics: ['kıyamet'] },
    { number: 2, arabic: 'وَإِذَا الْكَوَاكِبُ انتَثَرَتْ', turkish: 'Yıldızlar döküldüğü zaman,', topics: ['kıyamet', 'yıldız'] },
    { number: 3, arabic: 'وَإِذَا الْبِحَارُ فُجِّرَتْ', turkish: 'Denizler kaynayıp birbirine karıştığı zaman,', topics: ['kıyamet', 'deniz'] },
    { number: 4, arabic: 'وَإِذَا الْقُبُورُ بُعْثِرَتْ', turkish: 'Kabirler deşildiği zaman,', topics: ['kıyamet', 'diriliş'] },
    { number: 5, arabic: 'عَلِمَتْ نَفْسٌ مَّا قَدَّمَتْ وَأَخَّرَتْ', turkish: 'Herkes neyi öne gönderdiğini ve neyi geri bıraktığını bilir.', topics: ['hesap', 'amel'] },
    { number: 6, arabic: 'يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ', turkish: 'Ey insan! Seni kerîm olan Rabbine karşı aldatan nedir?', topics: ['insan', 'aldanma', 'allah'] },
    { number: 7, arabic: 'الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ', turkish: 'O seni yarattı, düzenledi, ölçülü biçimli yaptı.', topics: ['yaratılış'] },
    { number: 8, arabic: 'فِي أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ', turkish: 'Seni dilediği şekilde birleştirdi.', topics: ['yaratılış'] },
    { number: 9, arabic: 'كَلَّا بَلْ تُكَذِّبُونَ بِالدِّينِ', turkish: 'Hayır! Siz hesap gününü yalanlıyorsunuz.', topics: ['inkâr', 'hesap'] },
    { number: 10, arabic: 'وَإِنَّ عَلَيْكُمْ لَحَافِظِينَ', turkish: 'Üzerinizde gözetleyici melekler vardır.', topics: ['melek', 'gözetleme', 'kayıt'] },
    { number: 11, arabic: 'كِرَامًا كَاتِبِينَ', turkish: 'Değerli yazıcılar.', topics: ['melek', 'kiramen katibin'] },
    { number: 12, arabic: 'يَعْلَمُونَ مَا تَفْعَلُونَ', turkish: 'Yaptığınız her şeyi bilirler.', topics: ['melek', 'kayıt'] },
    { number: 13, arabic: 'إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ', turkish: 'Şüphesiz iyiler nimetler içindedir.', topics: ['cennet', 'iyilik'] },
    { number: 14, arabic: 'وَإِنَّ الْفُجَّارَ لَفِي جَحِيمٍ', turkish: 'Ve günahkârlar da cehennemdedir.', topics: ['cehennem', 'günah'] },
    { number: 15, arabic: 'يَصْلَوْنَهَا يَوْمَ الدِّينِ', turkish: 'Hesap günü oraya girerler.', topics: ['cehennem', 'hesap'] },
    { number: 16, arabic: 'وَمَا هُمْ عَنْهَا بِغَائِبِينَ', turkish: 'Ve oradan ayrılmazlar.', topics: ['cehennem'] },
    { number: 17, arabic: 'وَمَا أَدْرَاكَ مَا يَوْمُ الدِّينِ', turkish: 'Hesap gününün ne olduğunu sana ne bildirdi?', topics: ['hesap'] },
    { number: 18, arabic: 'ثُمَّ مَا أَدْرَاكَ مَا يَوْمُ الدِّينِ', turkish: 'Evet, hesap gününün ne olduğunu sana ne bildirdi?', topics: ['hesap'] },
    { number: 19, arabic: 'يَوْمَ لَا تَمْلِكُ نَفْسٌ لِّنَفْسٍ شَيْئًا وَالْأَمْرُ يَوْمَئِذٍ لِلَّهِ', turkish: 'O gün kimse kimseye fayda veremez. O gün emir yalnız Allah\'ındır.', topics: ['kıyamet', 'allah', 'hâkimiyet'] },
  ]
};
registerSurah(surah082);

// ===== 83. MUTAFFİFÎN SURESİ =====
export const surah083: QuranSurah = {
  number: 83, nameArabic: 'المطففين', nameTurkish: 'Mutaffifîn', nameEnglish: 'The Defrauding',
  revelationType: 'Mekki', verseCount: 36, juz: [30],
  description: 'Ölçü ve tartıda hile yapanlar',
  verses: [
    { number: 1, arabic: 'وَيْلٌ لِّلْمُطَفِّفِينَ', turkish: 'Ölçüde ve tartıda hile yapanların vay hâline!', topics: ['hile', 'ölçü', 'tartı', 'ticaret'] },
    { number: 2, arabic: 'الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ', turkish: 'Onlar insanlardan ölçüp aldıklarında tam alırlar.', topics: ['hile', 'ölçü'] },
    { number: 3, arabic: 'وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ', turkish: 'Onlara ölçüp veya tartıp verdiklerinde eksik verirler.', topics: ['hile', 'tartı'] },
    { number: 4, arabic: 'أَلَا يَظُنُّ أُولَٰئِكَ أَنَّهُم مَّبْعُوثُونَ', turkish: 'Onlar yeniden diriltileceklerini sanmıyorlar mı?', topics: ['diriliş', 'hesap'] },
    { number: 5, arabic: 'لِيَوْمٍ عَظِيمٍ', turkish: 'O büyük bir gün için.', topics: ['kıyamet'] },
    { number: 6, arabic: 'يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ', turkish: 'İnsanların Alemlerin Rabbinin huzurunda duracakları gün.', topics: ['kıyamet', 'hesap'] },
    { number: 7, arabic: 'كَلَّا إِنَّ كِتَابَ الْفُجَّارِ لَفِي سِجِّينٍ', turkish: 'Hayır! Günahkârların kitabı Siccîn\'dedir.', topics: ['siccin', 'amel defteri'] },
    { number: 8, arabic: 'وَمَا أَدْرَاكَ مَا سِجِّينٌ', turkish: 'Siccîn\'in ne olduğunu sana ne bildirdi?', topics: ['siccin'] },
    { number: 9, arabic: 'كِتَابٌ مَّرْقُومٌ', turkish: 'Rakamlanmış bir kitaptır.', topics: ['kayıt', 'amel defteri'] },
    { number: 10, arabic: 'وَيْلٌ يَوْمَئِذٍ لِّلْمُكَذِّبِينَ', turkish: 'O gün yalanlayanların vay hâline!', topics: ['inkâr', 'azap'] },
    { number: 18, arabic: 'كَلَّا إِنَّ كِتَابَ الْأَبْرَارِ لَفِي عِلِّيِّينَ', turkish: 'Hayır! İyilerin kitabı İlliyyîn\'dedir.', topics: ['illiyyin', 'cennet', 'amel defteri'] },
    { number: 19, arabic: 'وَمَا أَدْرَاكَ مَا عِلِّيُّونَ', turkish: 'İlliyyîn\'in ne olduğunu sen bilir misin?', topics: ['illiyyin'] },
    { number: 20, arabic: 'كِتَابٌ مَّرْقُومٌ', turkish: 'Rakamlanmış bir kitaptır.', topics: ['kayıt'] },
    { number: 21, arabic: 'يَشْهَدُهُ الْمُقَرَّبُونَ', turkish: 'Ona yaklaştırılmış melekler şahit olur.', topics: ['melek', 'şahit'] },
    { number: 22, arabic: 'إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ', turkish: 'Şüphesiz iyiler nimetler içindedir.', topics: ['cennet', 'iyilik'] },
    { number: 23, arabic: 'عَلَى الْأَرَائِكِ يَنظُرُونَ', turkish: 'Tahtlar üzerinden seyrederler.', topics: ['cennet'] },
    { number: 24, arabic: 'تَعْرِفُ فِي وُجُوهِهِمْ نَضْرَةَ النَّعِيمِ', turkish: 'Yüzlerinde nimetlerin sevincini tanırsın.', topics: ['cennet', 'sevinç'] },
    { number: 25, arabic: 'يُسْقَوْنَ مِن رَّحِيقٍ مَّخْتُومٍ', turkish: 'Onlara mühürlü saf bir şaraptan içirilir.', topics: ['cennet', 'şarap'] },
    { number: 26, arabic: 'خِتَامُهُ مِسْكٌ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ', turkish: 'Onun mühürü misktir. Yarışanlar bunun için yarışsınlar.', topics: ['cennet', 'yarış', 'misk'] },
    { number: 29, arabic: 'إِنَّ الَّذِينَ أَجْرَمُوا كَانُوا مِنَ الَّذِينَ آمَنُوا يَضْحَكُونَ', turkish: 'Suçlular, iman edenlere gülerlerdi.', topics: ['alay', 'zulüm'] },
    { number: 34, arabic: 'فَالْيَوْمَ الَّذِينَ آمَنُوا مِنَ الْكُفَّارِ يَضْحَكُونَ', turkish: 'Bugün ise müminler, kâfirlere gülerler.', topics: ['cennet', 'adalet'] },
    { number: 36, arabic: 'هَلْ ثُوِّبَ الْكُفَّارُ مَا كَانُوا يَفْعَلُونَ', turkish: 'Kâfirler yaptıklarının karşılığını buldular mı?', topics: ['ceza', 'hesap'] },
  ]
};
registerSurah(surah083);

// ===== 84. İNŞİKAK SURESİ =====
export const surah084: QuranSurah = {
  number: 84, nameArabic: 'الانشقاق', nameTurkish: 'İnşikak', nameEnglish: 'The Sundering',
  revelationType: 'Mekki', verseCount: 25, juz: [30],
  description: 'Göğün yarılması',
  verses: [
    { number: 1, arabic: 'إِذَا السَّمَاءُ انشَقَّتْ', turkish: 'Gök yarıldığı zaman,', topics: ['kıyamet'] },
    { number: 2, arabic: 'وَأَذِنَتْ لِرَبِّهَا وَحُقَّتْ', turkish: 'Rabbine boyun eğdiği zaman — ki ona yaraşan budur —', topics: ['itaat', 'allah'] },
    { number: 3, arabic: 'وَإِذَا الْأَرْضُ مُدَّتْ', turkish: 'Yer düzeltilip uzatıldığı zaman,', topics: ['kıyamet'] },
    { number: 4, arabic: 'وَأَلْقَتْ مَا فِيهَا وَتَخَلَّتْ', turkish: 'İçindekileri atıp boşaldığı zaman,', topics: ['kıyamet', 'diriliş'] },
    { number: 5, arabic: 'وَأَذِنَتْ لِرَبِّهَا وَحُقَّتْ', turkish: 'Rabbine boyun eğdiği zaman — ki ona yaraşan budur —', topics: ['itaat'] },
    { number: 6, arabic: 'يَا أَيُّهَا الْإِنسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ', turkish: 'Ey insan! Şüphesiz sen Rabbine doğru çabalayıp didinmektesin, sonunda O\'na kavuşacaksın.', topics: ['çalışma', 'allah', 'kavuşma'] },
    { number: 7, arabic: 'فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ', turkish: 'Kitabı sağ eline verilen kimseye gelince,', topics: ['hesap', 'amel defteri'] },
    { number: 8, arabic: 'فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا', turkish: 'Kolay bir hesapla hesaba çekilecek.', topics: ['hesap', 'kolaylık'] },
    { number: 9, arabic: 'وَيَنقَلِبُ إِلَىٰ أَهْلِهِ مَسْرُورًا', turkish: 'Ailesinin yanına sevinçle dönecek.', topics: ['cennet', 'sevinç'] },
    { number: 10, arabic: 'وَأَمَّا مَنْ أُوتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ', turkish: 'Kitabı arkasından verilen kimseye gelince,', topics: ['hesap', 'amel defteri'] },
    { number: 11, arabic: 'فَسَوْفَ يَدْعُو ثُبُورًا', turkish: 'Helâk olayım diye feryat edecek.', topics: ['cehennem', 'pişmanlık'] },
    { number: 12, arabic: 'وَيَصْلَىٰ سَعِيرًا', turkish: 'Ve alevli ateşe girecek.', topics: ['cehennem'] },
    { number: 16, arabic: 'فَلَا أُقْسِمُ بِالشَّفَقِ', turkish: 'Şafağa yemin ederim.', topics: ['yemin', 'şafak'] },
    { number: 17, arabic: 'وَاللَّيْلِ وَمَا وَسَقَ', turkish: 'Geceye ve topladığı şeylere yemin ederim.', topics: ['gece'] },
    { number: 18, arabic: 'وَالْقَمَرِ إِذَا اتَّسَقَ', turkish: 'Dolunay hâlindeki aya yemin ederim ki,', topics: ['ay', 'yemin'] },
    { number: 19, arabic: 'لَتَرْكَبُنَّ طَبَقًا عَن طَبَقٍ', turkish: 'Siz mutlaka hâlden hâle geçeceksiniz.', topics: ['ölüm', 'sınav'] },
    { number: 25, arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ', turkish: 'Ancak iman edip salih amel işleyenler müstesna. Onlar için kesintisiz bir mükâfat vardır.', topics: ['iman', 'salih amel', 'mükâfat'] },
  ]
};
registerSurah(surah084);

// ===== 85. BURÛC SURESİ =====
export const surah085: QuranSurah = {
  number: 85, nameArabic: 'البروج', nameTurkish: 'Burûc', nameEnglish: 'The Mansions of the Stars',
  revelationType: 'Mekki', verseCount: 22, juz: [30],
  description: 'Burçlar, Ashab-ı Uhdud',
  verses: [
    { number: 1, arabic: 'وَالسَّمَاءِ ذَاتِ الْبُرُوجِ', turkish: 'Burçlarla dolu göğe andolsun.', topics: ['yemin', 'gök', 'burç'] },
    { number: 2, arabic: 'وَالْيَوْمِ الْمَوْعُودِ', turkish: 'Vaad edilen güne,', topics: ['kıyamet'] },
    { number: 3, arabic: 'وَشَاهِدٍ وَمَشْهُودٍ', turkish: 'Şahitlik edene ve edilene andolsun ki,', topics: ['şahit'] },
    { number: 4, arabic: 'قُتِلَ أَصْحَابُ الْأُخْدُودِ', turkish: 'Kahrolsun hendek sahipleri!', topics: ['hendek', 'zulüm'] },
    { number: 5, arabic: 'النَّارِ ذَاتِ الْوَقُودِ', turkish: 'Tutuşturulan o ateşin sahipleri.', topics: ['ateş', 'zulüm'] },
    { number: 10, arabic: 'إِنَّ الَّذِينَ فَتَنُوا الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ ثُمَّ لَمْ يَتُوبُوا فَلَهُمْ عَذَابُ جَهَنَّمَ وَلَهُمْ عَذَابُ الْحَرِيقِ', turkish: 'Mümin erkeklere ve mümin kadınlara işkence edip sonra tövbe etmeyenlere cehennem azabı ve yangın azabı vardır.', topics: ['zulüm', 'tövbe', 'cehennem'] },
    { number: 11, arabic: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ ذَٰلِكَ الْفَوْزُ الْكَبِيرُ', turkish: 'İman edip salih amel işleyenlere altından ırmaklar akan cennetler vardır. İşte büyük kurtuluş budur.', topics: ['iman', 'salih amel', 'cennet'] },
    { number: 12, arabic: 'إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ', turkish: 'Şüphesiz Rabbinin yakalaması çok şiddetlidir.', topics: ['allah', 'azap'] },
    { number: 13, arabic: 'إِنَّهُ هُوَ يُبْدِئُ وَيُعِيدُ', turkish: 'İlk defa yaratan da, tekrar yaratan da O\'dur.', topics: ['yaratılış', 'diriliş'] },
    { number: 14, arabic: 'وَهُوَ الْغَفُورُ الْوَدُودُ', turkish: 'O çok bağışlayan, çok sevendir.', topics: ['allah', 'mağfiret', 'sevgi'] },
    { number: 15, arabic: 'ذُو الْعَرْشِ الْمَجِيدُ', turkish: 'Arş\'ın sahibidir, şanı yücedir.', topics: ['allah', 'arş'] },
    { number: 16, arabic: 'فَعَّالٌ لِّمَا يُرِيدُ', turkish: 'Dilediğini yapandır.', topics: ['allah', 'irade', 'kudret'] },
    { number: 21, arabic: 'بَلْ هُوَ قُرْآنٌ مَّجِيدٌ', turkish: 'Hayır! O şerefli bir Kur\'an\'dır.', topics: ['kuran'] },
    { number: 22, arabic: 'فِي لَوْحٍ مَّحْفُوظٍ', turkish: 'Levh-i Mahfûz\'dadır.', topics: ['kuran', 'levh-i mahfuz'] },
  ]
};
registerSurah(surah085);

// ===== 86. TÂRIK SURESİ =====
export const surah086: QuranSurah = {
  number: 86, nameArabic: 'الطارق', nameTurkish: 'Târık', nameEnglish: 'The Morning Star',
  revelationType: 'Mekki', verseCount: 17, juz: [30],
  description: 'Gece gelen yıldız, insan yaratılışı',
  verses: [
    { number: 1, arabic: 'وَالسَّمَاءِ وَالطَّارِقِ', turkish: 'Göğe ve gece gelen yıldıza andolsun.', topics: ['yemin', 'gök', 'yıldız'] },
    { number: 2, arabic: 'وَمَا أَدْرَاكَ مَا الطَّارِقُ', turkish: 'Gece gelen yıldızın ne olduğunu sen bilir misin?', topics: ['yıldız'] },
    { number: 3, arabic: 'النَّجْمُ الثَّاقِبُ', turkish: 'O, karanlığı delen yıldızdır.', topics: ['yıldız'] },
    { number: 4, arabic: 'إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ', turkish: 'Hiçbir kimse yoktur ki üzerinde bir koruyucu olmasın.', topics: ['melek', 'koruma', 'gözetleme'] },
    { number: 5, arabic: 'فَلْيَنظُرِ الْإِنسَانُ مِمَّ خُلِقَ', turkish: 'İnsan neden yaratıldığına bir baksın.', topics: ['yaratılış', 'tefekkür'] },
    { number: 6, arabic: 'خُلِقَ مِن مَّاءٍ دَافِقٍ', turkish: 'Fışkıran bir sudan yaratıldı.', topics: ['yaratılış', 'su'] },
    { number: 7, arabic: 'يَخْرُجُ مِن بَيْنِ الصُّلْبِ وَالتَّرَائِبِ', turkish: 'Bu su, bel kemiği ile göğüs kemikleri arasından çıkar.', topics: ['yaratılış', 'insan'] },
    { number: 8, arabic: 'إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ', turkish: 'Şüphesiz Allah onu tekrar yaratmaya kadirdir.', topics: ['diriliş', 'kudret'] },
    { number: 9, arabic: 'يَوْمَ تُبْلَى السَّرَائِرُ', turkish: 'Sırların ortaya döküleceği gün,', topics: ['kıyamet', 'sır'] },
    { number: 10, arabic: 'فَمَا لَهُ مِن قُوَّةٍ وَلَا نَاصِرٍ', turkish: 'İnsanın ne bir gücü ne de bir yardımcısı olacaktır.', topics: ['kıyamet', 'yalnızlık'] },
    { number: 11, arabic: 'وَالسَّمَاءِ ذَاتِ الرَّجْعِ', turkish: 'Dönüşlü göğe andolsun.', topics: ['gök', 'yağmur'] },
    { number: 12, arabic: 'وَالْأَرْضِ ذَاتِ الصَّدْعِ', turkish: 'Yarılan yere andolsun ki,', topics: ['yer', 'bitki'] },
    { number: 13, arabic: 'إِنَّهُ لَقَوْلٌ فَصْلٌ', turkish: 'Şüphesiz Kur\'an, hak ile batılı ayıran bir sözdür.', topics: ['kuran', 'hak'] },
    { number: 14, arabic: 'وَمَا هُوَ بِالْهَزْلِ', turkish: 'O bir şaka değildir.', topics: ['kuran'] },
    { number: 15, arabic: 'إِنَّهُمْ يَكِيدُونَ كَيْدًا', turkish: 'Onlar bir tuzak kurarlar.', topics: ['tuzak', 'inkâr'] },
    { number: 16, arabic: 'وَأَكِيدُ كَيْدًا', turkish: 'Ben de bir düzen kurarım.', topics: ['allah', 'plan'] },
    { number: 17, arabic: 'فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا', turkish: 'Kâfirlere mühlet ver, onları biraz bırak.', topics: ['mühlet', 'sabır'] },
  ]
};
registerSurah(surah086);

// ===== 87. A'LÂ SURESİ =====
export const surah087: QuranSurah = {
  number: 87, nameArabic: 'الأعلى', nameTurkish: 'A\'lâ', nameEnglish: 'The Most High',
  revelationType: 'Mekki', verseCount: 19, juz: [30],
  description: 'En yüce Rabbinin adını an',
  verses: [
    { number: 1, arabic: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى', turkish: 'Yüce Rabbinin adını tesbih et.', topics: ['tesbih', 'allah'] },
    { number: 2, arabic: 'الَّذِي خَلَقَ فَسَوَّىٰ', turkish: 'O ki yarattı ve biçim verdi.', topics: ['yaratılış'] },
    { number: 3, arabic: 'وَالَّذِي قَدَّرَ فَهَدَىٰ', turkish: 'Takdir etti ve yola iletti.', topics: ['kader', 'hidayet'] },
    { number: 4, arabic: 'وَالَّذِي أَخْرَجَ الْمَرْعَىٰ', turkish: 'Otlağı çıkardı.', topics: ['bitki', 'nimet'] },
    { number: 5, arabic: 'فَجَعَلَهُ غُثَاءً أَحْوَىٰ', turkish: 'Sonra onu kapkara bir sel artığına çevirdi.', topics: ['yaratılış'] },
    { number: 6, arabic: 'سَنُقْرِئُكَ فَلَا تَنسَىٰ', turkish: 'Sana okutacağız, sen de unutmayacaksın.', topics: ['kuran', 'hafıza'] },
    { number: 7, arabic: 'إِلَّا مَا شَاءَ اللَّهُ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ', turkish: 'Allah\'ın dilediği hariç. Çünkü O, açığı da gizliyi de bilir.', topics: ['allah', 'ilim'] },
    { number: 8, arabic: 'وَنُيَسِّرُكَ لِلْيُسْرَىٰ', turkish: 'Biz seni kolay olana muvaffak kılacağız.', topics: ['kolaylık'] },
    { number: 9, arabic: 'فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ', turkish: 'Öyleyse fayda verirse öğüt ver.', topics: ['öğüt', 'tebliğ'] },
    { number: 10, arabic: 'سَيَذَّكَّرُ مَن يَخْشَىٰ', turkish: 'Allah\'tan korkan öğüt alır.', topics: ['haşyet', 'öğüt'] },
    { number: 11, arabic: 'وَيَتَجَنَّبُهَا الْأَشْقَى', turkish: 'En bedbaht olan ondan kaçınır.', topics: ['şekavet'] },
    { number: 12, arabic: 'الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ', turkish: 'O büyük ateşe girecektir.', topics: ['cehennem'] },
    { number: 13, arabic: 'ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ', turkish: 'Sonra orada ne ölür ne de yaşar.', topics: ['cehennem'] },
    { number: 14, arabic: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ', turkish: 'Arınan kurtuluşa ermiştir.', topics: ['arınma', 'kurtuluş', 'zekât'] },
    { number: 15, arabic: 'وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ', turkish: 'Rabbinin adını anarak namaz kılan.', topics: ['namaz', 'zikir'] },
    { number: 16, arabic: 'بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا', turkish: 'Fakat siz dünya hayatını tercih ediyorsunuz.', topics: ['dünya', 'tercih'] },
    { number: 17, arabic: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ', turkish: 'Halbuki ahiret daha hayırlı ve daha kalıcıdır.', topics: ['ahiret', 'hayır'] },
    { number: 18, arabic: 'إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ', turkish: 'Bu, ilk sahifelerde de vardır.', topics: ['önceki kitaplar'] },
    { number: 19, arabic: 'صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ', turkish: 'İbrahim\'in ve Mûsâ\'nın sahifelerinde.', topics: ['ibrahim', 'musa', 'suhuf'] },
  ]
};
registerSurah(surah087);

// ===== 88. GÂŞİYE SURESİ =====
export const surah088: QuranSurah = {
  number: 88, nameArabic: 'الغاشية', nameTurkish: 'Gâşiye', nameEnglish: 'The Overwhelming',
  revelationType: 'Mekki', verseCount: 26, juz: [30],
  description: 'Her şeyi kaplayan kıyamet',
  verses: [
    { number: 1, arabic: 'هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ', turkish: 'Her şeyi kaplayacak olan felaketin haberi sana geldi mi?', topics: ['kıyamet'] },
    { number: 2, arabic: 'وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ', turkish: 'O gün birtakım yüzler zelil ve perişandır.', topics: ['kıyamet', 'korku'] },
    { number: 3, arabic: 'عَامِلَةٌ نَّاصِبَةٌ', turkish: 'Çalışmış, boşuna yorulmuşlardır.', topics: ['boşluk'] },
    { number: 4, arabic: 'تَصْلَىٰ نَارًا حَامِيَةً', turkish: 'Kızgın bir ateşe girerler.', topics: ['cehennem'] },
    { number: 5, arabic: 'تُسْقَىٰ مِنْ عَيْنٍ آنِيَةٍ', turkish: 'Kaynar bir pınardan içirilirler.', topics: ['cehennem'] },
    { number: 6, arabic: 'لَّيْسَ لَهُمْ طَعَامٌ إِلَّا مِن ضَرِيعٍ', turkish: 'Onlara zakkumdan başka yiyecek yoktur.', topics: ['cehennem', 'zakkum'] },
    { number: 7, arabic: 'لَّا يُسْمِنُ وَلَا يُغْنِي مِن جُوعٍ', turkish: 'Ne besler ne açlığı giderir.', topics: ['cehennem'] },
    { number: 8, arabic: 'وُجُوهٌ يَوْمَئِذٍ نَّاعِمَةٌ', turkish: 'O gün birtakım yüzler mutludur.', topics: ['cennet'] },
    { number: 9, arabic: 'لِّسَعْيِهَا رَاضِيَةٌ', turkish: 'Çabasından memnundur.', topics: ['cennet', 'rıza'] },
    { number: 10, arabic: 'فِي جَنَّةٍ عَالِيَةٍ', turkish: 'Yüksek bir cennettedir.', topics: ['cennet'] },
    { number: 11, arabic: 'لَّا تَسْمَعُ فِيهَا لَاغِيَةً', turkish: 'Orada boş bir söz işitmezler.', topics: ['cennet'] },
    { number: 12, arabic: 'فِيهَا عَيْنٌ جَارِيَةٌ', turkish: 'Orada akan bir pınar vardır.', topics: ['cennet', 'pınar'] },
    { number: 13, arabic: 'فِيهَا سُرُرٌ مَّرْفُوعَةٌ', turkish: 'Orada yükseltilmiş tahtlar vardır.', topics: ['cennet'] },
    { number: 17, arabic: 'أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ', turkish: 'Deveye bakmıyorlar mı, nasıl yaratılmış?', topics: ['yaratılış', 'deve', 'tefekkür'] },
    { number: 18, arabic: 'وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ', turkish: 'Göğe bakmıyorlar mı, nasıl yükseltilmiş?', topics: ['yaratılış', 'gök', 'tefekkür'] },
    { number: 19, arabic: 'وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ', turkish: 'Dağlara bakmıyorlar mı, nasıl dikilmiş?', topics: ['yaratılış', 'dağ', 'tefekkür'] },
    { number: 20, arabic: 'وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ', turkish: 'Yere bakmıyorlar mı, nasıl yayılmış?', topics: ['yaratılış', 'yer', 'tefekkür'] },
    { number: 21, arabic: 'فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ', turkish: 'Öğüt ver, sen ancak bir öğüt vericisin.', topics: ['tebliğ', 'öğüt'] },
    { number: 22, arabic: 'لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ', turkish: 'Onların üzerinde zorlayıcı değilsin.', topics: ['zorlama yok'] },
    { number: 25, arabic: 'إِنَّ إِلَيْنَا إِيَابَهُمْ', turkish: 'Şüphesiz onların dönüşü bizedir.', topics: ['ahiret', 'dönüş'] },
    { number: 26, arabic: 'ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُمْ', turkish: 'Sonra onların hesabı bize aittir.', topics: ['hesap'] },
  ]
};
registerSurah(surah088);

// ===== 89. FECR SURESİ =====
export const surah089: QuranSurah = {
  number: 89, nameArabic: 'الفجر', nameTurkish: 'Fecr', nameEnglish: 'The Dawn',
  revelationType: 'Mekki', verseCount: 30, juz: [30],
  description: 'Fecir vakti, Ad, Semud, Firavun, mutmain nefis',
  verses: [
    { number: 1, arabic: 'وَالْفَجْرِ', turkish: 'Fecre andolsun.', topics: ['yemin', 'fecir'] },
    { number: 2, arabic: 'وَلَيَالٍ عَشْرٍ', turkish: 'On geceye,', topics: ['yemin', 'zilhicce'] },
    { number: 3, arabic: 'وَالشَّفْعِ وَالْوَتْرِ', turkish: 'Çifte ve teke,', topics: ['yemin'] },
    { number: 4, arabic: 'وَاللَّيْلِ إِذَا يَسْرِ', turkish: 'Geçip giden geceye andolsun ki,', topics: ['gece', 'yemin'] },
    { number: 5, arabic: 'هَلْ فِي ذَٰلِكَ قَسَمٌ لِّذِي حِجْرٍ', turkish: 'Bunlarda akıl sahibi için yemin var değil mi?', topics: ['akıl'] },
    { number: 6, arabic: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ', turkish: 'Rabbinin Âd kavmine ne yaptığını görmedin mi?', topics: ['ad', 'helak'] },
    { number: 7, arabic: 'إِرَمَ ذَاتِ الْعِمَادِ', turkish: 'Sütunlar sahibi İrem\'e?', topics: ['irem', 'ad'] },
    { number: 8, arabic: 'الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ', turkish: 'Ki ülkelerde onun benzeri yaratılmamıştı.', topics: ['ad', 'medeniyet'] },
    { number: 9, arabic: 'وَثَمُودَ الَّذِينَ جَابُوا الصَّخْرَ بِالْوَادِ', turkish: 'Vadide kayaları oyan Semud\'a?', topics: ['semud', 'helak'] },
    { number: 10, arabic: 'وَفِرْعَوْنَ ذِي الْأَوْتَادِ', turkish: 'Kazıklar sahibi Firavun\'a?', topics: ['firavun'] },
    { number: 11, arabic: 'الَّذِينَ طَغَوْا فِي الْبِلَادِ', turkish: 'Onlar ki ülkelerde azgınlık ettiler.', topics: ['azgınlık'] },
    { number: 12, arabic: 'فَأَكْثَرُوا فِيهَا الْفَسَادَ', turkish: 'Oralarda bozgunculuğu artırdılar.', topics: ['fesat'] },
    { number: 13, arabic: 'فَصَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ', turkish: 'Rabbin de onların üzerine azap kırbacını indirdi.', topics: ['azap', 'helak'] },
    { number: 14, arabic: 'إِنَّ رَبَّكَ لَبِالْمِرْصَادِ', turkish: 'Şüphesiz Rabbin gözetleme yerindedir.', topics: ['allah', 'gözetleme'] },
    { number: 15, arabic: 'فَأَمَّا الْإِنسَانُ إِذَا مَا ابْتَلَاهُ رَبُّهُ فَأَكْرَمَهُ وَنَعَّمَهُ فَيَقُولُ رَبِّي أَكْرَمَنِ', turkish: 'İnsan var ya, Rabbi onu imtihan edip ikramda bulunduğu ve nimet verdiğinde "Rabbim bana ikram etti" der.', topics: ['imtihan', 'nimet', 'insan'] },
    { number: 16, arabic: 'وَأَمَّا إِذَا مَا ابْتَلَاهُ فَقَدَرَ عَلَيْهِ رِزْقَهُ فَيَقُولُ رَبِّي أَهَانَنِ', turkish: 'Ama onu sınayıp rızkını daralttığında ise, "Rabbim beni aşağıladı" der.', topics: ['imtihan', 'rızık', 'insan'] },
    { number: 17, arabic: 'كَلَّا بَل لَّا تُكْرِمُونَ الْيَتِيمَ', turkish: 'Hayır! Siz yetime ikram etmiyorsunuz.', topics: ['yetim', 'ikram'] },
    { number: 18, arabic: 'وَلَا تَحَاضُّونَ عَلَىٰ طَعَامِ الْمِسْكِينِ', turkish: 'Yoksulu doyurmayı birbirinize teşvik etmiyorsunuz.', topics: ['yoksul', 'yardım'] },
    { number: 19, arabic: 'وَتَأْكُلُونَ التُّرَاثَ أَكْلًا لَّمًّا', turkish: 'Mirası bir güzel yiyorsunuz.', topics: ['miras', 'hırs'] },
    { number: 20, arabic: 'وَتُحِبُّونَ الْمَالَ حُبًّا جَمًّا', turkish: 'Malı aşırı bir sevgiyle seviyorsunuz.', topics: ['mal', 'hırs'] },
    { number: 27, arabic: 'يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ', turkish: 'Ey huzura kavuşmuş nefis!', topics: ['nefis', 'huzur', 'mutmainne'] },
    { number: 28, arabic: 'ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً', turkish: 'Rabbine hoşnut edici ve hoşnut edilmiş olarak dön.', topics: ['rıza', 'allah', 'nefis'] },
    { number: 29, arabic: 'فَادْخُلِي فِي عِبَادِي', turkish: 'Kullarımın arasına gir.', topics: ['kulluk', 'cennet'] },
    { number: 30, arabic: 'وَادْخُلِي جَنَّتِي', turkish: 'Ve cennetime gir.', topics: ['cennet', 'son'] },
  ]
};
registerSurah(surah089);

// ===== 90. BELED SURESİ =====
export const surah090: QuranSurah = {
  number: 90, nameArabic: 'البلد', nameTurkish: 'Beled', nameEnglish: 'The City',
  revelationType: 'Mekki', verseCount: 20, juz: [30],
  description: 'Mekke şehri, sarp yokuş',
  verses: [
    { number: 1, arabic: 'لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ', turkish: 'Bu şehre (Mekke\'ye) yemin ederim.', topics: ['mekke', 'yemin'] },
    { number: 2, arabic: 'وَأَنتَ حِلٌّ بِهَٰذَا الْبَلَدِ', turkish: 'Sen de bu şehirde ikamet ediyorken.', topics: ['mekke', 'peygamber'] },
    { number: 3, arabic: 'وَوَالِدٍ وَمَا وَلَدَ', turkish: 'Babaya ve doğurduğuna andolsun ki,', topics: ['yemin', 'ebeveyn'] },
    { number: 4, arabic: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي كَبَدٍ', turkish: 'Biz insanı zorluk içinde yarattık.', topics: ['insan', 'zorluk', 'sınav'] },
    { number: 5, arabic: 'أَيَحْسَبُ أَن لَّن يَقْدِرَ عَلَيْهِ أَحَدٌ', turkish: 'İnsan, kimsenin ona güç yetiremeyeceğini mi sanıyor?', topics: ['kibir'] },
    { number: 8, arabic: 'أَلَمْ نَجْعَل لَّهُ عَيْنَيْنِ', turkish: 'Biz ona iki göz vermedik mi?', topics: ['nimet', 'göz'] },
    { number: 9, arabic: 'وَلِسَانًا وَشَفَتَيْنِ', turkish: 'Bir dil ve iki dudak.', topics: ['nimet', 'dil'] },
    { number: 10, arabic: 'وَهَدَيْنَاهُ النَّجْدَيْنِ', turkish: 'Ona iki yolu (hayır ve şerri) göstermedik mi?', topics: ['hidayet', 'irade', 'hayır', 'şer'] },
    { number: 11, arabic: 'فَلَا اقْتَحَمَ الْعَقَبَةَ', turkish: 'Fakat o sarp yokuşu aşamadı.', topics: ['sarp yokuş', 'zorluk'] },
    { number: 12, arabic: 'وَمَا أَدْرَاكَ مَا الْعَقَبَةُ', turkish: 'O sarp yokuşun ne olduğunu sen bilir misin?', topics: ['sarp yokuş'] },
    { number: 13, arabic: 'فَكُّ رَقَبَةٍ', turkish: 'Bir köle azat etmektir.', topics: ['köle azatı', 'iyilik'] },
    { number: 14, arabic: 'أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ', turkish: 'Veya açlık gününde yemek yedirmektir.', topics: ['yemek', 'yardım', 'açlık'] },
    { number: 15, arabic: 'يَتِيمًا ذَا مَقْرَبَةٍ', turkish: 'Yakın akraba bir yetime,', topics: ['yetim', 'akraba'] },
    { number: 16, arabic: 'أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ', turkish: 'Ya da yokluk içindeki bir yoksula.', topics: ['yoksul', 'yardım'] },
    { number: 17, arabic: 'ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ', turkish: 'Sonra iman edip birbirine sabrı tavsiye edenlerden ve merhameti tavsiye edenlerden olmaktır.', topics: ['iman', 'sabır', 'merhamet'] },
    { number: 18, arabic: 'أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ', turkish: 'İşte onlar sağ taraftakilerdirler.', topics: ['cennet'] },
    { number: 19, arabic: 'وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ', turkish: 'Ayetlerimizi inkâr edenler ise sol taraftakilerdirler.', topics: ['inkâr'] },
    { number: 20, arabic: 'عَلَيْهِمْ نَارٌ مُّؤْصَدَةٌ', turkish: 'Üzerlerine kapatılmış bir ateş vardır.', topics: ['cehennem'] },
  ]
};
registerSurah(surah090);

// ===== 91. ŞEMS SURESİ =====
export const surah091: QuranSurah = {
  number: 91, nameArabic: 'الشمس', nameTurkish: 'Şems', nameEnglish: 'The Sun',
  revelationType: 'Mekki', verseCount: 15, juz: [30],
  description: 'Güneş, nefis, Semud kavmi',
  verses: [
    { number: 1, arabic: 'وَالشَّمْسِ وَضُحَاهَا', turkish: 'Güneşe ve onun aydınlığına andolsun.', topics: ['yemin', 'güneş'] },
    { number: 2, arabic: 'وَالْقَمَرِ إِذَا تَلَاهَا', turkish: 'Onu izlediğinde aya,', topics: ['ay'] },
    { number: 3, arabic: 'وَالنَّهَارِ إِذَا جَلَّاهَا', turkish: 'Güneşi ortaya çıkardığında gündüze,', topics: ['gündüz'] },
    { number: 4, arabic: 'وَاللَّيْلِ إِذَا يَغْشَاهَا', turkish: 'Onu örttüğünde geceye,', topics: ['gece'] },
    { number: 5, arabic: 'وَالسَّمَاءِ وَمَا بَنَاهَا', turkish: 'Göğe ve onu bina edene,', topics: ['gök', 'yaratılış'] },
    { number: 6, arabic: 'وَالْأَرْضِ وَمَا طَحَاهَا', turkish: 'Yere ve onu yayıp döşeyene,', topics: ['yer', 'yaratılış'] },
    { number: 7, arabic: 'وَنَفْسٍ وَمَا سَوَّاهَا', turkish: 'Nefse ve onu düzenleyene andolsun ki,', topics: ['nefis', 'yaratılış'] },
    { number: 8, arabic: 'فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا', turkish: 'Ona kötülüğü ve iyiliği (takvasını) ilham etti.', topics: ['nefis', 'takva', 'fücur', 'irade'] },
    { number: 9, arabic: 'قَدْ أَفْلَحَ مَن زَكَّاهَا', turkish: 'Nefsini arındıran mutlaka kurtuluşa ermiştir.', topics: ['nefis', 'arınma', 'kurtuluş'] },
    { number: 10, arabic: 'وَقَدْ خَابَ مَن دَسَّاهَا', turkish: 'Onu kirleten de ziyana uğramıştır.', topics: ['nefis', 'kirlenme', 'ziyan'] },
    { number: 11, arabic: 'كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا', turkish: 'Semud kavmi azgınlığı yüzünden yalanladı.', topics: ['semud', 'inkâr'] },
    { number: 12, arabic: 'إِذِ انبَعَثَ أَشْقَاهَا', turkish: 'En bedbahtları ayağa kalktığında,', topics: ['semud'] },
    { number: 13, arabic: 'فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا', turkish: 'Allah\'ın elçisi onlara "Allah\'ın devesini ve onun su içme hakkını koruyun" dedi.', topics: ['semud', 'deve', 'peygamber'] },
    { number: 14, arabic: 'فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا', turkish: 'Onu yalanladılar ve deveyi kestiler. Rableri de günahları yüzünden onları helak edip yerle bir etti.', topics: ['semud', 'helak'] },
    { number: 15, arabic: 'وَلَا يَخَافُ عُقْبَاهَا', turkish: 'O (Allah) bunun sonucundan çekinmez.', topics: ['allah', 'kudret'] },
  ]
};
registerSurah(surah091);

// ===== 92. LEYL SURESİ =====
export const surah092: QuranSurah = {
  number: 92, nameArabic: 'الليل', nameTurkish: 'Leyl', nameEnglish: 'The Night',
  revelationType: 'Mekki', verseCount: 21, juz: [30],
  description: 'Gece, cömertlik ve cimrilik',
  verses: [
    { number: 1, arabic: 'وَاللَّيْلِ إِذَا يَغْشَىٰ', turkish: 'Bürüyüp örttüğünde geceye andolsun.', topics: ['gece', 'yemin'] },
    { number: 2, arabic: 'وَالنَّهَارِ إِذَا تَجَلَّىٰ', turkish: 'Aydınlandığında gündüze,', topics: ['gündüz', 'yemin'] },
    { number: 3, arabic: 'وَمَا خَلَقَ الذَّكَرَ وَالْأُنثَىٰ', turkish: 'Erkeği ve dişiyi yaratana andolsun ki,', topics: ['yaratılış', 'erkek', 'kadın'] },
    { number: 4, arabic: 'إِنَّ سَعْيَكُمْ لَشَتَّىٰ', turkish: 'Çalışmalarınız birbirinden farklıdır.', topics: ['çalışma', 'farklılık'] },
    { number: 5, arabic: 'فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ', turkish: 'Kim verir ve takva sahibi olursa,', topics: ['infak', 'takva'] },
    { number: 6, arabic: 'وَصَدَّقَ بِالْحُسْنَىٰ', turkish: 'Ve en güzeli (kelime-i tevhidi) tasdik ederse,', topics: ['iman'] },
    { number: 7, arabic: 'فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ', turkish: 'Biz de onu en kolay yola hazırlarız.', topics: ['kolaylık', 'hayır'] },
    { number: 8, arabic: 'وَأَمَّا مَن بَخِلَ وَاسْتَغْنَىٰ', turkish: 'Kim de cimrilik eder ve kendini müstağni sayarsa,', topics: ['cimrilik', 'kibir'] },
    { number: 9, arabic: 'وَكَذَّبَ بِالْحُسْنَىٰ', turkish: 'Ve en güzeli yalanlarsa,', topics: ['inkâr'] },
    { number: 10, arabic: 'فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ', turkish: 'Biz de onu en zor yola hazırlarız.', topics: ['zorluk'] },
    { number: 11, arabic: 'وَمَا يُغْنِي عَنْهُ مَالُهُ إِذَا تَرَدَّىٰ', turkish: 'Yuvarlanıp giderken malı ona fayda vermez.', topics: ['mal', 'faydasızlık'] },
    { number: 12, arabic: 'إِنَّ عَلَيْنَا لَلْهُدَىٰ', turkish: 'Şüphesiz yol göstermek bize aittir.', topics: ['hidayet', 'allah'] },
    { number: 13, arabic: 'وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ', turkish: 'Şüphesiz ahiret de dünya da bizimdir.', topics: ['allah', 'hâkimiyet'] },
    { number: 14, arabic: 'فَأَنذَرْتُكُمْ نَارًا تَلَظَّىٰ', turkish: 'Ben sizi alevli bir ateşe karşı uyardım.', topics: ['uyarı', 'cehennem'] },
    { number: 15, arabic: 'لَا يَصْلَاهَا إِلَّا الْأَشْقَى', turkish: 'Oraya ancak en bedbaht olan girer.', topics: ['cehennem'] },
    { number: 16, arabic: 'الَّذِي كَذَّبَ وَتَوَلَّىٰ', turkish: 'O yalanladı ve yüz çevirdi.', topics: ['inkâr'] },
    { number: 17, arabic: 'وَسَيُجَنَّبُهَا الْأَتْقَى', turkish: 'En çok takva sahibi olan ondan uzak tutulacaktır.', topics: ['takva', 'cennet'] },
    { number: 18, arabic: 'الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ', turkish: 'O, arınmak için malını veren kimsedir.', topics: ['infak', 'arınma', 'zekât'] },
    { number: 19, arabic: 'وَمَا لِأَحَدٍ عِندَهُ مِن نِّعْمَةٍ تُجْزَىٰ', turkish: 'Onun yanında hiç kimsenin karşılık verilecek bir nimeti yoktur.', topics: ['ihlas', 'karşılıksız'] },
    { number: 20, arabic: 'إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ', turkish: 'Yalnız yüce Rabbinin rızasını aramak için verir.', topics: ['ihlas', 'rıza', 'allah'] },
    { number: 21, arabic: 'وَلَسَوْفَ يَرْضَىٰ', turkish: 'Ve o mutlaka hoşnut olacaktır.', topics: ['rıza', 'mükâfat'] },
  ]
};
registerSurah(surah092);

// ===== 98. BEYYİNE SURESİ =====
export const surah098: QuranSurah = {
  number: 98, nameArabic: 'البينة', nameTurkish: 'Beyyine', nameEnglish: 'The Clear Proof',
  revelationType: 'Medeni', verseCount: 8, juz: [30],
  description: 'Açık delil, kitap ehli',
  verses: [
    { number: 1, arabic: 'لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ', turkish: 'Kitap ehlinden ve müşriklerden inkârcılar, kendilerine apaçık delil gelinceye kadar ayrılacak değillerdi.', topics: ['ehl-i kitap', 'müşrik', 'delil'] },
    { number: 2, arabic: 'رَسُولٌ مِّنَ اللَّهِ يَتْلُو صُحُفًا مُّطَهَّرَةً', turkish: 'Allah tarafından gönderilmiş, tertemiz sahifeleri okuyan bir elçidir.', topics: ['peygamber', 'kuran'] },
    { number: 3, arabic: 'فِيهَا كُتُبٌ قَيِّمَةٌ', turkish: 'İçinde dosdoğru hükümler vardır.', topics: ['kuran', 'hüküm'] },
    { number: 5, arabic: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ وَذَٰلِكَ دِينُ الْقَيِّمَةِ', turkish: 'Halbuki onlara, dini yalnız Allah\'a has kılarak ve hanifler olarak O\'na kulluk etmeleri, namazı kılmaları, zekâtı vermeleri emredilmişti. İşte dosdoğru din budur.', topics: ['ihlas', 'ibadet', 'namaz', 'zekât', 'din'] },
    { number: 6, arabic: 'إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ', turkish: 'Kitap ehlinden ve müşriklerden inkâr edenler cehennem ateşindedirler, orada ebedî kalacaklardır. Onlar yaratıkların en kötüsüdürler.', topics: ['cehennem', 'inkâr'] },
    { number: 7, arabic: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ', turkish: 'İman edip salih amel işleyenler ise yaratıkların en hayırlısıdırlar.', topics: ['iman', 'salih amel'] },
    { number: 8, arabic: 'جَزَاؤُهُمْ عِندَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ', turkish: 'Onların Rableri katında mükâfatı, altlarından ırmaklar akan Adn cennetleridir. Orada ebedî kalacaklardır. Allah onlardan razı olmuş, onlar da Allah\'tan razı olmuşlardır. İşte bu, Rabbinden korkan kimseler içindir.', topics: ['cennet', 'rıza', 'haşyet'] },
  ]
};
registerSurah(surah098);

// ===== 100. ÂDİYÂT SURESİ =====
export const surah100: QuranSurah = {
  number: 100, nameArabic: 'العاديات', nameTurkish: 'Âdiyât', nameEnglish: 'The Coursers',
  revelationType: 'Mekki', verseCount: 11, juz: [30],
  description: 'Koşan atlar, insanın nankörlüğü',
  verses: [
    { number: 1, arabic: 'وَالْعَادِيَاتِ ضَبْحًا', turkish: 'Soluk soluğa koşanlara andolsun.', topics: ['yemin', 'at'] },
    { number: 2, arabic: 'فَالْمُورِيَاتِ قَدْحًا', turkish: 'Çakarak kıvılcım saçanlara,', topics: ['at'] },
    { number: 3, arabic: 'فَالْمُغِيرَاتِ صُبْحًا', turkish: 'Sabahleyin baskın yapanlara,', topics: ['at', 'cihad'] },
    { number: 4, arabic: 'فَأَثَرْنَ بِهِ نَقْعًا', turkish: 'Orada tozu dumana katanlara,', topics: ['at'] },
    { number: 5, arabic: 'فَوَسَطْنَ بِهِ جَمْعًا', turkish: 'Bir topluluğun ortasına dalanlara andolsun ki,', topics: ['at'] },
    { number: 6, arabic: 'إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ', turkish: 'Şüphesiz insan Rabbine karşı çok nankördür.', topics: ['nankörlük', 'insan'] },
    { number: 7, arabic: 'وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ', turkish: 'Ve buna kendisi de şahittir.', topics: ['şahit'] },
    { number: 8, arabic: 'وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ', turkish: 'Şüphesiz o, mal sevgisi bakımından çok şiddetlidir.', topics: ['mal', 'hırs'] },
    { number: 9, arabic: 'أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ', turkish: 'Kabirlerde bulunanlar diriltilip dışarı atıldığında,', topics: ['diriliş'] },
    { number: 10, arabic: 'وَحُصِّلَ مَا فِي الصُّدُورِ', turkish: 'Ve kalplerde gizlenen ortaya konduğunda,', topics: ['kıyamet', 'sır'] },
    { number: 11, arabic: 'إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ', turkish: 'Şüphesiz Rableri o gün onlardan haberdardır.', topics: ['allah', 'ilim', 'hesap'] },
  ]
};
registerSurah(surah100);

// ===== 101. KÂRİA SURESİ =====
export const surah101: QuranSurah = {
  number: 101, nameArabic: 'القارعة', nameTurkish: 'Kâria', nameEnglish: 'The Calamity',
  revelationType: 'Mekki', verseCount: 11, juz: [30],
  description: 'Kapıyı çalan kıyamet, terazi',
  verses: [
    { number: 1, arabic: 'الْقَارِعَةُ', turkish: 'Kâria! (Kapı çalan büyük felaket!)', topics: ['kıyamet'] },
    { number: 2, arabic: 'مَا الْقَارِعَةُ', turkish: 'Kâria nedir?', topics: ['kıyamet'] },
    { number: 3, arabic: 'وَمَا أَدْرَاكَ مَا الْقَارِعَةُ', turkish: 'Kâria\'nın ne olduğunu sen bilir misin?', topics: ['kıyamet'] },
    { number: 4, arabic: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ', turkish: 'O gün insanlar yayılmış kelebekler gibi olacaklar.', topics: ['kıyamet'] },
    { number: 5, arabic: 'وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ', turkish: 'Dağlar atılmış renkli yün gibi olacaktır.', topics: ['kıyamet', 'dağ'] },
    { number: 6, arabic: 'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ', turkish: 'Tartıları ağır basan kimseye gelince,', topics: ['terazi', 'hesap'] },
    { number: 7, arabic: 'فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ', turkish: 'O, hoşnut bir hayat içindedir.', topics: ['cennet', 'rıza'] },
    { number: 8, arabic: 'وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ', turkish: 'Tartıları hafif gelen kimseye gelince,', topics: ['terazi', 'hesap'] },
    { number: 9, arabic: 'فَأُمُّهُ هَاوِيَةٌ', turkish: 'Onun anası (varacağı yer) Hâviye\'dir.', topics: ['cehennem', 'haviye'] },
    { number: 10, arabic: 'وَمَا أَدْرَاكَ مَا هِيَهْ', turkish: 'Hâviye\'nin ne olduğunu sana ne bildirdi?', topics: ['cehennem'] },
    { number: 11, arabic: 'نَارٌ حَامِيَةٌ', turkish: 'Kızgın bir ateştir.', topics: ['cehennem', 'ateş'] },
  ]
};
registerSurah(surah101);

// ===== 102. TEKÂSÜR SURESİ =====
export const surah102: QuranSurah = {
  number: 102, nameArabic: 'التكاثر', nameTurkish: 'Tekâsür', nameEnglish: 'The Rivalry in Worldly Increase',
  revelationType: 'Mekki', verseCount: 8, juz: [30],
  description: 'Çokluk yarışı, kabir ziyareti',
  verses: [
    { number: 1, arabic: 'أَلْهَاكُمُ التَّكَاثُرُ', turkish: 'Çokluk yarışı sizi oyaladı.', topics: ['dünya', 'hırs', 'gaflet'] },
    { number: 2, arabic: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ', turkish: 'Ta ki kabirleri ziyaret ettiniz (ölüp kabre girdiniz).', topics: ['ölüm', 'kabir'] },
    { number: 3, arabic: 'كَلَّا سَوْفَ تَعْلَمُونَ', turkish: 'Hayır! Yakında bileceksiniz.', topics: ['uyarı'] },
    { number: 4, arabic: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ', turkish: 'Hayır, hayır! Yakında bileceksiniz.', topics: ['uyarı'] },
    { number: 5, arabic: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ', turkish: 'Hayır! Kesin bilgi ile bilseydiniz.', topics: ['yakin', 'ilim'] },
    { number: 6, arabic: 'لَتَرَوُنَّ الْجَحِيمَ', turkish: 'Muhakkak cehennemi göreceksiniz.', topics: ['cehennem'] },
    { number: 7, arabic: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ', turkish: 'Sonra onu kesinlikle gözünüzle göreceksiniz.', topics: ['cehennem', 'yakin'] },
    { number: 8, arabic: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ', turkish: 'Sonra o gün nimetlerden mutlaka sorulacaksınız.', topics: ['hesap', 'nimet'] },
  ]
};
registerSurah(surah102);
