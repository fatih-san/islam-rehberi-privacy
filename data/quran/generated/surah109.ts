// Kâfirûn Suresi — 6 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah109: QuranSurah = {
  number: 109,
  nameArabic: 'سُورَةُ الكَافِرُونَ',
  nameTurkish: 'Kâfirûn',
  nameEnglish: 'Al-Kaafiroon',
  revelationType: 'Mekki',
  verseCount: 6,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ', turkish: 'De ki: "Ey inkarcılar!"' },
    { number: 2, arabic: 'لَآ أَعْبُدُ مَا تَعْبُدُونَ', turkish: '"Ben sizin taptıklarınıza tapmam."' },
    { number: 3, arabic: 'وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ', turkish: '"Benim taptığıma da sizler tapmazsınız."' },
    { number: 4, arabic: 'وَلَآ أَنَا۠ عَابِدٌۭ مَّا عَبَدتُّمْ', turkish: '"Ben de sizin taptığınıza tapacak değilim."' },
    { number: 5, arabic: 'وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ', turkish: '"Benim taptığıma da sizler tapmıyorsunuz."' },
    { number: 6, arabic: 'لَكُمْ دِينُكُمْ وَلِىَ دِينِ', turkish: '"Sizin dininiz size, benim dinim banadır."' },
  ]
};

registerSurah(surah109);
