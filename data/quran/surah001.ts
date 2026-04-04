// Fâtiha Suresi — 7 Ayet — Mekkî
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

export const surah001: QuranSurah = {
  number: 1,
  nameArabic: 'الفاتحة',
  nameTurkish: 'Fâtiha',
  nameEnglish: 'The Opening',
  revelationType: 'Mekki',
  verseCount: 7,
  juz: [1],
  description: "Kur'an'ın açılışı, her namazda okunan sure",
  verses: [
    { number: 1, arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', turkish: 'Rahmân ve Rahîm olan Allah\'ın adıyla.', topics: ['besmele', 'rahmet', 'başlangıç'] },
    { number: 2, arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', turkish: 'Hamd, âlemlerin Rabbi Allah\'a mahsustur.', topics: ['hamd', 'rab', 'âlemler', 'şükür'] },
    { number: 3, arabic: 'الرَّحْمَٰنِ الرَّحِيمِ', turkish: 'O, Rahmân\'dır, Rahîm\'dir.', topics: ['rahmet', 'merhamet', 'allah'] },
    { number: 4, arabic: 'مَالِكِ يَوْمِ الدِّينِ', turkish: 'Din gününün sahibidir.', topics: ['kıyamet', 'hesap', 'ahiret', 'din günü'] },
    { number: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', turkish: 'Ancak sana kulluk eder ve ancak senden yardım dileriz.', topics: ['ibadet', 'kulluk', 'yardım', 'tevhid', 'dua'] },
    { number: 6, arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', turkish: 'Bizi dosdoğru yola ilet.', topics: ['hidayet', 'doğru yol', 'sırat', 'dua'] },
    { number: 7, arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', turkish: 'Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil.', topics: ['nimet', 'hidayet', 'sapıklık', 'gazap', 'dua'] },
  ]
};

registerSurah(surah001);
