// Fâtiha Suresi — 7 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah001: QuranSurah = {
  number: 1,
  nameArabic: 'سُورَةُ ٱلْفَاتِحَةِ',
  nameTurkish: 'Fâtiha',
  nameEnglish: 'Al-Faatiha',
  revelationType: 'Mekki',
  verseCount: 7,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: '﻿بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', turkish: 'Rahman ve Rahim olan Allah\'ın adıyla:' },
    { number: 2, arabic: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ', turkish: 'Hamd, Alemlerin Rabbi Allah\'a mahsustur.' },
    { number: 3, arabic: 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', turkish: 'O Rahman ve Rahim\'dir,' },
    { number: 4, arabic: 'مَٰلِكِ يَوْمِ ٱلدِّينِ', turkish: 'Din Gününün sahibidir.' },
    { number: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', turkish: 'Ancak Sana kulluk eder ve yalnız Senden yardım dileriz.' },
    { number: 6, arabic: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', turkish: 'Bizi doğru yola eriştir.' },
    { number: 7, arabic: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ', turkish: 'Nimete erdirdiğin kimselerin yoluna; gazaba uğrayanların, ya da sapıtanların yoluna değil.' },
  ]
};

registerSurah(surah001);
