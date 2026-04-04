// Kadr Suresi — 5 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah097: QuranSurah = {
  number: 97,
  nameArabic: 'سُورَةُ القَدۡرِ',
  nameTurkish: 'Kadr',
  nameEnglish: 'Al-Qadr',
  revelationType: 'Mekki',
  verseCount: 5,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ', turkish: 'Doğrusu, Biz, Kuran\'ı kadir gecesinde indirmişizdir.' },
    { number: 2, arabic: 'وَمَآ أَدْرَىٰكَ مَا لَيْلَةُ ٱلْقَدْرِ', turkish: 'Kadir gecesinin ne olduğunu sen bilir misin?' },
    { number: 3, arabic: 'لَيْلَةُ ٱلْقَدْرِ خَيْرٌۭ مِّنْ أَلْفِ شَهْرٍۢ', turkish: 'Kadir gecesi bin aydan hayırlıdır.' },
    { number: 4, arabic: 'تَنَزَّلُ ٱلْمَلَٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍۢ', turkish: 'Melekler ve Cebrail o gecede Rablerinin izniyle her türlü iş için inerler.' },
    { number: 5, arabic: 'سَلَٰمٌ هِىَ حَتَّىٰ مَطْلَعِ ٱلْفَجْرِ', turkish: 'O gece, tan yerinin ağarmasına kadar bir esenliktir.' },
  ]
};

registerSurah(surah097);
