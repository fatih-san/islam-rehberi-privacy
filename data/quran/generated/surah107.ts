// Mâûn Suresi — 7 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah107: QuranSurah = {
  number: 107,
  nameArabic: 'سُورَةُ المَاعُونِ',
  nameTurkish: 'Mâûn',
  nameEnglish: 'Al-Maa\'un',
  revelationType: 'Mekki',
  verseCount: 7,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ', turkish: 'Dini yalan sayanı gördün mü?' },
    { number: 2, arabic: 'فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ', turkish: 'Öksüzü kakıştıran, yoksulu doyurmaya yanaşmayan kimse işte odur.' },
    { number: 3, arabic: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ', turkish: 'Öksüzü kakıştıran, yoksulu doyurmaya yanaşmayan kimse işte odur.' },
    { number: 4, arabic: 'فَوَيْلٌۭ لِّلْمُصَلِّينَ', turkish: 'Vay o namaz kılanların haline ki:' },
    { number: 5, arabic: 'ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ', turkish: 'Onlar kıldıkları namazdan gafildirler.' },
    { number: 6, arabic: 'ٱلَّذِينَ هُمْ يُرَآءُونَ', turkish: 'Onlar gösteriş yaparlar.' },
    { number: 7, arabic: 'وَيَمْنَعُونَ ٱلْمَاعُونَ', turkish: 'Onlar basit şeyleri dahi vermezler.' },
  ]
};

registerSurah(surah107);
