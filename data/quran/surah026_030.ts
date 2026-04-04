// Sureler 26-30: Şuarâ, Neml, Kasas, Ankebût, Rûm — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 26. ŞUARÂ SURESİ =====
export const surah026: QuranSurah = {
  number: 26, nameArabic: 'الشعراء', nameTurkish: 'Şuarâ', nameEnglish: 'The Poets',
  revelationType: 'Mekki', verseCount: 227, juz: [19],
  description: 'Peygamber kıssaları, şairler',
  verses: [
    { number: 78, arabic: 'الَّذِي خَلَقَنِي فَهُوَ يَهْدِينِ', turkish: '(İbrahim dedi:) "Beni yaratan ve bana yol gösteren O\'dur."', topics: ['ibrahim', 'hidayet', 'yaratılış'] },
    { number: 79, arabic: 'وَالَّذِي هُوَ يُطْعِمُنِي وَيَسْقِينِ', turkish: '"Beni yediren ve içiren O\'dur."', topics: ['rızık', 'ibrahim'] },
    { number: 80, arabic: 'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ', turkish: '"Hastalandığımda bana şifa veren O\'dur."', topics: ['şifa', 'hastalık', 'ibrahim'] },
    { number: 83, arabic: 'رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ', turkish: '"Rabbim! Bana bir hüküm (hikmet) ver ve beni salih kullarına kat."', topics: ['ibrahim', 'dua', 'hikmet'] },
    { number: 88, arabic: 'يَوْمَ لَا يَنفَعُ مَالٌ وَلَا بَنُونَ', turkish: '"O gün ne mal fayda verir ne de oğullar."', topics: ['ahiret', 'mal'] },
    { number: 89, arabic: 'إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ', turkish: '"Ancak Allah\'a temiz bir kalp ile gelen müstesna."', topics: ['kalb-i selim', 'ahiret', 'ihlas'] },
    { number: 215, arabic: 'وَاخْفِضْ جَنَاحَكَ لِمَنِ اتَّبَعَكَ مِنَ الْمُؤْمِنِينَ', turkish: 'Sana uyan müminlere (şefkat) kanadını indir.', topics: ['şefkat', 'tevazu', 'liderlik'] },
  ]
};
registerSurah(surah026);

// ===== 27. NEML SURESİ =====
export const surah027: QuranSurah = {
  number: 27, nameArabic: 'النمل', nameTurkish: 'Neml', nameEnglish: 'The Ant',
  revelationType: 'Mekki', verseCount: 93, juz: [19, 20],
  description: 'Hz. Süleyman, karınca, Belkıs, Sebe melikesi',
  verses: [
    { number: 15, arabic: 'وَلَقَدْ آتَيْنَا دَاوُودَ وَسُلَيْمَانَ عِلْمًا وَقَالَا الْحَمْدُ لِلَّهِ الَّذِي فَضَّلَنَا عَلَىٰ كَثِيرٍ مِّنْ عِبَادِهِ الْمُؤْمِنِينَ', turkish: 'Andolsun Dâvûd\'a ve Süleyman\'a ilim verdik. Onlar "Bizi mümin kullarının birçoğundan üstün kılan Allah\'a hamd olsun" dediler.', topics: ['davud', 'süleyman', 'ilim', 'şükür'] },
    { number: 18, arabic: 'حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ', turkish: 'Nihayet karınca vadisine geldiklerinde bir karınca "Ey karıncalar! Yuvalarınıza girin; Süleyman ve ordusu farkında olmadan sizi ezmesin!" dedi.', topics: ['süleyman', 'karınca', 'hayvan'] },
    { number: 19, arabic: 'فَتَبَسَّمَ ضَاحِكًا مِّن قَوْلِهَا وَقَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ', turkish: 'Süleyman onun sözüne gülümsedi ve "Rabbim! Bana ve anne babama verdiğin nimete şükretmemi, razı olacağın salih amel işlememi ilham et ve rahmetinle beni salih kulların arasına kat" dedi.', topics: ['süleyman', 'şükür', 'dua', 'salih amel'] },
    { number: 40, arabic: 'قَالَ الَّذِي عِندَهُ عِلْمٌ مِّنَ الْكِتَابِ أَنَا آتِيكَ بِهِ قَبْلَ أَن يَرْتَدَّ إِلَيْكَ طَرْفُكَ', turkish: 'Kitaptan ilmi olan biri "Gözünü kırpmadan ben onu sana getiririm" dedi.', topics: ['süleyman', 'ilim', 'mucize'] },
    { number: 62, arabic: 'أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ وَيَجْعَلُكُمْ خُلَفَاءَ الْأَرْضِ أَإِلَٰهٌ مَّعَ اللَّهِ', turkish: 'Yoksa darda kalan dua ettiğinde ona cevap veren, kötülüğü gideren ve sizi yeryüzünün halifeleri yapan mı? Allah ile beraber bir ilah mı var?', topics: ['dua', 'sıkıntı', 'halifelik', 'tevhid'] },
    { number: 88, arabic: 'وَتَرَى الْجِبَالَ تَحْسَبُهَا جَامِدَةً وَهِيَ تَمُرُّ مَرَّ السَّحَابِ صُنْعَ اللَّهِ الَّذِي أَتْقَنَ كُلَّ شَيْءٍ', turkish: 'Dağları görür onları hareketsiz sanırsın. Oysa onlar bulut gibi geçip gider. Her şeyi sağlam yapan Allah\'ın sanatıdır bu.', topics: ['dağ', 'bilim', 'allah', 'sanat'] },
  ]
};
registerSurah(surah027);

// ===== 28. KASAS SURESİ =====
export const surah028: QuranSurah = {
  number: 28, nameArabic: 'القصص', nameTurkish: 'Kasas', nameEnglish: 'The Stories',
  revelationType: 'Mekki', verseCount: 88, juz: [20],
  description: 'Hz. Musa kıssası, Karun, güç ve zenginlik',
  verses: [
    { number: 5, arabic: 'وَنُرِيدُ أَن نَّمُنَّ عَلَى الَّذِينَ اسْتُضْعِفُوا فِي الْأَرْضِ وَنَجْعَلَهُمْ أَئِمَّةً وَنَجْعَلَهُمُ الْوَارِثِينَ', turkish: 'Biz istiyorduk ki yeryüzünde ezilenlere lütufta bulunalım, onları önderler yapalım ve onları vârisler kılalım.', topics: ['mazlum', 'adalet', 'zafer'] },
    { number: 24, arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', turkish: '(Mûsâ) "Rabbim! Bana indireceğin her hayra muhtacım" dedi.', topics: ['musa', 'dua', 'ihtiyaç'] },
    { number: 56, arabic: 'إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ', turkish: 'Sen sevdiğin kimseyi hidayete erdiremezsin; fakat Allah dilediğini hidayete erdirir.', topics: ['hidayet', 'allah', 'peygamber'] },
    { number: 76, arabic: 'إِنَّ قَارُونَ كَانَ مِن قَوْمِ مُوسَىٰ فَبَغَىٰ عَلَيْهِمْ', turkish: 'Karun, Mûsâ\'nın kavminden idi de onlara karşı azgınlık etmişti.', topics: ['karun', 'zenginlik', 'azgınlık'] },
    { number: 77, arabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ وَلَا تَبْغِ الْفَسَادَ فِي الْأَرْضِ', turkish: 'Allah\'ın sana verdiğiyle ahiret yurdunu ara, dünyadan da nasibini unutma. Allah\'ın sana iyilik ettiği gibi sen de iyilik et. Yeryüzünde bozgunculuk isteme.', topics: ['ahiret', 'dünya', 'denge', 'ihsan', 'fesat'] },
    { number: 88, arabic: 'وَلَا تَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ لَا إِلَٰهَ إِلَّا هُوَ كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُ لَهُ الْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ', turkish: 'Allah ile beraber başka ilah çağırma. O\'ndan başka ilah yoktur. O\'nun zâtından başka her şey yok olacaktır. Hüküm O\'nundur ve O\'na döndürüleceksiniz.', topics: ['tevhid', 'fanilik', 'allah'] },
  ]
};
registerSurah(surah028);

// ===== 29. ANKEBÛT SURESİ =====
export const surah029: QuranSurah = {
  number: 29, nameArabic: 'العنكبوت', nameTurkish: 'Ankebût', nameEnglish: 'The Spider',
  revelationType: 'Mekki', verseCount: 69, juz: [20, 21],
  description: 'İmtihan, örümcek evi, sabır',
  verses: [
    { number: 2, arabic: 'أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ', turkish: 'İnsanlar "İnandık" demekle bırakılacaklarını, imtihan edilmeyeceklerini mi sandılar?', topics: ['imtihan', 'iman', 'sabır'] },
    { number: 6, arabic: 'وَمَن جَاهَدَ فَإِنَّمَا يُجَاهِدُ لِنَفْسِهِ إِنَّ اللَّهَ لَغَنِيٌّ عَنِ الْعَالَمِينَ', turkish: 'Kim cihad ederse kendi nefsi için cihad eder. Allah âlemlerden müstağnidir.', topics: ['cihad', 'nefis'] },
    { number: 41, arabic: 'مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ لَوْ كَانُوا يَعْلَمُونَ', turkish: 'Allah\'tan başka dost edinenlerin misali kendine ev edinen örümcek gibidir. Evlerin en çürüğü örümcek evidir; keşke bilselerdi!', topics: ['örümcek', 'tevhid', 'sahte dost'] },
    { number: 45, arabic: 'اتْلُ مَا أُوحِيَ إِلَيْكَ مِنَ الْكِتَابِ وَأَقِمِ الصَّلَاةَ إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَلَذِكْرُ اللَّهِ أَكْبَرُ', turkish: 'Sana vahyedilen Kitab\'ı oku ve namazı kıl. Muhakkak namaz hayâsızlıktan ve kötülükten alıkoyar. Allah\'ı anmak elbette en büyük ibadettir.', topics: ['namaz', 'kuran', 'zikir', 'kötülük'] },
    { number: 46, arabic: 'وَلَا تُجَادِلُوا أَهْلَ الْكِتَابِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ', turkish: 'Ehl-i Kitap\'la ancak en güzel yoldan mücadele edin; zulmedenler hariç.', topics: ['ehl-i kitap', 'diyalog', 'güzel söz'] },
    { number: 69, arabic: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ', turkish: 'Bizim uğrumuzda cihad edenlere elbette yollarımızı gösteririz. Muhakkak Allah iyilik edenlerle beraberdir.', topics: ['cihad', 'hidayet', 'ihsan'] },
  ]
};
registerSurah(surah029);

// ===== 30. RÛM SURESİ =====
export const surah030: QuranSurah = {
  number: 30, nameArabic: 'الروم', nameTurkish: 'Rûm', nameEnglish: 'The Romans',
  revelationType: 'Mekki', verseCount: 60, juz: [21],
  description: 'Rumların yenilgisi ve zaferi, fıtrat',
  verses: [
    { number: 2, arabic: 'غُلِبَتِ الرُّومُ', turkish: 'Rumlar yenildi.', topics: ['rum', 'tarih', 'mucize'] },
    { number: 3, arabic: 'فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ', turkish: 'Dünyanın en alçak yerinde. Onlar bu yenilgilerinden sonra galip geleceklerdir.', topics: ['rum', 'mucize', 'gelecek'] },
    { number: 21, arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً', turkish: 'O\'nun ayetlerinden biri de kendileriyle huzur bulasınız diye sizin için eşler yaratması, aranıza sevgi ve merhamet koymasıdır.', topics: ['evlilik', 'eş', 'sevgi', 'merhamet', 'aile'] },
    { number: 22, arabic: 'وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ', turkish: 'O\'nun ayetlerinden biri de gökleri ve yeri yaratması, dillerinizin ve renklerinizin farklı olmasıdır.', topics: ['yaratılış', 'çeşitlilik', 'dil', 'ırk'] },
    { number: 30, arabic: 'فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا لَا تَبْدِيلَ لِخَلْقِ اللَّهِ ذَٰلِكَ الدِّينُ الْقَيِّمُ', turkish: 'Yüzünü hanîf olarak dine çevir; Allah\'ın insanları üzerine yarattığı fıtrata... Allah\'ın yaratmasında değişme yoktur. İşte dosdoğru din budur.', topics: ['fıtrat', 'din', 'hanif'] },
    { number: 41, arabic: 'ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ لِيُذِيقَهُم بَعْضَ الَّذِي عَمِلُوا لَعَلَّهُمْ يَرْجِعُونَ', turkish: 'İnsanların elleriyle yaptıkları yüzünden karada ve denizde fesat ortaya çıktı. Allah yaptıklarının bir kısmını onlara tattırmak için bunu yaptı ki belki dönerler.', topics: ['fesat', 'çevre', 'günah'] },
  ]
};
registerSurah(surah030);
