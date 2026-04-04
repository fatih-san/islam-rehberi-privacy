// Kâria Suresi — 11 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah101: QuranSurah = {
  number: 101,
  nameArabic: 'سُورَةُ القَارِعَةِ',
  nameTurkish: 'Kâria',
  nameEnglish: 'Al-Qaari\'a',
  revelationType: 'Mekki',
  verseCount: 11,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ٱلْقَارِعَةُ', turkish: 'Gürültü koparacak olan' },
    { number: 2, arabic: 'مَا ٱلْقَارِعَةُ', turkish: 'Nedir o gürültü koparacak olan?' },
    { number: 3, arabic: 'وَمَآ أَدْرَىٰكَ مَا ٱلْقَارِعَةُ', turkish: 'O gürültü koparacak olanın ne olduğunu sen bilir misin?' },
    { number: 4, arabic: 'يَوْمَ يَكُونُ ٱلنَّاسُ كَٱلْفَرَاشِ ٱلْمَبْثُوثِ', turkish: 'O gün insanlar, ateş etrafında çırpınıp dökülen pervaneye dönecekler.' },
    { number: 5, arabic: 'وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ', turkish: 'Dağlar, atılmış renkli yüne benzeyecekler.' },
    { number: 6, arabic: 'فَأَمَّا مَن ثَقُلَتْ مَوَٰزِينُهُۥ', turkish: 'Ama tartıları ağır gelen kimse hoş bir hayat içinde olacaktır.' },
    { number: 7, arabic: 'فَهُوَ فِى عِيشَةٍۢ رَّاضِيَةٍۢ', turkish: 'Ama tartıları ağır gelen kimse hoş bir hayat içinde olacaktır.' },
    { number: 8, arabic: 'وَأَمَّا مَنْ خَفَّتْ مَوَٰزِينُهُۥ', turkish: 'Tartıları hafif gelenler ise,' },
    { number: 9, arabic: 'فَأُمُّهُۥ هَاوِيَةٌۭ', turkish: 'Onların yeri bir çukurdur.' },
    { number: 10, arabic: 'وَمَآ أَدْرَىٰكَ مَا هِيَهْ', turkish: 'O çukurun ne olduğunu sen bilir misin?' },
    { number: 11, arabic: 'نَارٌ حَامِيَةٌۢ', turkish: 'O, kızgın bir ateştir.' },
  ]
};

registerSurah(surah101);
