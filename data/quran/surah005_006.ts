// Sureler 5-6: Mâide ve En'âm — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 5. MÂİDE SURESİ =====
export const surah005: QuranSurah = {
  number: 5, nameArabic: 'المائدة', nameTurkish: 'Mâide', nameEnglish: 'The Table Spread',
  revelationType: 'Medeni', verseCount: 120, juz: [6, 7],
  description: 'Sofra, ahitlere vefa, helal-haram, hırsızlık cezası',
  verses: [
    { number: 1, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ', turkish: 'Ey iman edenler! Akitlerinizi yerine getirin.', topics: ['akit', 'ahde vefa', 'sözleşme'] },
    { number: 2, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُحِلُّوا شَعَائِرَ اللَّهِ', turkish: 'Ey iman edenler! Allah\'ın (koyduğu dinin) nişanelerine saygısızlık etmeyin.', topics: ['şeair', 'saygı'] },
    { number: 3, arabic: 'حُرِّمَتْ عَلَيْكُمُ الْمَيْتَةُ وَالدَّمُ وَلَحْمُ الْخِنزِيرِ', turkish: 'Ölü hayvan, kan, domuz eti size haram kılındı.', topics: ['haram', 'helal', 'yemek', 'domuz'] },
    { number: 5, arabic: 'الْيَوْمَ أُحِلَّ لَكُمُ الطَّيِّبَاتُ وَطَعَامُ الَّذِينَ أُوتُوا الْكِتَابَ حِلٌّ لَّكُمْ', turkish: 'Bugün size temiz ve iyi şeyler helal kılındı. Kitap verilenlerin yiyecekleri de size helaldir.', topics: ['helal', 'ehl-i kitap'] },
    { number: 6, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ', turkish: 'Ey iman edenler! Namaza kalktığınız zaman yüzlerinizi ve dirseklerinize kadar ellerinizi yıkayın; başlarınızı meshedin ve topuklara kadar ayaklarınızı yıkayın.', topics: ['abdest', 'namaz', 'temizlik'] },
    { number: 8, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا', turkish: 'Ey iman edenler! Allah için hakkı ayakta tutan, adaletle şahitlik eden kimseler olun. Bir topluma olan öfkeniz sizi adaletsizliğe sürüklemesin.', topics: ['adalet', 'şahitlik', 'hak'] },
    { number: 27, arabic: 'وَاتْلُ عَلَيْهِمْ نَبَأَ ابْنَيْ آدَمَ بِالْحَقِّ', turkish: 'Onlara Âdem\'in iki oğlunun haberini gerçek olarak oku.', topics: ['habil', 'kabil', 'adem'] },
    { number: 32, arabic: 'مِنْ أَجْلِ ذَٰلِكَ كَتَبْنَا عَلَىٰ بَنِي إِسْرَائِيلَ أَنَّهُ مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا', turkish: 'Bu yüzden İsrailoğullarına şunu yazdık: Kim bir cana kıymamış veya yeryüzünde bozgunculuk yapmamış bir kişiyi öldürürse sanki bütün insanları öldürmüş gibidir. Kim de birini yaşatırsa sanki bütün insanları yaşatmış gibidir.', topics: ['cinayet', 'hayat', 'adalet', 'insan hakları'] },
    { number: 38, arabic: 'وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا جَزَاءً بِمَا كَسَبَا نَكَالًا مِّنَ اللَّهِ', turkish: 'Hırsızlık eden erkek ve kadının yaptıklarına karşılık Allah\'tan bir ceza olarak ellerini kesin.', topics: ['hırsızlık', 'ceza', 'had'] },
    { number: 44, arabic: 'إِنَّا أَنزَلْنَا التَّوْرَاةَ فِيهَا هُدًى وَنُورٌ', turkish: 'Biz Tevrat\'ı içinde bir hidayet ve nur olarak indirdik.', topics: ['tevrat', 'kitap'] },
    { number: 46, arabic: 'وَقَفَّيْنَا عَلَىٰ آثَارِهِم بِعِيسَى ابْنِ مَرْيَمَ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ التَّوْرَاةِ', turkish: 'Ardından onların izinde Meryem oğlu Îsâ\'yı, önündeki Tevrat\'ı doğrulayıcı olarak gönderdik.', topics: ['isa', 'meryem', 'tevrat', 'incil'] },
    { number: 48, arabic: 'وَأَنزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ', turkish: 'Sana da, önceki kitapları tasdik edici ve onlara şahit olarak Kitab\'ı (Kur\'an\'ı) indirdik.', topics: ['kuran', 'kitap', 'tasdik'] },
    { number: 51, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا الْيَهُودَ وَالنَّصَارَىٰ أَوْلِيَاءَ', turkish: 'Ey iman edenler! Yahudileri ve Hristiyanları veliler edinmeyin.', topics: ['velî', 'yahudi', 'hristiyan'] },
    { number: 54, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا مَن يَرْتَدَّ مِنكُمْ عَن دِينِهِ فَسَوْفَ يَأْتِي اللَّهُ بِقَوْمٍ يُحِبُّهُمْ وَيُحِبُّونَهُ', turkish: 'Ey iman edenler! İçinizden kim dininden dönerse bilsin ki Allah, sevdiği ve kendisini seven bir toplum getirecektir.', topics: ['irtidat', 'allah sevgisi'] },
    { number: 67, arabic: 'يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنزِلَ إِلَيْكَ مِن رَّبِّكَ', turkish: 'Ey Resul! Rabbinden sana indirileni tebliğ et.', topics: ['tebliğ', 'peygamber'] },
    { number: 72, arabic: 'لَقَدْ كَفَرَ الَّذِينَ قَالُوا إِنَّ اللَّهَ هُوَ الْمَسِيحُ ابْنُ مَرْيَمَ', turkish: '"Allah, Meryem oğlu Mesih\'tir" diyenler andolsun ki kâfir olmuşlardır.', topics: ['tevhid', 'isa', 'hristiyanlık'] },
    { number: 82, arabic: 'لَتَجِدَنَّ أَشَدَّ النَّاسِ عَدَاوَةً لِّلَّذِينَ آمَنُوا الْيَهُودَ وَالَّذِينَ أَشْرَكُوا', turkish: 'İnsanların müminlere en şiddetli düşmanı olarak Yahudileri ve müşrikleri bulursun.', topics: ['düşmanlık', 'yahudi', 'müşrik'] },
    { number: 90, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ', turkish: 'Ey iman edenler! İçki, kumar, dikili taşlar ve fal okları şeytanın pis işlerindendir. Bunlardan kaçının ki kurtuluşa eresiniz.', topics: ['içki', 'kumar', 'haram', 'şeytan'] },
    { number: 105, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا عَلَيْكُمْ أَنفُسَكُمْ لَا يَضُرُّكُم مَّن ضَلَّ إِذَا اهْتَدَيْتُمْ', turkish: 'Ey iman edenler! Siz kendinize bakın. Siz doğru yolda olursanız, sapan size zarar veremez.', topics: ['sorumluluk', 'hidayet'] },
    { number: 116, arabic: 'وَإِذْ قَالَ اللَّهُ يَا عِيسَى ابْنَ مَرْيَمَ أَأَنتَ قُلْتَ لِلنَّاسِ اتَّخِذُونِي وَأُمِّيَ إِلَٰهَيْنِ مِن دُونِ اللَّهِ', turkish: 'Allah şöyle diyecek: "Ey Meryem oğlu Îsâ! Sen mi insanlara \'Beni ve annemi Allah\'tan başka iki ilah edinin\' dedin?"', topics: ['isa', 'tevhid', 'hristiyanlık'] },
    { number: 120, arabic: 'لِلَّهِ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا فِيهِنَّ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', turkish: 'Göklerin, yerin ve onlardaki her şeyin mülkü Allah\'ındır. O her şeye kadirdir.', topics: ['allah', 'mülk', 'kudret'] },
  ]
};
registerSurah(surah005);

// ===== 6. EN'ÂM SURESİ =====
export const surah006: QuranSurah = {
  number: 6, nameArabic: 'الأنعام', nameTurkish: 'En\'âm', nameEnglish: 'The Cattle',
  revelationType: 'Mekki', verseCount: 165, juz: [7, 8],
  description: 'Hayvanlar, tevhid, putperestlik, İbrahim\'in delilleri',
  verses: [
    { number: 1, arabic: 'الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ', turkish: 'Hamd, gökleri ve yeri yaratan, karanlıkları ve aydınlığı var eden Allah\'a mahsustur.', topics: ['hamd', 'yaratılış'] },
    { number: 12, arabic: 'قُل لِّمَن مَّا فِي السَّمَاوَاتِ وَالْأَرْضِ قُل لِّلَّهِ', turkish: 'De ki: "Göklerde ve yerde bulunanlar kimindir?" De ki: "Allah\'ındır."', topics: ['allah', 'mülk'] },
    { number: 17, arabic: 'وَإِن يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ', turkish: 'Allah sana bir zarar dokundurursa onu O\'ndan başka giderecek yoktur.', topics: ['allah', 'yardım', 'tevekkül'] },
    { number: 38, arabic: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ وَلَا طَائِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّا أُمَمٌ أَمْثَالُكُم', turkish: 'Yeryüzünde yürüyen hiçbir hayvan ve iki kanadıyla uçan hiçbir kuş yoktur ki sizin gibi topluluklar olmasın.', topics: ['hayvan', 'kuş', 'topluluk'] },
    { number: 59, arabic: 'وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ', turkish: 'Gaybın anahtarları O\'nun katındadır. Onları ancak O bilir.', topics: ['gayb', 'allah', 'ilim'] },
    { number: 73, arabic: 'وَهُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ', turkish: 'Gökleri ve yeri hak olarak yaratan O\'dur.', topics: ['yaratılış', 'hak'] },
    { number: 74, arabic: 'وَإِذْ قَالَ إِبْرَاهِيمُ لِأَبِيهِ آزَرَ أَتَتَّخِذُ أَصْنَامًا آلِهَةً', turkish: 'İbrahim babası Âzer\'e demişti ki: "Putları ilah mı ediniyorsun?"', topics: ['ibrahim', 'tevhid', 'put'] },
    { number: 75, arabic: 'وَكَذَٰلِكَ نُرِي إِبْرَاهِيمَ مَلَكُوتَ السَّمَاوَاتِ وَالْأَرْضِ', turkish: 'Böylece İbrahim\'e göklerin ve yerin melekûtunu gösteriyorduk.', topics: ['ibrahim', 'tefekkür'] },
    { number: 76, arabic: 'فَلَمَّا جَنَّ عَلَيْهِ اللَّيْلُ رَأَىٰ كَوْكَبًا قَالَ هَٰذَا رَبِّي', turkish: 'Gece karanlığı basınca bir yıldız gördü. "Bu benim Rabbim" dedi.', topics: ['ibrahim', 'yıldız', 'tevhid'] },
    { number: 77, arabic: 'فَلَمَّا رَأَى الْقَمَرَ بَازِغًا قَالَ هَٰذَا رَبِّي', turkish: 'Ayı doğarken görünce "Bu benim Rabbim" dedi.', topics: ['ibrahim', 'ay', 'tevhid'] },
    { number: 78, arabic: 'فَلَمَّا رَأَى الشَّمْسَ بَازِغَةً قَالَ هَٰذَا رَبِّي هَٰذَا أَكْبَرُ', turkish: 'Güneşi doğarken görünce "Bu benim Rabbim, bu daha büyük" dedi.', topics: ['ibrahim', 'güneş', 'tevhid'] },
    { number: 79, arabic: 'إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ', turkish: '"Ben hanif olarak yüzümü gökleri ve yeri yaratana çevirdim. Ben müşriklerden değilim."', topics: ['ibrahim', 'tevhid', 'hanif'] },
    { number: 95, arabic: 'إِنَّ اللَّهَ فَالِقُ الْحَبِّ وَالنَّوَىٰ يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَمُخْرِجُ الْمَيِّتِ مِنَ الْحَيِّ', turkish: 'Şüphesiz Allah taneyi ve çekirdeği yaran, ölüden diriyi, diriden ölüyü çıkarandır.', topics: ['yaratılış', 'allah', 'hayat', 'ölüm'] },
    { number: 103, arabic: 'لَّا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ وَهُوَ اللَّطِيفُ الْخَبِيرُ', turkish: 'Gözler O\'nu göremez, O gözleri görür. O Latîf\'tir, Habîr\'dir.', topics: ['allah', 'latif', 'habir', 'sıfat'] },
    { number: 151, arabic: 'قُلْ تَعَالَوْا أَتْلُ مَا حَرَّمَ رَبُّكُمْ عَلَيْكُمْ أَلَّا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا', turkish: 'De ki: "Gelin, Rabbinizin size neleri haram kıldığını okuyayım: O\'na hiçbir şeyi ortak koşmayın. Ana babaya iyilik edin."', topics: ['tevhid', 'ana baba', 'haram'] },
    { number: 160, arabic: 'مَن جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا', turkish: 'Kim bir iyilik getirirse ona on katı verilir.', topics: ['iyilik', 'sevap', 'mükâfat'] },
    { number: 162, arabic: 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ', turkish: 'De ki: "Namazım, ibadetlerim, hayatım ve ölümüm âlemlerin Rabbi Allah içindir."', topics: ['namaz', 'ibadet', 'ihlas', 'allah'] },
    { number: 164, arabic: 'قُلْ أَغَيْرَ اللَّهِ أَبْغِي رَبًّا وَهُوَ رَبُّ كُلِّ شَيْءٍ', turkish: 'De ki: "Her şeyin Rabbi O iken ben Allah\'tan başka Rab mi arayacağım?"', topics: ['tevhid', 'allah'] },
    { number: 165, arabic: 'وَهُوَ الَّذِي جَعَلَكُمْ خَلَائِفَ الْأَرْضِ', turkish: 'Sizi yeryüzünün halifeleri yapan O\'dur.', topics: ['halife', 'insan', 'sınav'] },
  ]
};
registerSurah(surah006);
