// Cüz Amma — Kısa Sureler (78-114) — Tam Metin
// Elmalılı Hamdi Yazır Meali
// Namazda en çok okunan sureler

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 78. NEBE' SURESİ =====
export const surah078: QuranSurah = {
  number: 78, nameArabic: 'النبأ', nameTurkish: 'Nebe\'', nameEnglish: 'The Tidings',
  revelationType: 'Mekki', verseCount: 40, juz: [30],
  description: 'Büyük haber, kıyamet, cennet ve cehennem',
  verses: [
    { number: 1, arabic: 'عَمَّ يَتَسَاءَلُونَ', turkish: 'Birbirlerine neyi soruyorlar?', topics: ['kıyamet'] },
    { number: 2, arabic: 'عَنِ النَّبَإِ الْعَظِيمِ', turkish: 'O büyük haberi mi?', topics: ['kıyamet'] },
    { number: 3, arabic: 'الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ', turkish: 'Ki onlar, o konuda ayrılığa düşmüşlerdir.', topics: ['kıyamet'] },
    { number: 4, arabic: 'كَلَّا سَيَعْلَمُونَ', turkish: 'Hayır! Yakında bilecekler.', topics: ['uyarı'] },
    { number: 5, arabic: 'ثُمَّ كَلَّا سَيَعْلَمُونَ', turkish: 'Hayır, hayır! Yakında bilecekler.', topics: ['uyarı'] },
    { number: 6, arabic: 'أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا', turkish: 'Yeryüzünü bir döşek yapmadık mı?', topics: ['yaratılış', 'nimet'] },
    { number: 7, arabic: 'وَالْجِبَالَ أَوْتَادًا', turkish: 'Dağları da birer kazık?', topics: ['yaratılış', 'dağ'] },
    { number: 8, arabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا', turkish: 'Sizi çiftler hâlinde yarattık.', topics: ['yaratılış', 'çift'] },
    { number: 9, arabic: 'وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا', turkish: 'Uykunuzu bir dinlenme kıldık.', topics: ['uyku', 'nimet'] },
    { number: 10, arabic: 'وَجَعَلْنَا اللَّيْلَ لِبَاسًا', turkish: 'Geceyi bir örtü yaptık.', topics: ['gece', 'nimet'] },
    { number: 11, arabic: 'وَجَعَلْنَا النَّهَارَ مَعَاشًا', turkish: 'Gündüzü de geçim zamanı kıldık.', topics: ['gündüz', 'rızık'] },
    { number: 12, arabic: 'وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَادًا', turkish: 'Üstünüze yedi sağlam gök bina ettik.', topics: ['yaratılış', 'gök'] },
    { number: 13, arabic: 'وَجَعَلْنَا سِرَاجًا وَهَّاجًا', turkish: 'Pırıl pırıl yanan bir kandil (güneş) yarattık.', topics: ['güneş', 'nimet'] },
    { number: 14, arabic: 'وَأَنزَلْنَا مِنَ الْمُعْصِرَاتِ مَاءً ثَجَّاجًا', turkish: 'Yağmur bulutlarından şarıl şarıl akan sular indirdik.', topics: ['yağmur', 'su', 'nimet'] },
    { number: 15, arabic: 'لِّنُخْرِجَ بِهِ حَبًّا وَنَبَاتًا', turkish: 'Onunla taneler ve bitkiler çıkaralım diye.', topics: ['bitki', 'rızık'] },
    { number: 16, arabic: 'وَجَنَّاتٍ أَلْفَافًا', turkish: 'Ve birbirine sarmaş dolaş bahçeler.', topics: ['bahçe', 'nimet'] },
    { number: 17, arabic: 'إِنَّ يَوْمَ الْفَصْلِ كَانَ مِيقَاتًا', turkish: 'Şüphesiz hüküm günü tayin edilmiş bir vakittir.', topics: ['kıyamet', 'hüküm'] },
    { number: 18, arabic: 'يَوْمَ يُنفَخُ فِي الصُّورِ فَتَأْتُونَ أَفْوَاجًا', turkish: 'O gün Sûr\'a üflenir, bölük bölük gelirsiniz.', topics: ['kıyamet', 'sur'] },
    { number: 19, arabic: 'وَفُتِحَتِ السَّمَاءُ فَكَانَتْ أَبْوَابًا', turkish: 'Gök açılır da kapı kapı olur.', topics: ['kıyamet'] },
    { number: 20, arabic: 'وَسُيِّرَتِ الْجِبَالُ فَكَانَتْ سَرَابًا', turkish: 'Dağlar yürütülüp serap olur.', topics: ['kıyamet'] },
    { number: 21, arabic: 'إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًا', turkish: 'Şüphesiz cehennem bir gözetleme yeridir.', topics: ['cehennem'] },
    { number: 22, arabic: 'لِّلطَّاغِينَ مَآبًا', turkish: 'Azgınlar için bir barınaktır.', topics: ['cehennem', 'azgınlık'] },
    { number: 23, arabic: 'لَّابِثِينَ فِيهَا أَحْقَابًا', turkish: 'Orada çağlar boyu kalacaklardır.', topics: ['cehennem', 'ebedi'] },
    { number: 24, arabic: 'لَّا يَذُوقُونَ فِيهَا بَرْدًا وَلَا شَرَابًا', turkish: 'Orada ne bir serinlik tadacaklar ne de bir içecek.', topics: ['cehennem', 'azap'] },
    { number: 25, arabic: 'إِلَّا حَمِيمًا وَغَسَّاقًا', turkish: 'Ancak kaynar su ve irin!', topics: ['cehennem', 'azap'] },
    { number: 26, arabic: 'جَزَاءً وِفَاقًا', turkish: 'Yaptıklarına uygun bir ceza olarak.', topics: ['ceza', 'adalet'] },
    { number: 27, arabic: 'إِنَّهُمْ كَانُوا لَا يَرْجُونَ حِسَابًا', turkish: 'Çünkü onlar hesap gününe inanmıyorlardı.', topics: ['inkâr', 'hesap'] },
    { number: 28, arabic: 'وَكَذَّبُوا بِآيَاتِنَا كِذَّابًا', turkish: 'Ayetlerimizi de yalanlıyorlardı.', topics: ['inkâr'] },
    { number: 29, arabic: 'وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ كِتَابًا', turkish: 'Her şeyi bir bir yazıp kaydetmişizdir.', topics: ['kayıt', 'hesap'] },
    { number: 30, arabic: 'فَذُوقُوا فَلَن نَّزِيدَكُمْ إِلَّا عَذَابًا', turkish: 'Tadın artık! Size azaptan başka bir şey artırmayız.', topics: ['azap'] },
    { number: 31, arabic: 'إِنَّ لِلْمُتَّقِينَ مَفَازًا', turkish: 'Şüphesiz müttakîler için bir kurtuluş vardır.', topics: ['cennet', 'takva'] },
    { number: 32, arabic: 'حَدَائِقَ وَأَعْنَابًا', turkish: 'Bahçeler ve üzüm bağları.', topics: ['cennet', 'nimet'] },
    { number: 33, arabic: 'وَكَوَاعِبَ أَتْرَابًا', turkish: 'Göğüsleri tomurcuklanmış yaşıt kızlar.', topics: ['cennet'] },
    { number: 34, arabic: 'وَكَأْسًا دِهَاقًا', turkish: 'Ve dolu dolu kadehler.', topics: ['cennet', 'nimet'] },
    { number: 35, arabic: 'لَّا يَسْمَعُونَ فِيهَا لَغْوًا وَلَا كِذَّابًا', turkish: 'Orada ne boş bir söz ne de yalan işitirler.', topics: ['cennet'] },
    { number: 36, arabic: 'جَزَاءً مِّن رَّبِّكَ عَطَاءً حِسَابًا', turkish: 'Rabbinden yeterli bir mükâfat olarak.', topics: ['mükâfat', 'cennet'] },
    { number: 37, arabic: 'رَّبِّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الرَّحْمَٰنِ لَا يَمْلِكُونَ مِنْهُ خِطَابًا', turkish: 'Göklerin, yerin ve ikisinin arasındakilerin Rabbi olan Rahmân\'ın huzurunda konuşmaya güç yetiremezler.', topics: ['allah', 'rahman', 'kıyamet'] },
    { number: 38, arabic: 'يَوْمَ يَقُومُ الرُّوحُ وَالْمَلَائِكَةُ صَفًّا لَّا يَتَكَلَّمُونَ إِلَّا مَنْ أَذِنَ لَهُ الرَّحْمَٰنُ وَقَالَ صَوَابًا', turkish: 'Ruh (Cebrail) ve melekler saf saf dizilecekleri gün, Rahmân\'ın izin verdiğinden başkası konuşamaz. O da doğruyu söyler.', topics: ['kıyamet', 'melek', 'cebrail'] },
    { number: 39, arabic: 'ذَٰلِكَ الْيَوْمُ الْحَقُّ فَمَن شَاءَ اتَّخَذَ إِلَىٰ رَبِّهِ مَآبًا', turkish: 'İşte o, gerçek gündür. Artık dileyen Rabbine bir yol tutar.', topics: ['kıyamet', 'hidayet'] },
    { number: 40, arabic: 'إِنَّا أَنذَرْنَاكُمْ عَذَابًا قَرِيبًا يَوْمَ يَنظُرُ الْمَرْءُ مَا قَدَّمَتْ يَدَاهُ وَيَقُولُ الْكَافِرُ يَا لَيْتَنِي كُنتُ تُرَابًا', turkish: 'Biz sizi yakın bir azaba karşı uyardık. O gün kişi, ellerinin önceden ne gönderdiğine bakacak ve kâfir, "Keşke toprak olsaydım!" diyecektir.', topics: ['kıyamet', 'azap', 'pişmanlık'] },
  ]
};
registerSurah(surah078);

// ===== 93. DUHÂ SURESİ =====
export const surah093: QuranSurah = {
  number: 93, nameArabic: 'الضحى', nameTurkish: 'Duhâ', nameEnglish: 'The Morning Hours',
  revelationType: 'Mekki', verseCount: 11, juz: [30],
  description: 'Kuşluk vakti, peygambere teselli',
  verses: [
    { number: 1, arabic: 'وَالضُّحَىٰ', turkish: 'Kuşluk vaktine andolsun.', topics: ['yemin', 'vakit'] },
    { number: 2, arabic: 'وَاللَّيْلِ إِذَا سَجَىٰ', turkish: 'Karanlığı çöktüğü zaman geceye andolsun ki,', topics: ['yemin', 'gece'] },
    { number: 3, arabic: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', turkish: 'Rabbin seni terk etmedi ve sana darılmadı.', topics: ['teselli', 'peygamber', 'allah'] },
    { number: 4, arabic: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ', turkish: 'Elbette senin için ahiret dünyadan daha hayırlıdır.', topics: ['ahiret', 'hayır'] },
    { number: 5, arabic: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', turkish: 'Rabbin sana verecek ve sen razı olacaksın.', topics: ['müjde', 'allah', 'rıza'] },
    { number: 6, arabic: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ', turkish: 'O seni yetim bulup barındırmadı mı?', topics: ['yetim', 'peygamber', 'nimet'] },
    { number: 7, arabic: 'وَوَجَدَكَ ضَالًّا فَهَدَىٰ', turkish: 'Seni şaşırmış bulup doğru yola iletmedi mi?', topics: ['hidayet', 'peygamber'] },
    { number: 8, arabic: 'وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ', turkish: 'Seni fakir bulup zengin etmedi mi?', topics: ['rızık', 'nimet', 'peygamber'] },
    { number: 9, arabic: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ', turkish: 'Öyleyse yetimi sakın ezme!', topics: ['yetim', 'ahlak', 'merhamet'] },
    { number: 10, arabic: 'وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ', turkish: 'İsteyeni de azarlama!', topics: ['sadaka', 'ahlak', 'merhamet'] },
    { number: 11, arabic: 'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ', turkish: 'Rabbinin nimetini anlat!', topics: ['şükür', 'nimet', 'tebliğ'] },
  ]
};
registerSurah(surah093);

// ===== 94. İNŞİRÂH SURESİ =====
export const surah094: QuranSurah = {
  number: 94, nameArabic: 'الشرح', nameTurkish: 'İnşirâh', nameEnglish: 'The Relief',
  revelationType: 'Mekki', verseCount: 8, juz: [30],
  description: 'Göğsün açılması, zorlukla beraber kolaylık',
  verses: [
    { number: 1, arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ', turkish: 'Senin göğsünü açmadık mı?', topics: ['peygamber', 'nimet'] },
    { number: 2, arabic: 'وَوَضَعْنَا عَنكَ وِزْرَكَ', turkish: 'Senden yükünü indirmedik mi?', topics: ['kolaylık', 'nimet'] },
    { number: 3, arabic: 'الَّذِي أَنقَضَ ظَهْرَكَ', turkish: 'O senin belini büken yükü.', topics: ['yük'] },
    { number: 4, arabic: 'وَرَفَعْنَا لَكَ ذِكْرَكَ', turkish: 'Senin şânını yüceltmedik mi?', topics: ['peygamber', 'şan'] },
    { number: 5, arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', turkish: 'Elbette zorlukla beraber kolaylık vardır.', topics: ['kolaylık', 'zorluk', 'sabır', 'umut'] },
    { number: 6, arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', turkish: 'Evet, zorlukla beraber kolaylık vardır.', topics: ['kolaylık', 'zorluk', 'sabır', 'umut'] },
    { number: 7, arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ', turkish: 'Boş kaldın mı hemen (başka) işe koyul.', topics: ['çalışma', 'ibadet'] },
    { number: 8, arabic: 'وَإِلَىٰ رَبِّكَ فَارْغَبْ', turkish: 'Yalnız Rabbine yönel.', topics: ['allah', 'dua', 'ihlas'] },
  ]
};
registerSurah(surah094);

// ===== 95. TÎN SURESİ =====
export const surah095: QuranSurah = {
  number: 95, nameArabic: 'التين', nameTurkish: 'Tîn', nameEnglish: 'The Fig',
  revelationType: 'Mekki', verseCount: 8, juz: [30],
  description: 'İncir ve zeytin, insanın en güzel biçimde yaratılması',
  verses: [
    { number: 1, arabic: 'وَالتِّينِ وَالزَّيْتُونِ', turkish: 'İncire ve zeytine andolsun.', topics: ['yemin', 'incir', 'zeytin'] },
    { number: 2, arabic: 'وَطُورِ سِينِينَ', turkish: 'Sina dağına andolsun.', topics: ['yemin', 'tur', 'sina'] },
    { number: 3, arabic: 'وَهَٰذَا الْبَلَدِ الْأَمِينِ', turkish: 'Ve şu güvenli beldeye (Mekke\'ye) andolsun ki,', topics: ['mekke', 'yemin'] },
    { number: 4, arabic: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ', turkish: 'Biz insanı en güzel biçimde yarattık.', topics: ['yaratılış', 'insan', 'güzellik'] },
    { number: 5, arabic: 'ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ', turkish: 'Sonra onu aşağıların aşağısına çevirdik.', topics: ['düşüş', 'insan'] },
    { number: 6, arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ', turkish: 'Ancak iman edip salih amel işleyenler müstesna. Onlar için kesintisiz bir mükâfat vardır.', topics: ['iman', 'salih amel', 'mükâfat'] },
    { number: 7, arabic: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ', turkish: 'Böyle iken hesap ve cezayı sana ne yalanlatabilir?', topics: ['hesap', 'din'] },
    { number: 8, arabic: 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ', turkish: 'Allah hâkimlerin hâkimi değil midir?', topics: ['allah', 'hüküm', 'adalet'] },
  ]
};
registerSurah(surah095);

// ===== 96. ALAK SURESİ =====
export const surah096: QuranSurah = {
  number: 96, nameArabic: 'العلق', nameTurkish: 'Alak', nameEnglish: 'The Clot',
  revelationType: 'Mekki', verseCount: 19, juz: [30],
  description: 'İlk inen ayetler, Oku emri',
  verses: [
    { number: 1, arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', turkish: 'Yaratan Rabbinin adıyla oku!', topics: ['oku', 'ilim', 'yaratılış', 'ilk vahiy'] },
    { number: 2, arabic: 'خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ', turkish: 'O, insanı bir alak\'tan (yapışkan bir hücreden) yarattı.', topics: ['yaratılış', 'insan', 'alak'] },
    { number: 3, arabic: 'اقْرَأْ وَرَبُّكَ الْأَكْرَمُ', turkish: 'Oku! Rabbin en cömert olandır.', topics: ['oku', 'kerem'] },
    { number: 4, arabic: 'الَّذِي عَلَّمَ بِالْقَلَمِ', turkish: 'O, kalemle öğretendir.', topics: ['kalem', 'ilim', 'yazı'] },
    { number: 5, arabic: 'عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ', turkish: 'İnsana bilmediğini öğretti.', topics: ['ilim', 'öğretme'] },
    { number: 6, arabic: 'كَلَّا إِنَّ الْإِنسَانَ لَيَطْغَىٰ', turkish: 'Hayır! İnsan mutlaka azar.', topics: ['azgınlık', 'insan'] },
    { number: 7, arabic: 'أَن رَّآهُ اسْتَغْنَىٰ', turkish: 'Kendini müstağni gördüğünde.', topics: ['kibir', 'zenginlik'] },
    { number: 8, arabic: 'إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ', turkish: 'Şüphesiz dönüş Rabbinedir.', topics: ['ahiret', 'dönüş'] },
    { number: 9, arabic: 'أَرَأَيْتَ الَّذِي يَنْهَىٰ', turkish: 'Gördün mü o men edeni?', topics: ['engelleme'] },
    { number: 10, arabic: 'عَبْدًا إِذَا صَلَّىٰ', turkish: 'Namaz kılan bir kulu?', topics: ['namaz', 'engelleme'] },
    { number: 11, arabic: 'أَرَأَيْتَ إِن كَانَ عَلَى الْهُدَىٰ', turkish: 'Gördün mü, ya o doğru yol üzerinde ise?', topics: ['hidayet'] },
    { number: 12, arabic: 'أَوْ أَمَرَ بِالتَّقْوَىٰ', turkish: 'Yahut takvayı emrediyorsa?', topics: ['takva'] },
    { number: 13, arabic: 'أَرَأَيْتَ إِن كَذَّبَ وَتَوَلَّىٰ', turkish: 'Gördün mü, ya o yalanlayıp yüz çevirirse?', topics: ['inkâr'] },
    { number: 14, arabic: 'أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ', turkish: 'Bilmez mi ki Allah her şeyi görür?', topics: ['allah', 'görme', 'ilim'] },
    { number: 15, arabic: 'كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ', turkish: 'Hayır! Eğer vazgeçmezse, mutlaka onu perçeminden yakalarız.', topics: ['azap', 'uyarı'] },
    { number: 16, arabic: 'نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ', turkish: 'O yalancı, günahkâr perçemden.', topics: ['yalan', 'günah'] },
    { number: 17, arabic: 'فَلْيَدْعُ نَادِيَهُ', turkish: 'O hâlde çağırsın meclisini!', topics: ['meydan okuma'] },
    { number: 18, arabic: 'سَنَدْعُ الزَّبَانِيَةَ', turkish: 'Biz de zebânîleri çağıracağız.', topics: ['zebaniler', 'cehennem'] },
    { number: 19, arabic: 'كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِب', turkish: 'Hayır! Ona boyun eğme! Secde et ve yaklaş!', topics: ['secde', 'ibadet', 'yakınlık'] },
  ]
};
registerSurah(surah096);

// ===== 97. KADR SURESİ =====
export const surah097: QuranSurah = {
  number: 97, nameArabic: 'القدر', nameTurkish: 'Kadr', nameEnglish: 'The Power',
  revelationType: 'Mekki', verseCount: 5, juz: [30],
  description: 'Kadir gecesi',
  verses: [
    { number: 1, arabic: 'إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ', turkish: 'Biz onu (Kur\'an\'ı) Kadir gecesinde indirdik.', topics: ['kadir gecesi', 'kuran', 'ramazan'] },
    { number: 2, arabic: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ', turkish: 'Kadir gecesinin ne olduğunu sen bilir misin?', topics: ['kadir gecesi'] },
    { number: 3, arabic: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ', turkish: 'Kadir gecesi bin aydan daha hayırlıdır.', topics: ['kadir gecesi', 'fazilet', 'bin ay'] },
    { number: 4, arabic: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ', turkish: 'Melekler ve Ruh (Cebrail), Rablerinin izniyle her türlü iş için o gece iner de iner.', topics: ['kadir gecesi', 'melek', 'cebrail'] },
    { number: 5, arabic: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ', turkish: 'O gece, tâ fecrin doğuşuna kadar esenlik ve selamettir.', topics: ['kadir gecesi', 'selam', 'fecir'] },
  ]
};
registerSurah(surah097);

// ===== 99. ZİLZÂL SURESİ =====
export const surah099: QuranSurah = {
  number: 99, nameArabic: 'الزلزلة', nameTurkish: 'Zilzâl', nameEnglish: 'The Earthquake',
  revelationType: 'Medeni', verseCount: 8, juz: [30],
  description: 'Deprem, kıyamet, zerre miktarı hesap',
  verses: [
    { number: 1, arabic: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا', turkish: 'Yeryüzü şiddetle sarsıldığı zaman,', topics: ['kıyamet', 'deprem'] },
    { number: 2, arabic: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا', turkish: 'Yer ağırlıklarını çıkardığı zaman,', topics: ['kıyamet'] },
    { number: 3, arabic: 'وَقَالَ الْإِنسَانُ مَا لَهَا', turkish: 'Ve insan "Ne oluyor buna?" dediği zaman,', topics: ['kıyamet', 'şaşkınlık'] },
    { number: 4, arabic: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا', turkish: 'İşte o gün yer, üzerinde olup bitenleri haber verir.', topics: ['kıyamet', 'şahitlik'] },
    { number: 5, arabic: 'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا', turkish: 'Çünkü Rabbin ona vahyetmiştir.', topics: ['vahiy'] },
    { number: 6, arabic: 'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ', turkish: 'O gün insanlar amellerinin kendilerine gösterilmesi için bölük bölük çıkarlar.', topics: ['kıyamet', 'hesap', 'amel'] },
    { number: 7, arabic: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ', turkish: 'Kim zerre miktarı hayır yapmışsa onu görür.', topics: ['hesap', 'hayır', 'zerre', 'adalet'] },
    { number: 8, arabic: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ', turkish: 'Kim de zerre miktarı şer işlemişse onu görür.', topics: ['hesap', 'şer', 'zerre', 'adalet'] },
  ]
};
registerSurah(surah099);

// ===== 103. ASR SURESİ =====
export const surah103: QuranSurah = {
  number: 103, nameArabic: 'العصر', nameTurkish: 'Asr', nameEnglish: 'The Declining Day',
  revelationType: 'Mekki', verseCount: 3, juz: [30],
  description: 'Asır, zaman, kurtuluş yolu',
  verses: [
    { number: 1, arabic: 'وَالْعَصْرِ', turkish: 'Asra (zamana) andolsun ki,', topics: ['yemin', 'zaman'] },
    { number: 2, arabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', turkish: 'İnsan gerçekten ziyan içindedir.', topics: ['ziyan', 'insan'] },
    { number: 3, arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', turkish: 'Ancak iman edip salih ameller işleyenler, birbirlerine hakkı tavsiye edenler ve sabrı tavsiye edenler başka.', topics: ['iman', 'salih amel', 'hak', 'sabır', 'kurtuluş'] },
  ]
};
registerSurah(surah103);

// ===== 104. HÜMEZE SURESİ =====
export const surah104: QuranSurah = {
  number: 104, nameArabic: 'الهمزة', nameTurkish: 'Hümeze', nameEnglish: 'The Traducer',
  revelationType: 'Mekki', verseCount: 9, juz: [30],
  description: 'Dedikoducu, mal yığan',
  verses: [
    { number: 1, arabic: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ', turkish: 'Arkadan çekiştirip alay eden herkesin vay hâline!', topics: ['dedikodu', 'alay', 'günah'] },
    { number: 2, arabic: 'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ', turkish: 'O ki, mal toplayıp onu sayar durur.', topics: ['mal', 'cimrilik'] },
    { number: 3, arabic: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ', turkish: 'Malının kendisini ebedî kılacağını sanır.', topics: ['mal', 'aldanma'] },
    { number: 4, arabic: 'كَلَّا لَيُنبَذَنَّ فِي الْحُطَمَةِ', turkish: 'Hayır! Andolsun ki o Hutame\'ye atılacaktır.', topics: ['cehennem'] },
    { number: 5, arabic: 'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ', turkish: 'Hutame\'nin ne olduğunu sen bilir misin?', topics: ['cehennem'] },
    { number: 6, arabic: 'نَارُ اللَّهِ الْمُوقَدَةُ', turkish: 'Allah\'ın tutuşturulmuş ateşidir.', topics: ['cehennem', 'ateş'] },
    { number: 7, arabic: 'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ', turkish: 'Ki o yüreklerin üstüne tırmanır.', topics: ['cehennem'] },
    { number: 8, arabic: 'إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ', turkish: 'O, onların üzerine kapatılmıştır.', topics: ['cehennem'] },
    { number: 9, arabic: 'فِي عَمَدٍ مُّمَدَّدَةٍ', turkish: 'Uzatılmış sütunlara bağlanmış olarak.', topics: ['cehennem'] },
  ]
};
registerSurah(surah104);

// ===== 105. FÎL SURESİ =====
export const surah105: QuranSurah = {
  number: 105, nameArabic: 'الفيل', nameTurkish: 'Fîl', nameEnglish: 'The Elephant',
  revelationType: 'Mekki', verseCount: 5, juz: [30],
  description: 'Fil olayı, Ebrehe',
  verses: [
    { number: 1, arabic: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ', turkish: 'Rabbinin fil sahiplerine ne yaptığını görmedin mi?', topics: ['fil', 'ebrehe', 'tarih'] },
    { number: 2, arabic: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ', turkish: 'Onların tuzaklarını boşa çıkarmadı mı?', topics: ['tuzak', 'allah'] },
    { number: 3, arabic: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ', turkish: 'Üzerlerine sürü sürü kuşlar gönderdi.', topics: ['kuş', 'mucize'] },
    { number: 4, arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ', turkish: 'Onlara pişkin tuğladan taşlar atıyorlardı.', topics: ['taş', 'azap'] },
    { number: 5, arabic: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ', turkish: 'Sonunda onları yenilmiş ekin yaprağı gibi yaptı.', topics: ['helak', 'azap'] },
  ]
};
registerSurah(surah105);

// ===== 106. KUREYŞ SURESİ =====
export const surah106: QuranSurah = {
  number: 106, nameArabic: 'قريش', nameTurkish: 'Kureyş', nameEnglish: 'Quraysh',
  revelationType: 'Mekki', verseCount: 4, juz: [30],
  description: 'Kureyş kabilesi',
  verses: [
    { number: 1, arabic: 'لِإِيلَافِ قُرَيْشٍ', turkish: 'Kureyş\'in güvenliği için.', topics: ['kureyş', 'güven'] },
    { number: 2, arabic: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ', turkish: 'Kış ve yaz yolculuklarındaki güvenlikleri için.', topics: ['ticaret', 'güven'] },
    { number: 3, arabic: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ', turkish: 'Bu evin (Kâbe\'nin) Rabbine kulluk etsinler.', topics: ['ibadet', 'kabe'] },
    { number: 4, arabic: 'الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ', turkish: 'O ki kendilerini açlıktan doyurdu ve korkudan emin kıldı.', topics: ['nimet', 'rızık', 'güven'] },
  ]
};
registerSurah(surah106);

// ===== 107. MÂÛN SURESİ =====
export const surah107: QuranSurah = {
  number: 107, nameArabic: 'الماعون', nameTurkish: 'Mâûn', nameEnglish: 'The Small Kindnesses',
  revelationType: 'Mekki', verseCount: 7, juz: [30],
  description: 'Yardım, yetim, namaz',
  verses: [
    { number: 1, arabic: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ', turkish: 'Dini yalanlayan kimseyi gördün mü?', topics: ['inkâr', 'din'] },
    { number: 2, arabic: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ', turkish: 'İşte o, yetimi itip kakan kimsedir.', topics: ['yetim', 'merhamet'] },
    { number: 3, arabic: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ', turkish: 'Yoksulu doyurmayı teşvik etmez.', topics: ['yoksul', 'yemek', 'yardım'] },
    { number: 4, arabic: 'فَوَيْلٌ لِّلْمُصَلِّينَ', turkish: 'Yazıklar olsun o namaz kılanlara ki,', topics: ['namaz', 'gaflet'] },
    { number: 5, arabic: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ', turkish: 'Onlar namazlarından gafildirler.', topics: ['namaz', 'gaflet'] },
    { number: 6, arabic: 'الَّذِينَ هُمْ يُرَاءُونَ', turkish: 'Onlar gösteriş yapanlardır.', topics: ['riya', 'gösteriş', 'ihlas'] },
    { number: 7, arabic: 'وَيَمْنَعُونَ الْمَاعُونَ', turkish: 'Ve ufak tefek yardımı esirgerler.', topics: ['yardım', 'cimrilik'] },
  ]
};
registerSurah(surah107);

// ===== 108. KEVSER SURESİ =====
export const surah108: QuranSurah = {
  number: 108, nameArabic: 'الكوثر', nameTurkish: 'Kevser', nameEnglish: 'The Abundance',
  revelationType: 'Mekki', verseCount: 3, juz: [30],
  description: 'Kevser havuzu',
  verses: [
    { number: 1, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', turkish: 'Şüphesiz biz sana Kevser\'i verdik.', topics: ['kevser', 'nimet', 'peygamber'] },
    { number: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', turkish: 'Sen de Rabbin için namaz kıl ve kurban kes.', topics: ['namaz', 'kurban', 'ibadet'] },
    { number: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', turkish: 'Doğrusu sana buğzeden, asıl nesli kesik olan odur.', topics: ['düşman', 'soyu kesilme'] },
  ]
};
registerSurah(surah108);

// ===== 109. KÂFİRÛN SURESİ =====
export const surah109: QuranSurah = {
  number: 109, nameArabic: 'الكافرون', nameTurkish: 'Kâfirûn', nameEnglish: 'The Disbelievers',
  revelationType: 'Mekki', verseCount: 6, juz: [30],
  description: 'Kafirler, din özgürlüğü',
  verses: [
    { number: 1, arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ', turkish: 'De ki: "Ey kâfirler!"', topics: ['tevhid', 'hitap'] },
    { number: 2, arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ', turkish: '"Ben sizin taptıklarınıza tapmam."', topics: ['tevhid', 'ibadet'] },
    { number: 3, arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', turkish: '"Siz de benim taptığıma tapacak değilsiniz."', topics: ['tevhid'] },
    { number: 4, arabic: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ', turkish: '"Ben sizin taptığınız şeylere tapacak değilim."', topics: ['tevhid'] },
    { number: 5, arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', turkish: '"Siz de benim taptığıma tapacak değilsiniz."', topics: ['tevhid'] },
    { number: 6, arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ', turkish: '"Sizin dininiz size, benim dinim bana."', topics: ['din özgürlüğü', 'tevhid', 'hoşgörü'] },
  ]
};
registerSurah(surah109);

// ===== 110. NASR SURESİ =====
export const surah110: QuranSurah = {
  number: 110, nameArabic: 'النصر', nameTurkish: 'Nasr', nameEnglish: 'The Divine Support',
  revelationType: 'Medeni', verseCount: 3, juz: [30],
  description: 'Yardım ve fetih',
  verses: [
    { number: 1, arabic: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ', turkish: 'Allah\'ın yardımı ve fetih geldiğinde,', topics: ['fetih', 'yardım', 'allah'] },
    { number: 2, arabic: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا', turkish: 'İnsanların bölük bölük Allah\'ın dinine girdiğini gördüğünde,', topics: ['islam', 'hidayet'] },
    { number: 3, arabic: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا', turkish: 'Rabbini hamd ile tesbih et ve O\'ndan bağışlanma dile. Çünkü O tevbeleri çok kabul edendir.', topics: ['tesbih', 'istiğfar', 'tövbe'] },
  ]
};
registerSurah(surah110);

// ===== 111. TEBBET (MESED) SURESİ =====
export const surah111: QuranSurah = {
  number: 111, nameArabic: 'المسد', nameTurkish: 'Tebbet (Mesed)', nameEnglish: 'The Palm Fibre',
  revelationType: 'Mekki', verseCount: 5, juz: [30],
  description: 'Ebu Leheb',
  verses: [
    { number: 1, arabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', turkish: 'Ebu Leheb\'in elleri kurusun, kurudu da!', topics: ['ebu leheb', 'helak'] },
    { number: 2, arabic: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ', turkish: 'Malı ve kazandıkları ona fayda vermedi.', topics: ['mal', 'faydasızlık'] },
    { number: 3, arabic: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ', turkish: 'O, alevli bir ateşe girecektir.', topics: ['cehennem', 'ateş'] },
    { number: 4, arabic: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ', turkish: 'Karısı da odun hamalı olarak.', topics: ['cehennem'] },
    { number: 5, arabic: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ', turkish: 'Boynunda hurma lifinden bir ip olduğu hâlde.', topics: ['cehennem', 'azap'] },
  ]
};
registerSurah(surah111);

// ===== 112. İHLÂS SURESİ =====
export const surah112: QuranSurah = {
  number: 112, nameArabic: 'الإخلاص', nameTurkish: 'İhlâs', nameEnglish: 'The Sincerity',
  revelationType: 'Mekki', verseCount: 4, juz: [30],
  description: 'Tevhid, Allah\'ın birliği',
  verses: [
    { number: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', turkish: 'De ki: "O Allah birdir."', topics: ['tevhid', 'allah', 'birlik'] },
    { number: 2, arabic: 'اللَّهُ الصَّمَدُ', turkish: 'Allah Samed\'dir (her şey O\'na muhtaçtır, O hiçbir şeye muhtaç değildir).', topics: ['allah', 'samed', 'sıfat'] },
    { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', turkish: 'O doğurmamıştır ve doğurulmamıştır.', topics: ['tevhid', 'allah'] },
    { number: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', turkish: 'O\'nun hiçbir dengi yoktur.', topics: ['tevhid', 'allah', 'eşsiz'] },
  ]
};
registerSurah(surah112);

// ===== 113. FELAK SURESİ =====
export const surah113: QuranSurah = {
  number: 113, nameArabic: 'الفلق', nameTurkish: 'Felak', nameEnglish: 'The Daybreak',
  revelationType: 'Mekki', verseCount: 5, juz: [30],
  description: 'Sabahın Rabbine sığınma',
  verses: [
    { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', turkish: 'De ki: "Sabahın Rabbine sığınırım."', topics: ['dua', 'sığınma', 'sabah'] },
    { number: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', turkish: '"Yarattığı şeylerin şerrinden."', topics: ['koruma', 'şer'] },
    { number: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', turkish: '"Karanlığı çöktüğü zaman gecenin şerrinden."', topics: ['gece', 'şer', 'koruma'] },
    { number: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', turkish: '"Düğümlere üfleyenlerin şerrinden."', topics: ['sihir', 'büyü', 'koruma'] },
    { number: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', turkish: '"Ve haset ettiğinde hasetçinin şerrinden."', topics: ['haset', 'kıskançlık', 'koruma'] },
  ]
};
registerSurah(surah113);

// ===== 114. NÂS SURESİ =====
export const surah114: QuranSurah = {
  number: 114, nameArabic: 'الناس', nameTurkish: 'Nâs', nameEnglish: 'Mankind',
  revelationType: 'Mekki', verseCount: 6, juz: [30],
  description: 'İnsanların Rabbine sığınma',
  verses: [
    { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', turkish: 'De ki: "İnsanların Rabbine sığınırım."', topics: ['dua', 'sığınma'] },
    { number: 2, arabic: 'مَلِكِ النَّاسِ', turkish: '"İnsanların Melikine (hükümdarına)."', topics: ['allah', 'melik'] },
    { number: 3, arabic: 'إِلَٰهِ النَّاسِ', turkish: '"İnsanların İlahına."', topics: ['allah', 'ilah'] },
    { number: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', turkish: '"Sinsi vesvesecinin şerrinden."', topics: ['vesvese', 'şeytan', 'koruma'] },
    { number: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', turkish: '"O ki insanların göğüslerine vesvese verir."', topics: ['vesvese', 'şeytan'] },
    { number: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', turkish: '"Gerek cinlerden, gerek insanlardan."', topics: ['cin', 'insan', 'şeytan'] },
  ]
};
registerSurah(surah114);
