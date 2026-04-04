// Kevser Suresi — 3 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah108: QuranSurah = {
  number: 108,
  nameArabic: 'سُورَةُ الكَوۡثَرِ',
  nameTurkish: 'Kevser',
  nameEnglish: 'Al-Kawthar',
  revelationType: 'Mekki',
  verseCount: 3,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ', turkish: 'Doğrusu sana pek çok nimet vermişizdir.' },
    { number: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَٱنْحَرْ', turkish: 'Öyleyse Rabbin için namaz kıl, kurban kes.' },
    { number: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ', turkish: 'Doğrusu adı sanı ortadan kalkacak olan, sana kin tutan kimsedir.' },
  ]
};

registerSurah(surah108);
