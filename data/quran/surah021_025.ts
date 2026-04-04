// Sureler 21-25: Enbiyâ, Hac, Mü'minûn, Nûr, Furkân — Anahtar Ayetler
// Elmalılı Hamdi Yazır Meali

import { QuranSurah, registerSurah } from './quranMeta';

// ===== 21. ENBİYÂ SURESİ =====
export const surah021: QuranSurah = {
  number: 21, nameArabic: 'الأنبياء', nameTurkish: 'Enbiyâ', nameEnglish: 'The Prophets',
  revelationType: 'Mekki', verseCount: 112, juz: [17],
  description: 'Peygamberlerin kıssaları, tevhid',
  verses: [
    { number: 30, arabic: 'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ', turkish: 'İnkâr edenler görmedi mi ki gökler ve yer bitişik idi, biz onları ayırdık ve her canlı şeyi sudan yarattık.', topics: ['yaratılış', 'su', 'bilim', 'big bang'] },
    { number: 35, arabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ وَنَبْلُوكُم بِالشَّرِّ وَالْخَيْرِ فِتْنَةً وَإِلَيْنَا تُرْجَعُونَ', turkish: 'Her nefis ölümü tadacaktır. Sizi sınamak için şer ile de hayır ile de imtihan ederiz. Ve hepiniz bize döndürüleceksiniz.', topics: ['ölüm', 'imtihan', 'hayır', 'şer'] },
    { number: 69, arabic: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ', turkish: '"Ey ateş! İbrahim\'e karşı serin ve selamet ol" dedik.', topics: ['ibrahim', 'mucize', 'ateş'] },
    { number: 83, arabic: 'وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ', turkish: 'Eyyub\'u da an. Hani Rabbine "Başıma dert geldi. Sen merhametlilerin en merhametlisisin" diye nida etmişti.', topics: ['eyyub', 'sabır', 'dua', 'merhamet'] },
    { number: 87, arabic: 'وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', turkish: 'Zünnûn\'u (Yunus) da an. Hani öfkelenerek gitmişti de kendisini sıkıştırmayacağımızı sanmıştı. Sonra karanlıklar içinde "Senden başka ilah yok, seni tenzih ederim, doğrusu ben zalimlerden oldum!" diye nida etti.', topics: ['yunus', 'tövbe', 'dua', 'tesbih'] },
    { number: 90, arabic: 'إِنَّهُمْ كَانُوا يُسَارِعُونَ فِي الْخَيْرَاتِ وَيَدْعُونَنَا رَغَبًا وَرَهَبًا وَكَانُوا لَنَا خَاشِعِينَ', turkish: 'Gerçekten onlar hayırlı işlere koşarlar, umarak ve korkarak bize dua ederler ve bize derin saygı duyarlardı.', topics: ['hayır', 'dua', 'huşu'] },
    { number: 107, arabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ', turkish: 'Seni ancak âlemlere rahmet olarak gönderdik.', topics: ['peygamber', 'rahmet', 'alemler'] },
  ]
};
registerSurah(surah021);

// ===== 22. HAC SURESİ =====
export const surah022: QuranSurah = {
  number: 22, nameArabic: 'الحج', nameTurkish: 'Hac', nameEnglish: 'The Pilgrimage',
  revelationType: 'Medeni', verseCount: 78, juz: [17],
  description: 'Hac ibadeti, kurban, cihad, kıyamet',
  verses: [
    { number: 1, arabic: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ', turkish: 'Ey insanlar! Rabbinizden korkun. Çünkü kıyametin sarsıntısı büyük bir şeydir.', topics: ['kıyamet', 'takva'] },
    { number: 5, arabic: 'يَا أَيُّهَا النَّاسُ إِن كُنتُمْ فِي رَيْبٍ مِّنَ الْبَعْثِ فَإِنَّا خَلَقْنَاكُم مِّن تُرَابٍ ثُمَّ مِن نُّطْفَةٍ ثُمَّ مِنْ عَلَقَةٍ ثُمَّ مِن مُّضْغَةٍ', turkish: 'Ey insanlar! Ölümden sonra dirilme hakkında şüphede iseniz, bilin ki biz sizi topraktan, sonra bir damla sudan, sonra bir alak\'tan, sonra bir çiğnem et parçasından yarattık.', topics: ['yaratılış', 'ahiret', 'embriyoloji'] },
    { number: 27, arabic: 'وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ', turkish: 'İnsanlar arasında haccı ilan et ki gerek yaya olarak, gerek uzak yollardan gelen yorgun develer üzerinde sana gelsinler.', topics: ['hac', 'ibadet'] },
    { number: 37, arabic: 'لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ', turkish: 'Onların etleri de kanları da Allah\'a ulaşmaz; fakat sizin takvanız O\'na ulaşır.', topics: ['kurban', 'takva', 'niyet'] },
    { number: 40, arabic: 'الَّذِينَ أُخْرِجُوا مِن دِيَارِهِم بِغَيْرِ حَقٍّ إِلَّا أَن يَقُولُوا رَبُّنَا اللَّهُ وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُم بِبَعْضٍ لَّهُدِّمَتْ صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا', turkish: 'Onlar haksız yere, sırf "Rabbimiz Allah\'tır" dedikleri için yurtlarından çıkarıldılar. Eğer Allah insanları birbirleriyle savmasaydı manastırlar, kiliseler, havralar ve mescitler yıkılırdı.', topics: ['ibadet yeri', 'din özgürlüğü', 'cihad'] },
    { number: 46, arabic: 'أَفَلَمْ يَسِيرُوا فِي الْأَرْضِ فَتَكُونَ لَهُمْ قُلُوبٌ يَعْقِلُونَ بِهَا أَوْ آذَانٌ يَسْمَعُونَ بِهَا فَإِنَّهَا لَا تَعْمَى الْأَبْصَارُ وَلَٰكِن تَعْمَى الْقُلُوبُ الَّتِي فِي الصُّدُورِ', turkish: 'Yeryüzünde gezip dolaşmadılar mı ki düşünecek kalpleri, işitecek kulakları olsun? Gerçekten gözler kör olmaz, fakat göğüslerdeki kalpler kör olur.', topics: ['tefekkür', 'kalp', 'körlük', 'basiret'] },
    { number: 77, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا وَاعْبُدُوا رَبَّكُمْ وَافْعَلُوا الْخَيْرَ لَعَلَّكُمْ تُفْلِحُونَ', turkish: 'Ey iman edenler! Rükû edin, secde edin, Rabbinize ibadet edin ve hayır işleyin ki kurtuluşa eresiniz.', topics: ['namaz', 'rüku', 'secde', 'hayır'] },
    { number: 78, arabic: 'وَجَاهِدُوا فِي اللَّهِ حَقَّ جِهَادِهِ هُوَ اجْتَبَاكُمْ وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ مِّلَّةَ أَبِيكُمْ إِبْرَاهِيمَ هُوَ سَمَّاكُمُ الْمُسْلِمِينَ', turkish: 'Allah uğrunda hakkıyla cihad edin. O sizi seçti ve dinde size hiçbir güçlük yüklemedi. Babanız İbrahim\'in dininde olduğu gibi. O size hem daha önce hem de bu Kur\'an\'da "Müslümanlar" adını verdi.', topics: ['cihad', 'kolaylık', 'ibrahim', 'müslüman'] },
  ]
};
registerSurah(surah022);

// ===== 23. MÜ'MİNÛN SURESİ =====
export const surah023: QuranSurah = {
  number: 23, nameArabic: 'المؤمنون', nameTurkish: 'Mü\'minûn', nameEnglish: 'The Believers',
  revelationType: 'Mekki', verseCount: 118, juz: [18],
  description: 'Müminlerin özellikleri, yaratılış, peygamber kıssaları',
  verses: [
    { number: 1, arabic: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ', turkish: 'Müminler gerçekten kurtuluşa ermiştir.', topics: ['iman', 'kurtuluş', 'mümin'] },
    { number: 2, arabic: 'الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ', turkish: 'Onlar namazlarında huşu içindedirler.', topics: ['namaz', 'huşu'] },
    { number: 3, arabic: 'وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ', turkish: 'Onlar boş ve faydasız şeylerden yüz çevirirler.', topics: ['boş söz', 'ahlak'] },
    { number: 4, arabic: 'وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ', turkish: 'Onlar zekâtı verirler.', topics: ['zekât'] },
    { number: 8, arabic: 'وَالَّذِينَ هُمْ لِأَمَانَاتِهِمْ وَعَهْدِهِمْ رَاعُونَ', turkish: 'Onlar emanetlerine ve ahitlerine riayet ederler.', topics: ['emanet', 'ahit', 'güvenilirlik'] },
    { number: 9, arabic: 'وَالَّذِينَ هُمْ عَلَىٰ صَلَوَاتِهِمْ يُحَافِظُونَ', turkish: 'Onlar namazlarına devam ederler.', topics: ['namaz', 'devamlılık'] },
    { number: 12, arabic: 'وَلَقَدْ خَلَقْنَا الْإِنسَانَ مِن سُلَالَةٍ مِّن طِينٍ', turkish: 'Andolsun biz insanı çamurdan bir süzüntüden yarattık.', topics: ['yaratılış', 'insan', 'toprak'] },
    { number: 13, arabic: 'ثُمَّ جَعَلْنَاهُ نُطْفَةً فِي قَرَارٍ مَّكِينٍ', turkish: 'Sonra onu sağlam bir karargâhta bir nutfe haline getirdik.', topics: ['yaratılış', 'embriyoloji'] },
    { number: 14, arabic: 'ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا ثُمَّ أَنشَأْنَاهُ خَلْقًا آخَرَ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ', turkish: 'Sonra nutfeyi alaka yaptık, alakayı mudga yaptık, mudgayı kemik yaptık, kemiklere et giydirdik. Sonra onu bambaşka bir yaratık yaptık. Yaratanların en güzeli olan Allah ne yücedir!', topics: ['yaratılış', 'embriyoloji', 'allah'] },
    { number: 52, arabic: 'وَإِنَّ هَٰذِهِ أُمَّتُكُمْ أُمَّةً وَاحِدَةً وَأَنَا رَبُّكُمْ فَاتَّقُونِ', turkish: 'İşte bu sizin ümmetiniz tek bir ümmettir ve ben de sizin Rabbinizim; öyleyse benden korkun.', topics: ['ümmet', 'birlik', 'takva'] },
    { number: 115, arabic: 'أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ', turkish: 'Sizi boş yere yarattığımızı ve bize döndürülmeyeceğinizi mi sandınız?', topics: ['yaratılış', 'ahiret', 'hikmet'] },
    { number: 116, arabic: 'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ لَا إِلَٰهَ إِلَّا هُوَ رَبُّ الْعَرْشِ الْكَرِيمِ', turkish: 'Hak Melik olan Allah yücedir. O\'ndan başka ilah yoktur. O yüce Arş\'ın Rabbidir.', topics: ['allah', 'tevhid', 'arş'] },
    { number: 118, arabic: 'وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ', turkish: '"Rabbim! Bağışla ve merhamet et. Sen merhametlilerin en hayırlısısın" de.', topics: ['dua', 'mağfiret', 'merhamet'] },
  ]
};
registerSurah(surah023);

// ===== 24. NÛR SURESİ =====
export const surah024: QuranSurah = {
  number: 24, nameArabic: 'النور', nameTurkish: 'Nûr', nameEnglish: 'The Light',
  revelationType: 'Medeni', verseCount: 64, juz: [18],
  description: 'Nur ayeti, tesettür, aile hukuku, iffet',
  verses: [
    { number: 2, arabic: 'الزَّانِيَةُ وَالزَّانِي فَاجْلِدُوا كُلَّ وَاحِدٍ مِّنْهُمَا مِائَةَ جَلْدَةٍ', turkish: 'Zina eden kadın ve zina eden erkeğin her birine yüz sopa vurun.', topics: ['zina', 'ceza', 'had'] },
    { number: 27, arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَدْخُلُوا بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّىٰ تَسْتَأْنِسُوا وَتُسَلِّمُوا عَلَىٰ أَهْلِهَا', turkish: 'Ey iman edenler! Kendi evlerinizden başka evlere izin almadan ve halkına selam vermeden girmeyin.', topics: ['edep', 'izin', 'selam', 'ev'] },
    { number: 30, arabic: 'قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ذَٰلِكَ أَزْكَىٰ لَهُمْ', turkish: 'Mümin erkeklere söyle gözlerini haramdan sakınsınlar ve iffetlerini korusunlar. Bu onlar için daha temizdir.', topics: ['tesettür', 'iffet', 'bakış'] },
    { number: 31, arabic: 'وَقُل لِّلْمُؤْمِنَاتِ يَغْضُضْنَ مِنْ أَبْصَارِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا', turkish: 'Mümin kadınlara da söyle gözlerini haramdan sakınsınlar, iffetlerini korusunlar. Görünen kısımları müstesna, ziynetlerini göstermesinler.', topics: ['tesettür', 'iffet', 'kadın'] },
    { number: 35, arabic: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ الْمِصْبَاحُ فِي زُجَاجَةٍ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ', turkish: 'Allah göklerin ve yerin nurudur. O\'nun nurunun misali, içinde çerağ bulunan bir kandillik gibidir. Çerağ bir sırça içindedir. Sırça sanki inci gibi parlayan bir yıldızdır.', topics: ['allah', 'nur', 'aydınlık'] },
    { number: 36, arabic: 'فِي بُيُوتٍ أَذِنَ اللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ يُسَبِّحُ لَهُ فِيهَا بِالْغُدُوِّ وَالْآصَالِ', turkish: 'O nur, Allah\'ın yükseltilmesine ve içlerinde adının anılmasına izin verdiği evlerde (mescitlerde)dir. Oralarda sabah akşam O\'nu tesbih eder.', topics: ['mescit', 'zikir', 'tesbih'] },
    { number: 37, arabic: 'رِجَالٌ لَّا تُلْهِيهِمْ تِجَارَةٌ وَلَا بَيْعٌ عَن ذِكْرِ اللَّهِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ يَخَافُونَ يَوْمًا تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ', turkish: 'Öyle erkekler ki ne ticaret ne de alışveriş onları Allah\'ı anmaktan, namazı kılmaktan ve zekâtı vermekten alıkoyamaz.', topics: ['zikir', 'namaz', 'zekât', 'ticaret'] },
    { number: 55, arabic: 'وَعَدَ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَعَمِلُوا الصَّالِحَاتِ لَيَسْتَخْلِفَنَّهُمْ فِي الْأَرْضِ', turkish: 'Allah içinizden iman edip salih amel işleyenlere, onlardan öncekileri yeryüzünde hâkim kıldığı gibi onları da yeryüzünde hâkim kılacağını vaad etti.', topics: ['iman', 'salih amel', 'halifelik', 'zafer'] },
  ]
};
registerSurah(surah024);

// ===== 25. FURKÂN SURESİ =====
export const surah025: QuranSurah = {
  number: 25, nameArabic: 'الفرقان', nameTurkish: 'Furkân', nameEnglish: 'The Criterion',
  revelationType: 'Mekki', verseCount: 77, juz: [18, 19],
  description: 'Hak ile bâtılı ayıran, Rahmân\'ın kulları',
  verses: [
    { number: 1, arabic: 'تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا', turkish: 'Âlemlere uyarıcı olsun diye kuluna Furkân\'ı indiren Allah yücedir.', topics: ['kuran', 'furkan'] },
    { number: 58, arabic: 'وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ وَسَبِّحْ بِحَمْدِهِ', turkish: 'Ölmeyen diri Allah\'a tevekkül et ve O\'nu hamd ile tesbih et.', topics: ['tevekkül', 'allah', 'tesbih'] },
    { number: 63, arabic: 'وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا', turkish: 'Rahmân\'ın kulları yeryüzünde vakar ve tevazu ile yürürler. Cahiller kendilerine laf attıklarında "Selâm!" derler.', topics: ['rahmân kulları', 'tevazu', 'ahlak', 'selam'] },
    { number: 67, arabic: 'وَالَّذِينَ إِذَا أَنفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا', turkish: 'Onlar harcadıklarında ne israf ederler ne de cimrilik ederler; ikisi arasında orta bir yol tutarlar.', topics: ['israf', 'cimrilik', 'denge', 'infak'] },
    { number: 68, arabic: 'وَالَّذِينَ لَا يَدْعُونَ مَعَ اللَّهِ إِلَٰهًا آخَرَ وَلَا يَقْتُلُونَ النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ وَلَا يَزْنُونَ', turkish: 'Onlar Allah ile beraber başka ilaha yalvarmazlar, Allah\'ın haram kıldığı cana haksız yere kıymazlar ve zina etmezler.', topics: ['tevhid', 'cinayet', 'zina'] },
    { number: 70, arabic: 'إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَٰئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ وَكَانَ اللَّهُ غَفُورًا رَّحِيمًا', turkish: 'Ancak tövbe edip iman eden ve salih amel işleyenler hariç. Allah onların kötülüklerini iyiliklere çevirir. Allah çok bağışlayıcı, çok merhamet edicidir.', topics: ['tövbe', 'mağfiret', 'iyilik'] },
    { number: 74, arabic: 'وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا', turkish: '"Rabbimiz! Bize eşlerimizden ve çocuklarımızdan göz aydınlığı bağışla ve bizi takva sahiplerine önder yap" derler.', topics: ['dua', 'aile', 'çocuk', 'takva'] },
    { number: 77, arabic: 'قُلْ مَا يَعْبَأُ بِكُمْ رَبِّي لَوْلَا دُعَاؤُكُمْ', turkish: 'De ki: "Duanız olmasa Rabbim size ne diye değer versin?"', topics: ['dua', 'değer'] },
  ]
};
registerSurah(surah025);
