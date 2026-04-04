// Sureler 17-20: İsrâ, Kehf, Meryem, Tâhâ — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 17. İSRÂ SURESİ =====
export const surah017: QuranSurah = {
  number: 17, nameArabic: 'الإسراء', nameTurkish: 'İsrâ', nameEnglish: 'The Night Journey',
  revelationType: 'Mekki', verseCount: 111, juz: [15],
  description: 'Gece yolculuğu, Miraç, ahlak kuralları',
  verses: [
    { number: 1, arabic: 'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ', turkish: 'Kulunu bir gece Mescid-i Haram\'dan çevresini bereketlendirdiğimiz Mescid-i Aksâ\'ya götüren Allah\'ın şanı yücedir.', topics: ['isra', 'miraç', 'mescid-i haram', 'mescid-i aksa', 'peygamber'] },
    { number: 9, arabic: 'إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ', turkish: 'Bu Kur\'an en doğru yola iletir.', topics: ['kuran', 'hidayet'] },
    { number: 23, arabic: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا', turkish: 'Rabbin, kendisinden başkasına kulluk etmemenizi ve anne babaya iyilik etmenizi emretti.', topics: ['tevhid', 'ana baba', 'ihsan'] },
    { number: 24, arabic: 'وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', turkish: 'Onlara merhametten ötürü alçak gönüllülük kanatlarını ger ve "Rabbim! Küçükken beni yetiştirdikleri gibi onlara da merhamet et" de.', topics: ['ana baba', 'merhamet', 'dua'] },
    { number: 26, arabic: 'وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ وَلَا تُبَذِّرْ تَبْذِيرًا', turkish: 'Akrabaya, yoksula ve yolcuya hakkını ver. Sakın saçıp savurma.', topics: ['akraba', 'yoksul', 'israf'] },
    { number: 29, arabic: 'وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَىٰ عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ فَتَقْعُدَ مَلُومًا مَّحْسُورًا', turkish: 'Eli sıkı olma, büsbütün eli açık da olma; sonra kınanır ve eli boş kalırsın.', topics: ['israf', 'cimrilik', 'denge'] },
    { number: 31, arabic: 'وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ إِنَّ قَتْلَهُمْ كَانَ خِطْئًا كَبِيرًا', turkish: 'Fakirlik korkusuyla çocuklarınızı öldürmeyin. Onları da sizi de biz rızıklandırırız. Onları öldürmek büyük bir günahtır.', topics: ['çocuk', 'rızık', 'cinayet'] },
    { number: 32, arabic: 'وَلَا تَقْرَبُوا الزِّنَا إِنَّهُ كَانَ فَاحِشَةً وَسَاءَ سَبِيلًا', turkish: 'Zinaya yaklaşmayın! Çünkü o bir hayâsızlık ve kötü bir yoldur.', topics: ['zina', 'haram', 'iffet'] },
    { number: 36, arabic: 'وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا', turkish: 'Hakkında bilgin olmayan şeyin peşine düşme. Çünkü kulak, göz ve gönül, bunların hepsi ondan sorumludur.', topics: ['bilgi', 'sorumluluk', 'zan'] },
    { number: 37, arabic: 'وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا إِنَّكَ لَن تَخْرِقَ الْأَرْضَ وَلَن تَبْلُغَ الْجِبَالَ طُولًا', turkish: 'Yeryüzünde böbürlenerek yürüme. Sen yeri yaramazsın, boyca da dağlara erişemezsin.', topics: ['kibir', 'tevazu'] },
    { number: 70, arabic: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا', turkish: 'Biz Âdemoğullarını şerefli kıldık, karada ve denizde taşıdık, güzel nimetlerle rızıklandırdık ve yarattıklarımızın birçoğundan üstün kıldık.', topics: ['insan', 'şeref', 'nimet', 'üstünlük'] },
    { number: 78, arabic: 'أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ إِلَىٰ غَسَقِ اللَّيْلِ وَقُرْآنَ الْفَجْرِ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا', turkish: 'Güneşin batıya sarkmasından gecenin kararmasına kadar namazı kıl. Bir de sabah namazını. Çünkü sabah namazı şahitlidir.', topics: ['namaz', 'sabah', 'vakit'] },
    { number: 80, arabic: 'وَقُل رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا', turkish: 'De ki: "Rabbim! Beni doğruluk girdişiyle girdir, doğruluk çıkışıyla çıkar. Bana katından yardımcı bir kuvvet ver."', topics: ['dua', 'doğruluk'] },
    { number: 82, arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ', turkish: 'Kur\'an\'dan müminler için şifa ve rahmet olan şeyler indiriyoruz.', topics: ['kuran', 'şifa', 'rahmet'] },
    { number: 85, arabic: 'وَيَسْأَلُونَكَ عَنِ الرُّوحِ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا', turkish: 'Sana ruhtan soruyorlar. De ki: "Ruh Rabbimin emrindendir. Size ancak az bir bilgi verilmiştir."', topics: ['ruh', 'ilim', 'gayb'] },
    { number: 110, arabic: 'قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ', turkish: 'De ki: "İster Allah diye çağırın, ister Rahmân diye çağırın. Hangisiyle çağırırsanız en güzel isimler O\'nundur."', topics: ['allah', 'esmaül hüsna', 'dua'] },
  ]
};
registerSurah(surah017);

// ===== 18. KEHF SURESİ =====
export const surah018: QuranSurah = {
  number: 18, nameArabic: 'الكهف', nameTurkish: 'Kehf', nameEnglish: 'The Cave',
  revelationType: 'Mekki', verseCount: 110, juz: [15, 16],
  description: 'Mağara arkadaşları, Hızır, Zülkarneyn',
  verses: [
    { number: 10, arabic: 'إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا', turkish: 'O gençler mağaraya sığınmışlar ve "Rabbimiz! Bize katından bir rahmet ver ve bize işimizde bir çıkış yolu göster" demişlerdi.', topics: ['ashab-ı kehf', 'dua', 'rahmet', 'genç'] },
    { number: 23, arabic: 'وَلَا تَقُولَنَّ لِشَيْءٍ إِنِّي فَاعِلٌ ذَٰلِكَ غَدًا', turkish: 'Hiçbir şey hakkında "Ben bunu yarın yapacağım" deme.', topics: ['plan', 'inşallah'] },
    { number: 24, arabic: 'إِلَّا أَن يَشَاءَ اللَّهُ وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ وَقُلْ عَسَىٰ أَن يَهْدِيَنِ رَبِّي لِأَقْرَبَ مِنْ هَٰذَا رَشَدًا', turkish: '"Allah dilerse" demeden... Unuttuğun zaman Rabbini an ve "Umarım Rabbim beni bundan daha doğru olana iletir" de.', topics: ['inşallah', 'zikir', 'hidayet'] },
    { number: 28, arabic: 'وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ', turkish: 'Sabah akşam Rablerine O\'nun rızasını isteyerek dua edenlerle beraber olmaya sabret.', topics: ['sabır', 'dua', 'arkadaş'] },
    { number: 29, arabic: 'وَقُلِ الْحَقُّ مِن رَّبِّكُمْ فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ', turkish: 'De ki: "Hak Rabbinizdendir. Dileyen iman etsin, dileyen inkâr etsin."', topics: ['hak', 'irade', 'din özgürlüğü'] },
    { number: 39, arabic: 'وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ', turkish: 'Bahçene girdiğinde "Maşallah! Kuvvet yalnız Allah\'ındır" deseydin ya!', topics: ['maşallah', 'şükür', 'kibir'] },
    { number: 46, arabic: 'الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا', turkish: 'Mal ve oğullar dünya hayatının süsüdür. Kalıcı olan salih ameller ise Rabbinin katında sevapça da hayırlıdır, umutça da hayırlıdır.', topics: ['mal', 'çocuk', 'salih amel', 'dünya'] },
    { number: 49, arabic: 'وَوُضِعَ الْكِتَابُ فَتَرَى الْمُجْرِمِينَ مُشْفِقِينَ مِمَّا فِيهِ وَيَقُولُونَ يَا وَيْلَتَنَا مَالِ هَٰذَا الْكِتَابِ لَا يُغَادِرُ صَغِيرَةً وَلَا كَبِيرَةً إِلَّا أَحْصَاهَا', turkish: 'Kitap konulur. Suçluların orada yazılı olanlardan korktuğunu görürsün. "Vay bize! Bu nasıl kitapmış! Küçük büyük hiçbir şey bırakmadan hepsini sayıp dökmüş" derler.', topics: ['amel defteri', 'hesap'] },
    { number: 60, arabic: 'وَإِذْ قَالَ مُوسَىٰ لِفَتَاهُ لَا أَبْرَحُ حَتَّىٰ أَبْلُغَ مَجْمَعَ الْبَحْرَيْنِ', turkish: 'Mûsâ genç arkadaşına "İki denizin birleştiği yere varıncaya kadar durmayacağım" demişti.', topics: ['musa', 'hızır', 'yolculuk'] },
    { number: 65, arabic: 'فَوَجَدَا عَبْدًا مِّنْ عِبَادِنَا آتَيْنَاهُ رَحْمَةً مِّنْ عِندِنَا وَعَلَّمْنَاهُ مِن لَّدُنَّا عِلْمًا', turkish: 'Kullarımızdan bir kul buldular ki biz ona tarafımızdan bir rahmet vermiş ve yine katımızdan bir ilim öğretmiştik.', topics: ['hızır', 'ilim', 'rahmet'] },
    { number: 83, arabic: 'وَيَسْأَلُونَكَ عَن ذِي الْقَرْنَيْنِ قُلْ سَأَتْلُو عَلَيْكُم مِّنْهُ ذِكْرًا', turkish: 'Sana Zülkarneyn\'i soruyorlar. De ki: "Size onun haberinden bir parça okuyacağım."', topics: ['zülkarneyn', 'kıssa'] },
    { number: 103, arabic: 'قُلْ هَلْ نُنَبِّئُكُم بِالْأَخْسَرِينَ أَعْمَالًا', turkish: 'De ki: "Amelleri bakımından en çok ziyana uğrayanları size haber verelim mi?"', topics: ['amel', 'ziyan'] },
    { number: 104, arabic: 'الَّذِينَ ضَلَّ سَعْيُهُمْ فِي الْحَيَاةِ الدُّنْيَا وَهُمْ يَحْسَبُونَ أَنَّهُمْ يُحْسِنُونَ صُنْعًا', turkish: 'Dünya hayatında çabaları boşa giden kimseler ki onlar iyi iş yaptıklarını sanıyorlar.', topics: ['gaflet', 'aldanma'] },
    { number: 109, arabic: 'قُل لَّوْ كَانَ الْبَحْرُ مِدَادًا لِّكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَاتُ رَبِّي وَلَوْ جِئْنَا بِمِثْلِهِ مَدَدًا', turkish: 'De ki: "Rabbimin sözlerini yazmak için deniz mürekkep olsa, Rabbimin sözleri bitmeden deniz tükenirdi."', topics: ['allah', 'ilim', 'sınırsızlık'] },
    { number: 110, arabic: 'قُلْ إِنَّمَا أَنَا بَشَرٌ مِّثْلُكُمْ يُوحَىٰ إِلَيَّ أَنَّمَا إِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا', turkish: 'De ki: "Ben yalnızca sizin gibi bir beşerim. Bana ilahınızın bir tek ilah olduğu vahyediliyor. Kim Rabbine kavuşmayı umuyorsa salih amel işlesin ve Rabbine ibadette hiçbir şeyi ortak koşmasın."', topics: ['tevhid', 'salih amel', 'ihlas', 'peygamber'] },
  ]
};
registerSurah(surah018);

// ===== 19. MERYEM SURESİ =====
export const surah019: QuranSurah = {
  number: 19, nameArabic: 'مريم', nameTurkish: 'Meryem', nameEnglish: 'Mary',
  revelationType: 'Mekki', verseCount: 98, juz: [16],
  description: 'Hz. Meryem, Hz. İsa, Hz. Zekeriya, Hz. Yahya',
  verses: [
    { number: 2, arabic: 'ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا', turkish: 'Rabbinin kulu Zekeriyya\'ya rahmetinin anılması.', topics: ['zekeriya', 'rahmet'] },
    { number: 7, arabic: 'يَا زَكَرِيَّا إِنَّا نُبَشِّرُكَ بِغُلَامٍ اسْمُهُ يَحْيَىٰ لَمْ نَجْعَل لَّهُ مِن قَبْلُ سَمِيًّا', turkish: '"Ey Zekeriyya! Sana bir oğlan müjdeliyoruz. Adı Yahyâ. Daha önce ona kimseyi adaş yapmadık."', topics: ['zekeriya', 'yahya', 'müjde'] },
    { number: 16, arabic: 'وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ إِذِ انتَبَذَتْ مِنْ أَهْلِهَا مَكَانًا شَرْقِيًّا', turkish: 'Kitap\'ta Meryem\'i an. Hani o ailesinden ayrılıp doğu tarafında bir yere çekilmişti.', topics: ['meryem'] },
    { number: 19, arabic: 'قَالَ إِنَّمَا أَنَا رَسُولُ رَبِّكِ لِأَهَبَ لَكِ غُلَامًا زَكِيًّا', turkish: '(Cebrail) "Ben sadece Rabbinin elçisiyim; sana tertemiz bir erkek çocuk bağışlamak için gönderildim" dedi.', topics: ['meryem', 'isa', 'cebrail'] },
    { number: 30, arabic: 'قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا', turkish: '(Îsâ beşikte iken) "Ben Allah\'ın kuluyum. O bana Kitab\'ı verdi ve beni peygamber yaptı" dedi.', topics: ['isa', 'mucize', 'peygamber'] },
    { number: 31, arabic: 'وَجَعَلَنِي مُبَارَكًا أَيْنَ مَا كُنتُ وَأَوْصَانِي بِالصَّلَاةِ وَالزَّكَاةِ مَا دُمْتُ حَيًّا', turkish: '"Nerede olursam olayım beni mübarek kıldı. Yaşadığım sürece namaz kılmamı ve zekât vermemi emretti."', topics: ['isa', 'namaz', 'zekât', 'bereket'] },
    { number: 32, arabic: 'وَبَرًّا بِوَالِدَتِي وَلَمْ يَجْعَلْنِي جَبَّارًا شَقِيًّا', turkish: '"Anneme iyi davranmamı emretti. Beni zorba ve bedbaht kılmadı."', topics: ['isa', 'anne', 'ahlak'] },
    { number: 35, arabic: 'مَا كَانَ لِلَّهِ أَن يَتَّخِذَ مِن وَلَدٍ سُبْحَانَهُ إِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُن فَيَكُونُ', turkish: 'Allah\'ın çocuk edinmesi düşünülemez. O bundan münezzehtir. O bir işe hükmedince ona sadece "Ol!" der, o da olur.', topics: ['tevhid', 'allah', 'kun feyekun'] },
    { number: 54, arabic: 'وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا', turkish: 'Kitap\'ta İsmâîl\'i de an. Gerçekten o sözünde sadıktı; bir resul ve bir nebiydi.', topics: ['ismail', 'sadakat', 'peygamber'] },
    { number: 58, arabic: 'أُولَٰئِكَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم مِّنَ النَّبِيِّينَ مِن ذُرِّيَّةِ آدَمَ', turkish: 'İşte bunlar Allah\'ın nimetlendirdiği peygamberlerdir. Âdem\'in soyundandırlar.', topics: ['peygamber', 'nimet'] },
    { number: 96, arabic: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ سَيَجْعَلُ لَهُمُ الرَّحْمَٰنُ وُدًّا', turkish: 'İman edip salih amel işleyenler için Rahmân bir sevgi yaratacaktır.', topics: ['iman', 'salih amel', 'sevgi', 'rahman'] },
  ]
};
registerSurah(surah019);

// ===== 20. TÂHÂ SURESİ =====
export const surah020: QuranSurah = {
  number: 20, nameArabic: 'طه', nameTurkish: 'Tâhâ', nameEnglish: 'Ta-Ha',
  revelationType: 'Mekki', verseCount: 135, juz: [16],
  description: 'Hz. Musa, Firavun, sihirbazlar, Hızır',
  verses: [
    { number: 1, arabic: 'طه', turkish: 'Tâ Hâ.', topics: ['huruf-u mukattaa'] },
    { number: 2, arabic: 'مَا أَنزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ', turkish: 'Kur\'an\'ı sana sıkıntı çekesin diye indirmedik.', topics: ['kuran', 'kolaylık'] },
    { number: 14, arabic: 'إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي', turkish: '"Şüphesiz ben Allah\'ım. Benden başka ilah yoktur. Bana kulluk et ve beni anmak için namaz kıl."', topics: ['tevhid', 'allah', 'namaz', 'zikir'] },
    { number: 25, arabic: 'قَالَ رَبِّ اشْرَحْ لِي صَدْرِي', turkish: '(Mûsâ) "Rabbim! Göğsümü aç" dedi.', topics: ['musa', 'dua'] },
    { number: 26, arabic: 'وَيَسِّرْ لِي أَمْرِي', turkish: '"İşimi kolaylaştır."', topics: ['dua', 'kolaylık'] },
    { number: 27, arabic: 'وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي', turkish: '"Dilimin düğümünü çöz."', topics: ['dua', 'konuşma'] },
    { number: 28, arabic: 'يَفْقَهُوا قَوْلِي', turkish: '"Ki sözümü anlasınlar."', topics: ['tebliğ', 'anlama'] },
    { number: 39, arabic: 'وَأَلْقَيْتُ عَلَيْكَ مَحَبَّةً مِّنِّي وَلِتُصْنَعَ عَلَىٰ عَيْنِي', turkish: '"Sana katımdan bir sevgi de verdim ki gözetimimde yetiştirilmen için."', topics: ['musa', 'sevgi', 'allah'] },
    { number: 46, arabic: 'قَالَ لَا تَخَافَا إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ', turkish: '"Korkmayın. Ben sizinle beraberim; işitirim ve görürüm" dedi.', topics: ['allah', 'koruma', 'musa', 'harun'] },
    { number: 114, arabic: 'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ وَلَا تَعْجَلْ بِالْقُرْآنِ مِن قَبْلِ أَن يُقْضَىٰ إِلَيْكَ وَحْيُهُ وَقُل رَّبِّ زِدْنِي عِلْمًا', turkish: 'Hak olan Melik Allah yücedir. Sana vahyi bitmeden Kur\'an\'ı (in okumada) acele etme ve "Rabbim! İlmimi artır" de.', topics: ['allah', 'kuran', 'ilim', 'dua'] },
    { number: 124, arabic: 'وَمَنْ أَعْرَضَ عَن ذِكْرِي فَإِنَّ لَهُ مَعِيشَةً ضَنكًا وَنَحْشُرُهُ يَوْمَ الْقِيَامَةِ أَعْمَىٰ', turkish: 'Kim benim zikrimden yüz çevirirse onun için dar bir geçim vardır ve onu kıyamet günü kör olarak haşrederiz.', topics: ['zikir', 'gaflet', 'sıkıntı'] },
    { number: 132, arabic: 'وَأْمُرْ أَهْلَكَ بِالصَّلَاةِ وَاصْطَبِرْ عَلَيْهَا لَا نَسْأَلُكَ رِزْقًا نَّحْنُ نَرْزُقُكَ وَالْعَاقِبَةُ لِلتَّقْوَىٰ', turkish: 'Ailene namazı emret, kendin de ona sabırla devam et. Senden rızık istemiyoruz, seni biz rızıklandırıyoruz. Güzel sonuç takva sahiplerinindir.', topics: ['namaz', 'aile', 'rızık', 'takva'] },
  ]
};
registerSurah(surah020);
