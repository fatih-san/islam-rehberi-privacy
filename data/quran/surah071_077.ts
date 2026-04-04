// Sureler 71-77: Nûh, Cin, Müzzemmil, Müddessir, Kıyâme, İnsan, Mürselât
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 71. NÛH SURESİ =====
export const surah071: QuranSurah = {
  number: 71, nameArabic: 'نوح', nameTurkish: 'Nûh', nameEnglish: 'Noah',
  revelationType: 'Mekki', verseCount: 28, juz: [29],
  description: 'Hz. Nuh\'un tebliği, istiğfar, tufan',
  verses: [
    { number: 10, arabic: 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا', turkish: '"Rabbinizden bağışlanma dileyin; çünkü O çok bağışlayıcıdır" dedim.', topics: ['istiğfar', 'mağfiret', 'nuh'] },
    { number: 11, arabic: 'يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا', turkish: '"Gökyüzünü üzerinize bol bol yağmur indirsin."', topics: ['yağmur', 'bereket', 'istiğfar'] },
    { number: 12, arabic: 'وَيُمْدِدْكُم بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا', turkish: '"Size mallar ve oğullar versin, sizin için bahçeler ve nehirler yaratsın."', topics: ['rızık', 'bereket', 'istiğfar'] },
    { number: 26, arabic: 'وَقَالَ نُوحٌ رَّبِّ لَا تَذَرْ عَلَى الْأَرْضِ مِنَ الْكَافِرِينَ دَيَّارًا', turkish: 'Nûh "Rabbim! Yeryüzünde inkârcılardan hiç kimse bırakma" dedi.', topics: ['nuh', 'dua', 'tufan'] },
    { number: 28, arabic: 'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ', turkish: '"Rabbim! Beni, anne babamı, evime mümin olarak gireni ve mümin erkekleri ve mümin kadınları bağışla."', topics: ['nuh', 'dua', 'mağfiret', 'ana baba'] },
  ]
};
registerSurah(surah071);

// ===== 72. CİN SURESİ =====
export const surah072: QuranSurah = {
  number: 72, nameArabic: 'الجن', nameTurkish: 'Cin', nameEnglish: 'The Jinn',
  revelationType: 'Mekki', verseCount: 28, juz: [29],
  description: 'Cinlerin Kuran dinlemesi, tevhid',
  verses: [
    { number: 1, arabic: 'قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا', turkish: 'De ki: "Bana vahyolundu ki cinlerden bir topluluk Kur\'an\'ı dinlemiş ve şöyle demiş: Biz harikulade bir Kur\'an dinledik."', topics: ['cin', 'kuran'] },
    { number: 18, arabic: 'وَأَنَّ الْمَسَاجِدَ لِلَّهِ فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا', turkish: 'Mescitler Allah\'ındır. Allah ile birlikte kimseye yalvarmayın.', topics: ['mescit', 'tevhid'] },
  ]
};
registerSurah(surah072);

// ===== 73. MÜZZEMMİL SURESİ =====
export const surah073: QuranSurah = {
  number: 73, nameArabic: 'المزمل', nameTurkish: 'Müzzemmil', nameEnglish: 'The Enshrouded One',
  revelationType: 'Mekki', verseCount: 20, juz: [29],
  description: 'Gece namazı, sabır, zikir',
  verses: [
    { number: 1, arabic: 'يَا أَيُّهَا الْمُزَّمِّلُ', turkish: 'Ey örtünüp bürünen!', topics: ['peygamber'] },
    { number: 2, arabic: 'قُمِ اللَّيْلَ إِلَّا قَلِيلًا', turkish: 'Gecenin az bir bölümü hariç gece kalk.', topics: ['gece namazı', 'teheccüd'] },
    { number: 4, arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا', turkish: 'Kur\'an\'ı ağır ağır, tane tane oku.', topics: ['kuran', 'tertil', 'okuma'] },
    { number: 8, arabic: 'وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًا', turkish: 'Rabbinin adını zikret ve bütün varlığınla O\'na yönel.', topics: ['zikir', 'ibadet'] },
    { number: 9, arabic: 'رَّبُّ الْمَشْرِقِ وَالْمَغْرِبِ لَا إِلَٰهَ إِلَّا هُوَ فَاتَّخِذْهُ وَكِيلًا', turkish: 'Doğunun ve batının Rabbidir. O\'ndan başka ilah yoktur. O\'nu vekil tut.', topics: ['allah', 'tevhid', 'tevekkül'] },
    { number: 10, arabic: 'وَاصْبِرْ عَلَىٰ مَا يَقُولُونَ وَاهْجُرْهُمْ هَجْرًا جَمِيلًا', turkish: 'Söylediklerine sabret ve onlardan güzelce uzaklaş.', topics: ['sabır', 'güzel ayrılık'] },
    { number: 20, arabic: 'فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ', turkish: 'Kur\'an\'dan kolayınıza geleni okuyun.', topics: ['kuran', 'kolaylık', 'okuma'] },
  ]
};
registerSurah(surah073);

// ===== 74. MÜDDESSİR SURESİ =====
export const surah074: QuranSurah = {
  number: 74, nameArabic: 'المدثر', nameTurkish: 'Müddessir', nameEnglish: 'The Cloaked One',
  revelationType: 'Mekki', verseCount: 56, juz: [29],
  description: 'Uyarıcılık, sabır, hesap',
  verses: [
    { number: 1, arabic: 'يَا أَيُّهَا الْمُدَّثِّرُ', turkish: 'Ey örtüsüne bürünen!', topics: ['peygamber'] },
    { number: 2, arabic: 'قُمْ فَأَنذِرْ', turkish: 'Kalk ve uyar!', topics: ['tebliğ', 'uyarı'] },
    { number: 3, arabic: 'وَرَبَّكَ فَكَبِّرْ', turkish: 'Rabbini tekbir et (yücelt)!', topics: ['tekbir', 'allah'] },
    { number: 4, arabic: 'وَثِيَابَكَ فَطَهِّرْ', turkish: 'Elbiseni temizle!', topics: ['temizlik', 'taharet'] },
    { number: 5, arabic: 'وَالرُّجْزَ فَاهْجُرْ', turkish: 'Kötülüğü terk et!', topics: ['kötülük', 'terk'] },
    { number: 7, arabic: 'وَلِرَبِّكَ فَاصْبِرْ', turkish: 'Rabbin için sabret!', topics: ['sabır', 'allah'] },
  ]
};
registerSurah(surah074);

// ===== 75. KIYÂME SURESİ =====
export const surah075: QuranSurah = {
  number: 75, nameArabic: 'القيامة', nameTurkish: 'Kıyâme', nameEnglish: 'The Resurrection',
  revelationType: 'Mekki', verseCount: 40, juz: [29],
  description: 'Kıyamet, nefis, diriliş',
  verses: [
    { number: 1, arabic: 'لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ', turkish: 'Kıyamet gününe yemin ederim.', topics: ['kıyamet'] },
    { number: 2, arabic: 'وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ', turkish: 'Kendini kınayan (pişmanlık duyan) nefse de yemin ederim.', topics: ['nefis', 'nefs-i levvame', 'vicdan'] },
    { number: 36, arabic: 'أَيَحْسَبُ الْإِنسَانُ أَن يُتْرَكَ سُدًى', turkish: 'İnsan başıboş bırakılacağını mı sanıyor?', topics: ['sorumluluk', 'amaç'] },
  ]
};
registerSurah(surah075);

// ===== 76. İNSAN SURESİ =====
export const surah076: QuranSurah = {
  number: 76, nameArabic: 'الإنسان', nameTurkish: 'İnsan', nameEnglish: 'The Human',
  revelationType: 'Medeni', verseCount: 31, juz: [29],
  description: 'İnsanın yaratılışı, cennet nimetleri, sabır',
  verses: [
    { number: 1, arabic: 'هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا', turkish: 'İnsanın üzerinden daha o anılır bir şey değilken uzun bir süre geçmedi mi?', topics: ['yaratılış', 'insan', 'hiçlik'] },
    { number: 2, arabic: 'إِنَّا خَلَقْنَا الْإِنسَانَ مِن نُّطْفَةٍ أَمْشَاجٍ نَّبْتَلِيهِ فَجَعَلْنَاهُ سَمِيعًا بَصِيرًا', turkish: 'Biz insanı karışık bir nutfeden yarattık; onu deniyoruz. Bu sebeple onu işitici ve görücü yaptık.', topics: ['yaratılış', 'imtihan', 'görme', 'işitme'] },
    { number: 3, arabic: 'إِنَّا هَدَيْنَاهُ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا', turkish: 'Biz ona yolu gösterdik; ister şükreden olsun ister nankör.', topics: ['hidayet', 'şükür', 'nankörlük', 'irade'] },
    { number: 8, arabic: 'وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا', turkish: 'Yoksula, yetime ve esire seve seve yemek yedirirler.', topics: ['infak', 'yoksul', 'yetim', 'esir'] },
    { number: 9, arabic: 'إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا', turkish: '"Biz sizi ancak Allah rızası için doyuruyoruz. Sizden ne bir karşılık ne de bir teşekkür bekliyoruz" derler.', topics: ['ihlas', 'infak', 'allah rızası'] },
    { number: 24, arabic: 'فَاصْبِرْ لِحُكْمِ رَبِّكَ وَلَا تُطِعْ مِنْهُمْ آثِمًا أَوْ كَفُورًا', turkish: 'Rabbinin hükmüne sabret. Onlardan günahkâr olana veya nanköre itaat etme.', topics: ['sabır', 'itaat'] },
    { number: 25, arabic: 'وَاذْكُرِ اسْمَ رَبِّكَ بُكْرَةً وَأَصِيلًا', turkish: 'Sabah akşam Rabbinin adını an.', topics: ['zikir', 'sabah', 'akşam'] },
    { number: 26, arabic: 'وَمِنَ اللَّيْلِ فَاسْجُدْ لَهُ وَسَبِّحْهُ لَيْلًا طَوِيلًا', turkish: 'Gecenin bir bölümünde O\'na secde et, geceleyin uzun uzun O\'nu tesbih et.', topics: ['gece namazı', 'secde', 'tesbih'] },
  ]
};
registerSurah(surah076);

// ===== 77. MÜRSELÂT SURESİ =====
export const surah077: QuranSurah = {
  number: 77, nameArabic: 'المرسلات', nameTurkish: 'Mürselât', nameEnglish: 'Those Sent Forth',
  revelationType: 'Mekki', verseCount: 50, juz: [29],
  description: 'Gönderilen rüzgârlar, kıyamet, yalanlayanların vay haline',
  verses: [
    { number: 1, arabic: 'وَالْمُرْسَلَاتِ عُرْفًا', turkish: 'Ard arda gönderilen (rüzgâr)lara yemin olsun.', topics: ['rüzgar', 'yemin'] },
    { number: 15, arabic: 'وَيْلٌ يَوْمَئِذٍ لِّلْمُكَذِّبِينَ', turkish: 'O gün yalanlayanların vay haline!', topics: ['kıyamet', 'yalanlama', 'azap'] },
    { number: 23, arabic: 'فَقَدَرْنَا فَنِعْمَ الْقَادِرُونَ', turkish: 'Biz takdir ettik. Ne güzel takdir edicileriz!', topics: ['kader', 'allah', 'kudret'] },
    { number: 48, arabic: 'وَإِذَا قِيلَ لَهُمُ ارْكَعُوا لَا يَرْكَعُونَ', turkish: 'Onlara "Rükû edin (namaz kılın)" denildiğinde rükû etmezler.', topics: ['namaz', 'rüku', 'inkâr'] },
  ]
};
registerSurah(surah077);
