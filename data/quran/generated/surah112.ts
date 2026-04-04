// İhlâs Suresi — 4 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah112: QuranSurah = {
  number: 112,
  nameArabic: 'سُورَةُ الإِخۡلَاصِ',
  nameTurkish: 'İhlâs',
  nameEnglish: 'Al-Ikhlaas',
  revelationType: 'Mekki',
  verseCount: 4,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ', turkish: 'De ki: O Allah bir tektir.' },
    { number: 2, arabic: 'ٱللَّهُ ٱلصَّمَدُ', turkish: 'Allah her şeyden müstağni ve her şey O\'na muhtaçtır.' },
    { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', turkish: 'O doğurmamış ve doğmamıştır.' },
    { number: 4, arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ', turkish: 'Hiçbir şey O\'na denk değildir.' },
  ]
};

registerSurah(surah112);
