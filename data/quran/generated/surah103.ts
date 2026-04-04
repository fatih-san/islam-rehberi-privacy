// Asr Suresi — 3 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah103: QuranSurah = {
  number: 103,
  nameArabic: 'سُورَةُ العَصۡرِ',
  nameTurkish: 'Asr',
  nameEnglish: 'Al-Asr',
  revelationType: 'Mekki',
  verseCount: 3,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ وَٱلْعَصْرِ', turkish: 'İkindi vaktine (Asra; çağa) and olsun ki,' },
    { number: 2, arabic: 'إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ', turkish: 'İnsan hiç şüphesiz hüsran içindedir.' },
    { number: 3, arabic: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ', turkish: 'Ancak inanıp yararlı iş işleyenler, birbirlerine gerçeği tavsiye edenler ve sabırlı olmayı tavsiye edenler bunun dışındadır.' },
  ]
};

registerSurah(surah103);
