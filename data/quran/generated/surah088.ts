// Gâşiye Suresi — 26 Ayet — Mekkî
// Diyanet İşleri Başkanlığı Meali

import { QuranSurah, registerSurah } from '../quranMeta';

export const surah088: QuranSurah = {
  number: 88,
  nameArabic: 'سُورَةُ الغَاشِيَةِ',
  nameTurkish: 'Gâşiye',
  nameEnglish: 'Al-Ghaashiya',
  revelationType: 'Mekki',
  verseCount: 26,
  juz: [],
  description: '',
  verses: [
    { number: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ هَلْ أَتَىٰكَ حَدِيثُ ٱلْغَٰشِيَةِ', turkish: 'Her şeyi kaplayacak kıyametin haberi sana gelmedi mi?' },
    { number: 2, arabic: 'وُجُوهٌۭ يَوْمَئِذٍ خَٰشِعَةٌ', turkish: 'O gün bir takım yüzler zillete bürünmüştür.' },
    { number: 3, arabic: 'عَامِلَةٌۭ نَّاصِبَةٌۭ', turkish: 'Zor işler altında bitkin düşmüştür.' },
    { number: 4, arabic: 'تَصْلَىٰ نَارًا حَامِيَةًۭ', turkish: 'Yakıcı ateşe yaslanırlar.' },
    { number: 5, arabic: 'تُسْقَىٰ مِنْ عَيْنٍ ءَانِيَةٍۢ', turkish: 'Kızgın bir kaynaktan içirilirler.' },
    { number: 6, arabic: 'لَّيْسَ لَهُمْ طَعَامٌ إِلَّا مِن ضَرِيعٍۢ', turkish: 'Semirtmeyen, açlığı gidermeyen kötü kokulu (kuru) bir dikenden başka yiyecekleri yoktur.' },
    { number: 7, arabic: 'لَّا يُسْمِنُ وَلَا يُغْنِى مِن جُوعٍۢ', turkish: 'Semirtmeyen, açlığı gidermeyen kötü kokulu (kuru) bir dikenden başka yiyecekleri yoktur.' },
    { number: 8, arabic: 'وُجُوهٌۭ يَوْمَئِذٍۢ نَّاعِمَةٌۭ', turkish: 'İnanmış olanların yüzleri, o gün, pırıl pırıldır.' },
    { number: 9, arabic: 'لِّسَعْيِهَا رَاضِيَةٌۭ', turkish: 'Yaptıklarından hoşnuddurlar.' },
    { number: 10, arabic: 'فِى جَنَّةٍ عَالِيَةٍۢ', turkish: 'Yüksek bir cennettedirler.' },
    { number: 11, arabic: 'لَّا تَسْمَعُ فِيهَا لَٰغِيَةًۭ', turkish: 'Orada boş söz işitmezler.' },
    { number: 12, arabic: 'فِيهَا عَيْنٌۭ جَارِيَةٌۭ', turkish: 'Orada akan kaynak vardır.' },
    { number: 13, arabic: 'فِيهَا سُرُرٌۭ مَّرْفُوعَةٌۭ', turkish: 'Orada, yükseltilmiş tahtlar vardır.' },
    { number: 14, arabic: 'وَأَكْوَابٌۭ مَّوْضُوعَةٌۭ', turkish: 'Yerleştirilmiş kaseler,' },
    { number: 15, arabic: 'وَنَمَارِقُ مَصْفُوفَةٌۭ', turkish: 'Sıra sıra yastıklar,' },
    { number: 16, arabic: 'وَزَرَابِىُّ مَبْثُوثَةٌ', turkish: 'Serilmiş, yumuşak tüylü halılar vardır.' },
    { number: 17, arabic: 'أَفَلَا يَنظُرُونَ إِلَى ٱلْإِبِلِ كَيْفَ خُلِقَتْ', turkish: 'Bu insanlar, devenin nasıl yaratıldığına, göğün nasıl yükseltildiğine, dağların nasıl dikildiğine, yerin nasıl yayıldığına bir bakmazlar mı?' },
    { number: 18, arabic: 'وَإِلَى ٱلسَّمَآءِ كَيْفَ رُفِعَتْ', turkish: 'Bu insanlar, devenin nasıl yaratıldığına, göğün nasıl yükseltildiğine, dağların nasıl dikildiğine, yerin nasıl yayıldığına bir bakmazlar mı?' },
    { number: 19, arabic: 'وَإِلَى ٱلْجِبَالِ كَيْفَ نُصِبَتْ', turkish: 'Bu insanlar, devenin nasıl yaratıldığına, göğün nasıl yükseltildiğine, dağların nasıl dikildiğine, yerin nasıl yayıldığına bir bakmazlar mı?' },
    { number: 20, arabic: 'وَإِلَى ٱلْأَرْضِ كَيْفَ سُطِحَتْ', turkish: 'Bu insanlar, devenin nasıl yaratıldığına, göğün nasıl yükseltildiğine, dağların nasıl dikildiğine, yerin nasıl yayıldığına bir bakmazlar mı?' },
    { number: 21, arabic: 'فَذَكِّرْ إِنَّمَآ أَنتَ مُذَكِّرٌۭ', turkish: 'Sen öğüt ver! Esasen sen sadece bir öğütçüsün.' },
    { number: 22, arabic: 'لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ', turkish: 'Sen, onlara zor kullanacak değilsin.' },
    { number: 23, arabic: 'إِلَّا مَن تَوَلَّىٰ وَكَفَرَ', turkish: 'Ama kim yüz çevirir, inkar ederse, Allah onu en büyük azaba uğratır.' },
    { number: 24, arabic: 'فَيُعَذِّبُهُ ٱللَّهُ ٱلْعَذَابَ ٱلْأَكْبَرَ', turkish: 'Ama kim yüz çevirir, inkar ederse, Allah onu en büyük azaba uğratır.' },
    { number: 25, arabic: 'إِنَّ إِلَيْنَآ إِيَابَهُمْ', turkish: 'Doğrusu onların dönüşü Bize\'dir.' },
    { number: 26, arabic: 'ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُم', turkish: 'Şüphesiz sonra hesaplarını görmek de Bize düşmektedir.' },
  ]
};

registerSurah(surah088);
