// Sureler 7-9: A'râf, Enfâl, Tevbe — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 7. A'RÂF SURESİ =====
export const surah007: QuranSurah = {
  number: 7, nameArabic: 'الأعراف', nameTurkish: 'A\'râf', nameEnglish: 'The Heights',
  revelationType: 'Mekki', verseCount: 206, juz: [8, 9],
  description: 'A\'raf ehli, Âdem, İblis, peygamber kıssaları',
  verses: [
    { number: 11, arabic: 'وَلَقَدْ خَلَقْنَاكُمْ ثُمَّ صَوَّرْنَاكُمْ ثُمَّ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ', turkish: 'Andolsun sizi yarattık, sonra şekil verdik, sonra meleklere "Âdem\'e secde edin" dedik.', topics: ['adem', 'yaratılış', 'secde', 'melek'] },
    { number: 12, arabic: 'قَالَ مَا مَنَعَكَ أَلَّا تَسْجُدَ إِذْ أَمَرْتُكَ قَالَ أَنَا خَيْرٌ مِّنْهُ خَلَقْتَنِي مِن نَّارٍ وَخَلَقْتَهُ مِن طِينٍ', turkish: '"Sana emrettiğimde secde etmene ne engel oldu?" dedi. (İblis) "Ben ondan hayırlıyım, beni ateşten, onu çamurdan yarattın" dedi.', topics: ['iblis', 'kibir', 'secde'] },
    { number: 16, arabic: 'قَالَ فَبِمَا أَغْوَيْتَنِي لَأَقْعُدَنَّ لَهُمْ صِرَاطَكَ الْمُسْتَقِيمَ', turkish: '(İblis) "Beni azdırmana karşılık, andolsun ki onlar için senin doğru yolunun üzerinde oturacağım" dedi.', topics: ['iblis', 'şeytan', 'vesvese'] },
    { number: 17, arabic: 'ثُمَّ لَآتِيَنَّهُم مِّن بَيْنِ أَيْدِيهِمْ وَمِنْ خَلْفِهِمْ وَعَنْ أَيْمَانِهِمْ وَعَن شَمَائِلِهِمْ', turkish: '"Sonra elbette önlerinden, arkalarından, sağlarından, sollarından sokulacağım."', topics: ['iblis', 'şeytan', 'tuzak'] },
    { number: 23, arabic: 'قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', turkish: '"Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen biz kaybedenlerden oluruz" dediler.', topics: ['adem', 'tövbe', 'dua', 'bağışlanma'] },
    { number: 26, arabic: 'يَا بَنِي آدَمَ قَدْ أَنزَلْنَا عَلَيْكُمْ لِبَاسًا يُوَارِي سَوْآتِكُمْ وَرِيشًا وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ', turkish: 'Ey Âdemoğulları! Size avret yerlerinizi örtecek giysi ve süs elbiseleri verdik. Takva elbisesi ise en hayırlısıdır.', topics: ['giysi', 'takva', 'örtünme'] },
    { number: 31, arabic: 'يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ', turkish: 'Ey Âdemoğulları! Her mescide gidişinizde güzel elbiselerinizi giyin; yiyin için fakat israf etmeyin. Allah israf edenleri sevmez.', topics: ['israf', 'yemek', 'mescid', 'temizlik'] },
    { number: 54, arabic: 'إِنَّ رَبَّكُمُ اللَّهُ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ', turkish: 'Rabbiniz, gökleri ve yeri altı günde yaratan, sonra Arş\'a istivâ eden Allah\'tır.', topics: ['yaratılış', 'arş', 'allah'] },
    { number: 56, arabic: 'وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا وَادْعُوهُ خَوْفًا وَطَمَعًا', turkish: 'Yeryüzü ıslah edildikten sonra orada bozgunculuk yapmayın. O\'na korku ve umutla dua edin.', topics: ['bozgunculuk', 'dua', 'ıslah'] },
    { number: 96, arabic: 'وَلَوْ أَنَّ أَهْلَ الْقُرَىٰ آمَنُوا وَاتَّقَوْا لَفَتَحْنَا عَلَيْهِم بَرَكَاتٍ مِّنَ السَّمَاءِ وَالْأَرْضِ', turkish: 'Eğer o memleketlerin halkı iman edip takvaya erişselerdi, onlara gökten ve yerden bereketler açardık.', topics: ['iman', 'takva', 'bereket'] },
    { number: 156, arabic: 'وَاكْتُبْ لَنَا فِي هَٰذِهِ الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ', turkish: 'Biz için bu dünyada da ahirette de iyilik yaz.', topics: ['dua', 'iyilik'] },
    { number: 172, arabic: 'وَإِذْ أَخَذَ رَبُّكَ مِن بَنِي آدَمَ مِن ظُهُورِهِمْ ذُرِّيَّتَهُمْ وَأَشْهَدَهُمْ عَلَىٰ أَنفُسِهِمْ أَلَسْتُ بِرَبِّكُمْ قَالُوا بَلَىٰ', turkish: 'Hani Rabbin Âdemoğullarının sırtlarından zürriyetlerini almış ve onları kendi nefislerine şahit tutmuştu: "Ben sizin Rabbiniz değil miyim?" Onlar da "Evet, şahit olduk" demişlerdi.', topics: ['misak', 'ahit', 'fıtrat', 'bezm-i elest'] },
    { number: 180, arabic: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا', turkish: 'En güzel isimler (Esmâü\'l-Hüsnâ) Allah\'ındır. O hâlde O\'na o güzel isimlerle dua edin.', topics: ['esmaül hüsna', 'allah', 'dua', 'isimler'] },
    { number: 199, arabic: 'خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ', turkish: 'Sen af yolunu tut, iyiliği emret ve cahillerden yüz çevir.', topics: ['af', 'iyilik', 'ahlak', 'cahillik'] },
    { number: 205, arabic: 'وَاذْكُر رَّبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً', turkish: 'Rabbini içinden yalvararak ve korkarak zikret.', topics: ['zikir', 'dua', 'korku'] },
  ]
};
registerSurah(surah007);

// ===== 8. ENFÂL SURESİ =====
export const surah008: QuranSurah = {
  number: 8, nameArabic: 'الأنفال', nameTurkish: 'Enfâl', nameEnglish: 'The Spoils of War',
  revelationType: 'Medeni', verseCount: 75, juz: [9, 10],
  description: 'Ganimetler, Bedir Savaşı',
  verses: [
    { number: 1, arabic: 'يَسْأَلُونَكَ عَنِ الْأَنفَالِ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ', turkish: 'Sana ganimetleri soruyorlar. De ki: "Ganimetler Allah\'a ve Resûlüne aittir."', topics: ['ganimet', 'savaş'] },
    { number: 2, arabic: 'إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ', turkish: 'Müminler ancak o kimselerdir ki Allah anıldığında kalpleri titrer, ayetleri okunduğunda imanları artar ve yalnız Rablerine tevekkül ederler.', topics: ['iman', 'mümin', 'tevekkül', 'kalp'] },
    { number: 17, arabic: 'فَلَمْ تَقْتُلُوهُمْ وَلَٰكِنَّ اللَّهَ قَتَلَهُمْ', turkish: 'Siz öldürmediniz, onları Allah öldürdü.', topics: ['bedir', 'allah', 'yardım'] },
    { number: 24, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَجِيبُوا لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ', turkish: 'Ey iman edenler! Sizi hayat verecek şeylere davet ettiğinde Allah\'ın ve Resûlünün davetine uyun.', topics: ['itaat', 'davet', 'hayat'] },
    { number: 28, arabic: 'وَاعْلَمُوا أَنَّمَا أَمْوَالُكُمْ وَأَوْلَادُكُمْ فِتْنَةٌ وَأَنَّ اللَّهَ عِندَهُ أَجْرٌ عَظِيمٌ', turkish: 'Bilin ki mallarınız ve çocuklarınız birer imtihandır. Allah katında ise büyük mükâfat vardır.', topics: ['mal', 'çocuk', 'imtihan'] },
    { number: 29, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَتَّقُوا اللَّهَ يَجْعَل لَّكُمْ فُرْقَانًا', turkish: 'Ey iman edenler! Allah\'tan sakınırsanız O size hakkı batıldan ayırt edecek bir anlayış verir.', topics: ['takva', 'furkan', 'basiret'] },
    { number: 46, arabic: 'وَأَطِيعُوا اللَّهَ وَرَسُولَهُ وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ وَاصْبِرُوا إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', turkish: 'Allah\'a ve Resûlüne itaat edin, çekişmeyin; sonra gevşersiniz ve kuvvetiniz gider. Sabredin! Allah sabredenlerle beraberdir.', topics: ['itaat', 'birlik', 'sabır'] },
    { number: 60, arabic: 'وَأَعِدُّوا لَهُم مَّا اسْتَطَعْتُم مِّن قُوَّةٍ وَمِن رِّبَاطِ الْخَيْلِ تُرْهِبُونَ بِهِ عَدُوَّ اللَّهِ وَعَدُوَّكُمْ', turkish: 'Onlara karşı gücünüz yettiği kadar kuvvet ve savaş atları hazırlayın.', topics: ['savunma', 'hazırlık', 'güç'] },
    { number: 72, arabic: 'إِنَّ الَّذِينَ آمَنُوا وَهَاجَرُوا وَجَاهَدُوا بِأَمْوَالِهِمْ وَأَنفُسِهِمْ فِي سَبِيلِ اللَّهِ', turkish: 'İman edip hicret edenler ve Allah yolunda mallarıyla canlarıyla cihad edenler...', topics: ['iman', 'hicret', 'cihad'] },
  ]
};
registerSurah(surah008);

// ===== 9. TEVBE SURESİ =====
export const surah009: QuranSurah = {
  number: 9, nameArabic: 'التوبة', nameTurkish: 'Tevbe', nameEnglish: 'The Repentance',
  revelationType: 'Medeni', verseCount: 129, juz: [10, 11],
  description: 'Tövbe, müşriklerle ilişki, münafıklar',
  verses: [
    { number: 18, arabic: 'إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ', turkish: 'Allah\'ın mescitlerini ancak Allah\'a ve ahiret gününe iman eden, namaz kılan ve zekât veren kimseler imar eder.', topics: ['mescid', 'iman', 'namaz', 'zekât'] },
    { number: 34, arabic: 'وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ', turkish: 'Altın ve gümüş yığıp da onları Allah yolunda harcamayanlara can yakıcı bir azabı müjdele.', topics: ['altın', 'cimrilik', 'infak'] },
    { number: 36, arabic: 'إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ مِنْهَا أَرْبَعَةٌ حُرُمٌ', turkish: 'Allah katında ayların sayısı on ikidir. Bunlardan dördü haram aylardır.', topics: ['ay', 'takvim', 'haram ay'] },
    { number: 40, arabic: 'إِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ إِذْ أَخْرَجَهُ الَّذِينَ كَفَرُوا ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ', turkish: 'Siz ona yardım etmezseniz Allah ona yardım etmişti. Hani kâfirler onu çıkardıklarında ikinin ikincisi olarak mağarada idi.', topics: ['hicret', 'mağara', 'peygamber'] },
    { number: 51, arabic: 'قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ', turkish: 'De ki: "Bize ancak Allah\'ın yazdığı isabet eder. O bizim Mevlâmızdır. Müminler yalnız Allah\'a tevekkül etsinler."', topics: ['kader', 'tevekkül', 'allah'] },
    { number: 60, arabic: 'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ', turkish: 'Sadakalar ancak fakirlere, yoksullara, sadaka toplayan memurlara, kalpleri İslam\'a ısındırılacak olanlara verilir.', topics: ['zekât', 'sadaka', 'fakir', 'yoksul'] },
    { number: 71, arabic: 'وَالْمُؤْمِنُونَ وَالْمُؤْمِنَاتُ بَعْضُهُمْ أَوْلِيَاءُ بَعْضٍ يَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنكَرِ', turkish: 'Mümin erkekler ve mümin kadınlar birbirlerinin velileridir. İyiliği emreder, kötülükten alıkoyarlar.', topics: ['mümin', 'emr-i bil maruf', 'nehy-i anil münker'] },
    { number: 103, arabic: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا', turkish: 'Mallarından onları temizleyecek ve arındıracak bir sadaka (zekât) al.', topics: ['zekât', 'temizlik', 'arınma'] },
    { number: 105, arabic: 'وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ', turkish: 'De ki: "Çalışın! Allah, Resûlü ve müminler yaptıklarınızı görecektir."', topics: ['çalışma', 'amel', 'sorumluluk'] },
    { number: 111, arabic: 'إِنَّ اللَّهَ اشْتَرَىٰ مِنَ الْمُؤْمِنِينَ أَنفُسَهُمْ وَأَمْوَالَهُم بِأَنَّ لَهُمُ الْجَنَّةَ', turkish: 'Allah müminlerden canlarını ve mallarını cennet karşılığında satın almıştır.', topics: ['cennet', 'cihad', 'fedakarlık'] },
    { number: 118, arabic: 'وَعَلَى الثَّلَاثَةِ الَّذِينَ خُلِّفُوا', turkish: 'Geri bırakılan üç kişiyi de affetti.', topics: ['tövbe', 'af'] },
    { number: 128, arabic: 'لَقَدْ جَاءَكُمْ رَسُولٌ مِّنْ أَنفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُم بِالْمُؤْمِنِينَ رَءُوفٌ رَّحِيمٌ', turkish: 'Andolsun size kendinizden öyle bir peygamber gelmiştir ki sıkıntıya düşmeniz ona ağır gelir; size çok düşkündür; müminlere karşı çok şefkatli, çok merhametlidir.', topics: ['peygamber', 'merhamet', 'şefkat'] },
    { number: 129, arabic: 'فَإِن تَوَلَّوْا فَقُلْ حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', turkish: 'Eğer yüz çevirirlerse de ki: "Bana Allah yeter. O\'ndan başka ilah yoktur. Ben O\'na tevekkül ettim. O büyük Arş\'ın Rabbidir."', topics: ['tevekkül', 'allah', 'tevhid'] },
  ]
};
registerSurah(surah009);
