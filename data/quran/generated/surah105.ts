// Fîl Suresi — 5 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah105: QuranSurah = {
  number: 105,
  nameArabic: 'سُورَةُ الفِيلِ',
  nameTurkish: 'Fîl',
  nameEnglish: 'Al-Fil',
  revelationType: 'Mekki',
  verseCount: 5,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ ٱلْفِيلِ', turkish: 'Fil sahiplerine Rabbinin ne ettiğini görmedin mi?' },
    { number: 2, arabic: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍۢ', turkish: 'Onların düzenlerini boşa çıkarmadı mı?' },
    { number: 3, arabic: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ', turkish: 'Onların üzerine, sert taşlar atan sürülerle kuşlar gönderdi.' },
    { number: 4, arabic: 'تَرْمِيهِم بِحِجَارَةٍۢ مِّن سِجِّيلٍۢ', turkish: 'Onların üzerine, sert taşlar atan sürülerle kuşlar gönderdi.' },
    { number: 5, arabic: 'فَجَعَلَهُمْ كَعَصْفٍۢ مَّأْكُولٍۭ', turkish: 'Sonunda onları, yenilmiş ekin gibi yaptı.' },
  ]
};

registerSurah(surah105);
