// Tebbet (Mesed) Suresi — 5 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah111: QuranSurah = {
  number: 111,
  nameArabic: 'سُورَةُ المَسَدِ',
  nameTurkish: 'Tebbet (Mesed)',
  nameEnglish: 'Al-Masad',
  revelationType: 'Mekki',
  verseCount: 5,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ', turkish: 'Ebu Leheb\'in elleri kurusun; kurudu da!' },
    { number: 2, arabic: 'مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ', turkish: 'Malı ve kazandığı kendisine fayda vermedi.' },
    { number: 3, arabic: 'سَيَصْلَىٰ نَارًۭا ذَاتَ لَهَبٍۢ', turkish: 'Alevli ateşe yaslanacaktır.' },
    { number: 4, arabic: 'وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ', turkish: 'Karısı da, boynunda bir ip olduğu halde ona odun taşıyacaktır.' },
    { number: 5, arabic: 'فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ', turkish: 'Karısı da, boynunda bir ip olduğu halde ona odun taşıyacaktır.' },
  ]
};

registerSurah(surah111);
