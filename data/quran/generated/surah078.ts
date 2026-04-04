// Nebe' Suresi — 40 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah078: QuranSurah = {
  number: 78,
  nameArabic: 'سُورَةُ النَّبَإِ',
  nameTurkish: 'Nebe\'',
  nameEnglish: 'An-Naba',
  revelationType: 'Mekki',
  verseCount: 40,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ عَمَّ يَتَسَآءَلُونَ', turkish: 'Neyi soruşturuyorlar?' },
    { number: 2, arabic: 'عَنِ ٱلنَّبَإِ ٱلْعَظِيمِ', turkish: 'Üzerinde anlaşmazlığa düştükleri, büyük bir olay olan tekrar dirilme haberini mi?' },
    { number: 3, arabic: 'ٱلَّذِى هُمْ فِيهِ مُخْتَلِفُونَ', turkish: 'Üzerinde anlaşmazlığa düştükleri, büyük bir olay olan tekrar dirilme haberini mi?' },
    { number: 4, arabic: 'كَلَّا سَيَعْلَمُونَ', turkish: 'Hayır; şüphesiz görüp bileceklerdir.' },
    { number: 5, arabic: 'ثُمَّ كَلَّا سَيَعْلَمُونَ', turkish: 'Yine hayır; elbette görüp bileceklerdir.' },
    { number: 6, arabic: 'أَلَمْ نَجْعَلِ ٱلْأَرْضَ مِهَٰدًۭا', turkish: 'Biz yeryüzünü bir beşik, dağları da onun için birer direk kılmadık mı?' },
    { number: 7, arabic: 'وَٱلْجِبَالَ أَوْتَادًۭا', turkish: 'Biz yeryüzünü bir beşik, dağları da onun için birer direk kılmadık mı?' },
    { number: 8, arabic: 'وَخَلَقْنَٰكُمْ أَزْوَٰجًۭا', turkish: 'Sizi çift çift yarattık;' },
    { number: 9, arabic: 'وَجَعَلْنَا نَوْمَكُمْ سُبَاتًۭا', turkish: 'Uykunuzu dinlenme vakti kıldık;' },
    { number: 10, arabic: 'وَجَعَلْنَا ٱلَّيْلَ لِبَاسًۭا', turkish: 'Geceyi bir örtü yaptık;' },
    { number: 11, arabic: 'وَجَعَلْنَا ٱلنَّهَارَ مَعَاشًۭا', turkish: 'Gündüzü geçimi sağlama vakti kıldık;' },
    { number: 12, arabic: 'وَبَنَيْنَا فَوْقَكُمْ سَبْعًۭا شِدَادًۭا', turkish: 'Üstünüze yedi kat sağlam gök bina ettik;' },
    { number: 13, arabic: 'وَجَعَلْنَا سِرَاجًۭا وَهَّاجًۭا', turkish: 'Parlak ışık veren güneşi varettik;' },
    { number: 14, arabic: 'وَأَنزَلْنَا مِنَ ٱلْمُعْصِرَٰتِ مَآءًۭ ثَجَّاجًۭا', turkish: 'Taneler, bitkiler, ağaçları sarmaş dolaş bahçeler yetiştirmek için, yoğunlaşmış bulutlardan bol yağmur yağdırdık.' },
    { number: 15, arabic: 'لِّنُخْرِجَ بِهِۦ حَبًّۭا وَنَبَاتًۭا', turkish: 'Taneler, bitkiler, ağaçları sarmaş dolaş bahçeler yetiştirmek için, yoğunlaşmış bulutlardan bol yağmur yağdırdık.' },
    { number: 16, arabic: 'وَجَنَّٰتٍ أَلْفَافًا', turkish: 'Taneler, bitkiler, ağaçları sarmaş dolaş bahçeler yetiştirmek için, yoğunlaşmış bulutlardan bol yağmur yağdırdık.' },
    { number: 17, arabic: 'إِنَّ يَوْمَ ٱلْفَصْلِ كَانَ مِيقَٰتًۭا', turkish: 'Doğrusu, hüküm gününün vakti elbette tesbit edilmiştir.' },
    { number: 18, arabic: 'يَوْمَ يُنفَخُ فِى ٱلصُّورِ فَتَأْتُونَ أَفْوَاجًۭا', turkish: 'Sura üfürüldüğü gün hepiniz bölük bölük gelirsiniz.' },
    { number: 19, arabic: 'وَفُتِحَتِ ٱلسَّمَآءُ فَكَانَتْ أَبْوَٰبًۭا', turkish: 'Gökler kapı kapı açılacaktır.' },
    { number: 20, arabic: 'وَسُيِّرَتِ ٱلْجِبَالُ فَكَانَتْ سَرَابًا', turkish: 'Dağlar yürütülüp serap olacaktır.' },
    { number: 21, arabic: 'إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًۭا', turkish: 'Cehennem, yalnız azgınları bekleyen yerdir. Dönecekleri yer orasıdır.' },
    { number: 22, arabic: 'لِّلطَّٰغِينَ مَـَٔابًۭا', turkish: 'Cehennem, yalnız azgınları bekleyen yerdir. Dönecekleri yer orasıdır.' },
    { number: 23, arabic: 'لَّٰبِثِينَ فِيهَآ أَحْقَابًۭا', turkish: 'Orada çağlar boyunca (nice devirler) kalacaklardır.' },
    { number: 24, arabic: 'لَّا يَذُوقُونَ فِيهَا بَرْدًۭا وَلَا شَرَابًا', turkish: 'Orada ne serinlik ne de içilecek bir şey tatmazlar; sadece kaynar su ve irin....' },
    { number: 25, arabic: 'إِلَّا حَمِيمًۭا وَغَسَّاقًۭا', turkish: 'Orada ne serinlik ne de içilecek bir şey tatmazlar; sadece kaynar su ve irin....' },
    { number: 26, arabic: 'جَزَآءًۭ وِفَاقًا', turkish: 'Orada ne serinlik ne de içilecek bir şey tatmazlar; sadece kaynar su ve irin....' },
    { number: 27, arabic: 'إِنَّهُمْ كَانُوا۟ لَا يَرْجُونَ حِسَابًۭا', turkish: 'Çünkü onlar, hesaba çekileceklerini sanmazlardı.' },
    { number: 28, arabic: 'وَكَذَّبُوا۟ بِـَٔايَٰتِنَا كِذَّابًۭا', turkish: 'Ayetlerimizi hep yalan sayıp dururlardı.' },
    { number: 29, arabic: 'وَكُلَّ شَىْءٍ أَحْصَيْنَٰهُ كِتَٰبًۭا', turkish: 'Biz de herşeyi yazıp saymışızdır.' },
    { number: 30, arabic: 'فَذُوقُوا۟ فَلَن نَّزِيدَكُمْ إِلَّا عَذَابًا', turkish: 'Şöyle deriz: "Artık tadınız, bundan böyle size azabdan başka bir şey artırmayız."' },
    { number: 31, arabic: 'إِنَّ لِلْمُتَّقِينَ مَفَازًا', turkish: 'Doğrusu, Allah\'a karşı gelmekten sakınanlara kurtuluş, bahçeler, bağlar, yaşıtlar ve dolu kadehler vardır.' },
    { number: 32, arabic: 'حَدَآئِقَ وَأَعْنَٰبًۭا', turkish: 'Doğrusu, Allah\'a karşı gelmekten sakınanlara kurtuluş, bahçeler, bağlar, yaşıtlar ve dolu kadehler vardır.' },
    { number: 33, arabic: 'وَكَوَاعِبَ أَتْرَابًۭا', turkish: 'Doğrusu, Allah\'a karşı gelmekten sakınanlara kurtuluş, bahçeler, bağlar, yaşıtlar ve dolu kadehler vardır.' },
    { number: 34, arabic: 'وَكَأْسًۭا دِهَاقًۭا', turkish: 'Doğrusu, Allah\'a karşı gelmekten sakınanlara kurtuluş, bahçeler, bağlar, yaşıtlar ve dolu kadehler vardır.' },
    { number: 35, arabic: 'لَّا يَسْمَعُونَ فِيهَا لَغْوًۭا وَلَا كِذَّٰبًۭا', turkish: 'Orada boş ve yalan söz işitmezler.' },
    { number: 36, arabic: 'جَزَآءًۭ مِّن رَّبِّكَ عَطَآءً حِسَابًۭا', turkish: 'Bunlar Rabbinin katından, hesabları karşılığı verilenlerdir.' },
    { number: 37, arabic: 'رَّبِّ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا بَيْنَهُمَا ٱلرَّحْمَٰنِ ۖ لَا يَمْلِكُونَ مِنْهُ خِطَابًۭا', turkish: 'O, göklerin, yerin ve ikisi arasında olanların Rabbidir. O, önünde kimsenin konuşmayacağı Rahman olan Allah\'tır.' },
    { number: 38, arabic: 'يَوْمَ يَقُومُ ٱلرُّوحُ وَٱلْمَلَٰٓئِكَةُ صَفًّۭا ۖ لَّا يَتَكَلَّمُونَ إِلَّا مَنْ أَذِنَ لَهُ ٱلرَّحْمَٰنُ وَقَالَ صَوَابًۭا', turkish: 'Cebrail ve meleklerin dizi dizi durdukları gün, Rahman olan Allah\'ın izni olmadan kimse konuşamayacaktır. Konuştuğu zaman da doğruyu söyleyecektir.' },
    { number: 39, arabic: 'ذَٰلِكَ ٱلْيَوْمُ ٱلْحَقُّ ۖ فَمَن شَآءَ ٱتَّخَذَ إِلَىٰ رَبِّهِۦ مَـَٔابًا', turkish: 'İşte gerçek gün budur. Dileyen kimse, Rabbine götürecek bir yol benimser.' },
    { number: 40, arabic: 'إِنَّآ أَنذَرْنَٰكُمْ عَذَابًۭا قَرِيبًۭا يَوْمَ يَنظُرُ ٱلْمَرْءُ مَا قَدَّمَتْ يَدَاهُ وَيَقُولُ ٱلْكَافِرُ يَٰلَيْتَنِى كُنتُ تُرَٰبًۢا', turkish: 'Sizi, yakın gelecekteki bir azabla uyardık; o gün kişi elleriyle sunduğuna bakar ve inkarcı da: "Keşke toprak olaydım" der.' },
  ]
};

registerSurah(surah078);
