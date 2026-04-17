// ═══════════════════════════════════════════════════════════════
// GÜNLÜK WİDGET VERİLERİ — Ayet, Hadis, Dua, Bilgi, Hicri Takvim
// ═══════════════════════════════════════════════════════════════

// ═══ HİCRİ TAKVİM HESAPLAMA ═══

const HIJRI_MONTHS = [
  'Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir',
  'Cemaziyelevvel', 'Cemaziyelahir', 'Receb', 'Şaban',
  'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce',
];

// Ay fazları emoji
const MOON_PHASES = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];

export function getHijriDate(date: Date = new Date()): { day: number; month: string; year: number; moonPhase: string } {
  // Yaklaşık Hicri takvim hesabı (Kuwaiti algoritması)
  const jd = Math.floor((date.getTime() / 86400000) + 2440587.5);
  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;

  // Ay fazı hesabı (basit)
  const synodicMonth = 29.53059;
  const knownNewMoon = new Date(2000, 0, 6, 18, 14).getTime();
  const daysSinceNew = (date.getTime() - knownNewMoon) / 86400000;
  const phase = ((daysSinceNew % synodicMonth) + synodicMonth) % synodicMonth;
  const phaseIdx = Math.floor((phase / synodicMonth) * 8) % 8;

  return {
    day,
    month: HIJRI_MONTHS[(month - 1) % 12] || 'Muharrem',
    year,
    moonPhase: MOON_PHASES[phaseIdx],
  };
}

// ═══ GÜNÜN AYETİ ═══

interface DailyVerse {
  surah: string;
  verse: number;
  text: string;
}

const DAILY_VERSES: DailyVerse[] = [
  { surah: 'Bakara', verse: 255, text: 'Allah, kendisinden başka hiçbir ilâh olmayandır. Diridir, kayyumdur. O\'nu ne bir uyuklama tutabilir, ne de bir uyku.' },
  { surah: 'Âl-i İmrân', verse: 185, text: 'Her canlı ölümü tadacaktır. Ve ancak kıyamet günü yaptıklarınızın karşılığı size tastamam verilecektir.' },
  { surah: 'Hûd', verse: 75, text: 'Çünkü İbrahim çok içli ve Allah\'a yönelen bir kimseydi.' },
  { surah: 'Yûnus', verse: 62, text: 'Bilesiniz ki Allah\'ın dostlarına korku yoktur ve onlar üzülmeyeceklerdir.' },
  { surah: 'Ra\'d', verse: 28, text: 'Bunlar, iman edenler ve kalpleri Allah\'ın zikriyle huzur bulanlardır. Bilesiniz ki kalpler ancak Allah\'ın zikriyle huzur bulur.' },
  { surah: 'İsrâ', verse: 82, text: 'Biz Kur\'an\'dan öyle bir şey indiriyoruz ki o, müminler için şifa ve rahmettir.' },
  { surah: 'Tâhâ', verse: 114, text: 'De ki: Rabbim! İlmimi artır.' },
  { surah: 'Haşr', verse: 22, text: 'O, kendisinden başka hiçbir ilâh olmayan Allah\'tır. Gaybı da, görünen âlemi de bilendir. O, Rahmân\'dır, Rahîm\'dir.' },
  { surah: 'Mülk', verse: 1, text: 'Mutlak hükümranlık elinde bulunan Allah, yücedir ve O\'nun her şeye gücü yeter.' },
  { surah: 'İnşirâh', verse: 5, text: 'Demek ki zorlukla beraber bir kolaylık vardır.' },
  { surah: 'Fâtiha', verse: 5, text: 'Ancak sana kulluk ederiz ve yalnız senden yardım dileriz.' },
  { surah: 'Bakara', verse: 286, text: 'Allah, bir kimseyi ancak gücünün yettiği şeyle yükümlü kılar.' },
  { surah: 'Nahl', verse: 97, text: 'Erkek veya kadın, mümin olarak kim iyi amel işlerse, onu mutlaka güzel bir hayatla yaşatırız.' },
  { surah: 'Zümer', verse: 53, text: 'De ki: Allah\'ın rahmetinden ümidinizi kesmeyin. Şüphesiz Allah, bütün günahları affeder.' },
  { surah: 'Ankebût', verse: 69, text: 'Bizim uğrumuzda cihad edenlere gelince, biz onlara yollarımızı göstereceğiz.' },
  { surah: 'Talâk', verse: 3, text: 'Kim Allah\'a tevekkül ederse, O kendisine yeter.' },
  { surah: 'Âl-i İmrân', verse: 139, text: 'Gevşemeyin, üzülmeyin! Eğer inanıyorsanız, üstün olan sizsiniz.' },
  { surah: 'Bakara', verse: 152, text: 'Öyleyse beni anın ki ben de sizi anayım. Bana şükredin, nankörlük etmeyin.' },
  { surah: 'Nûr', verse: 35, text: 'Allah, göklerin ve yerin nurudur.' },
  { surah: 'Mü\'minûn', verse: 115, text: 'Sizi sadece boş yere yarattığımızı ve bize döndürülmeyeceğinizi mi sandınız?' },
  { surah: 'Furkan', verse: 74, text: 'Rabbimiz! Eşlerimizi ve çocuklarımızı bize göz aydınlığı kıl.' },
  { surah: 'Şûrâ', verse: 19, text: 'Allah kullarına çok lütufkârdır.' },
  { surah: 'Hucurât', verse: 13, text: 'Allah katında en değerli olanınız, O\'na karşı gelmekten en çok sakınanınızdır.' },
  { surah: 'Mâide', verse: 8, text: 'Adaletli olun. Bu, Allah\'a karşı gelmekten sakınmaya daha yakındır.' },
  { surah: 'En\'âm', verse: 59, text: 'Gaybın anahtarları Allah\'ın yanındadır; onları O\'ndan başkası bilmez.' },
  { surah: 'İbrahim', verse: 7, text: 'Eğer şükrederseniz, elbette size nimetimi artırırım.' },
  { surah: 'Yâsîn', verse: 58, text: 'Çok merhametli olan Rabb\'den bir selam olarak "Selam" vardır.' },
  { surah: 'Rahman', verse: 13, text: 'O halde Rabbinizin hangi nimetlerini yalanlayabilirsiniz?' },
  { surah: 'Kalem', verse: 4, text: 'Ve sen elbette yüce bir ahlâk üzeresin.' },
  { surah: 'Asr', verse: 1, text: 'Asra yemin ederim ki insan gerçekten ziyan içindedir. Ancak iman edip iyi ameller işleyenler hariç.' },
  { surah: 'Duhâ', verse: 5, text: 'Rabbin sana verecek ve sen hoşnut olacaksın.' },
  { surah: 'Hadid', verse: 4, text: 'Nerede olursanız olun, O sizinle beraberdir. Allah yaptıklarınızı görür.' },
  { surah: 'Haşr', verse: 18, text: 'Ey iman edenler! Allah\'a karşı gelmekten sakının ve herkes yarın için ne hazırladığına baksın.' },
  { surah: 'Müzzemmil', verse: 8, text: 'Rabbinin adını an ve bütün varlığınla O\'na yönel.' },
  { surah: 'Tegâbün', verse: 16, text: 'Gücünüzün yettiği kadar Allah\'a karşı gelmekten sakının, dinleyin, itaat edin.' },
  { surah: 'Kehf', verse: 46, text: 'Mal ve oğullar, dünya hayatının süsüdür. Baki kalacak olan salih ameller ise sevapça daha hayırlıdır.' },
  { surah: 'A\'raf', verse: 199, text: 'Sen af yolunu tut, iyiliği emret, cahillerden yüz çevir.' },
  { surah: 'Nahl', verse: 125, text: 'Rabbinin yoluna hikmetle ve güzel öğütle çağır.' },
  { surah: 'Lokman', verse: 18, text: 'Küçümseyerek insanlardan yüz çevirme ve yeryüzünde böbürlenerek yürüme.' },
  { surah: 'Mü\'min', verse: 60, text: 'Rabbiniz dedi ki: Bana dua edin, size karşılık vereyim.' },
];

// ═══ GÜNÜN HADİSİ ═══

interface DailyHadith {
  text: string;
  source: string;
}

const DAILY_HADITHS: DailyHadith[] = [
  { text: 'Faziletlerin en üstünü, seninle akrabalık bağlarını kesenle ilişkini sürdürmen, sana vermeyene vermen, sana kötü söz söyleyeni bağışlamandır.', source: 'İbn Hanbel, III, 439' },
  { text: 'Kolaylaştırınız, zorlaştırmayınız. Müjdeleyiniz, nefret ettirmeyiniz.', source: 'Buhari, İlim, 11' },
  { text: 'Sizin en hayırlınız, ahlakı en güzel olanınızdır.', source: 'Buhari, Edeb, 39' },
  { text: 'Müslüman, dilinden ve elinden diğer Müslümanların güvende olduğu kimsedir.', source: 'Buhari, İman, 4' },
  { text: 'İnsanlara merhamet etmeyene Allah merhamet etmez.', source: 'Buhari, Edeb, 18' },
  { text: 'Güzel söz sadakadır.', source: 'Buhari, Edeb, 34' },
  { text: 'Allah temizdir, temizliği sever.', source: 'Tirmizi, Edeb, 41' },
  { text: 'İlim öğrenmek her Müslüman\'a farzdır.', source: 'İbn Mâce, Mukaddime, 17' },
  { text: 'Komşusu aç iken tok yatan bizden değildir.', source: 'Buhari, el-Edebü\'l-Müfred, 112' },
  { text: 'Cennet annelerin ayakları altındadır.', source: 'Nesâî, Cihad, 6' },
  { text: 'Kul, din kardeşinin yardımında olduğu müddetçe Allah da o kulun yardımındadır.', source: 'Müslim, Zikir, 38' },
  { text: 'İki nimet vardır ki insanların çoğu onların kıymetini bilmez: Sağlık ve boş vakit.', source: 'Buhari, Rikak, 1' },
  { text: 'Bir kimse Allah\'a ve ahiret gününe inanıyorsa, ya hayır söylesin ya da sussun.', source: 'Buhari, Edeb, 31' },
  { text: 'Bir kimse kendisi için istediğini mümin kardeşi için de istemedikçe, gerçekten iman etmiş olmaz.', source: 'Buhari, İman, 7' },
  { text: 'Dünya mümin için zindan, kafir için cennettir.', source: 'Müslim, Zühd, 1' },
  { text: 'Ameller niyetlere göredir.', source: 'Buhari, Bed\'ü\'l-Vahy, 1' },
  { text: 'Kıyamet günü insanların bana en yakın olanı, bana en çok salavat getirendir.', source: 'Tirmizi, Vitr, 21' },
  { text: 'Sabır, acı bir olay ile ilk karşılaşma anındadır.', source: 'Buhari, Cenâiz, 32' },
  { text: 'Sizden biriniz öfkelendiğinde ayakta ise otursun, oturuyorsa yatsın.', source: 'Ebu Davud, Edeb, 4' },
  { text: 'Kim Allah için tevazu gösterirse Allah onu yükseltir.', source: 'Müslim, Birr, 69' },
  { text: 'Güleryüzle kardeşini karşılaman da sadakadır.', source: 'Tirmizi, Birr, 36' },
  { text: 'Oruç bir kalkandır.', source: 'Buhari, Savm, 2' },
  { text: 'Tefekkür gibi ibadet yoktur.', source: 'Beyhaki, Şuab, 119' },
  { text: 'Her kim bir ağaç diker veya ekin ekerse, ondan bir kuş, insan veya hayvan yerse, bu onun için sadaka olur.', source: 'Buhari, Hars, 1' },
  { text: 'Allah sizin dış görünüşünüze ve mallarınıza bakmaz; kalplerinize ve amellerinize bakar.', source: 'Müslim, Birr, 34' },
  { text: 'İman yetmiş küsur şubedir. En üstünü La ilahe illallah demek, en aşağısı yoldan eziyet veren şeyi kaldırmaktır.', source: 'Müslim, İman, 58' },
  { text: 'Mümin mümine karşı, birbirini sımsıkı tutan bir bina gibidir.', source: 'Buhari, Salat, 88' },
  { text: 'Dua ibadetin özüdür.', source: 'Tirmizi, Daavat, 1' },
  { text: 'Allah bir kulu sevdiğinde Cebrail\'e milyarlara: Ben falanı seviyorum, sen de sev der.', source: 'Buhari, Edeb, 41' },
  { text: 'Hayâ imandandır.', source: 'Buhari, İman, 16' },
  { text: 'Her bid\'at dalalettir ve her dalalet ateştedir.', source: 'Müslim, Cuma, 43' },
  { text: 'Kuvvetli mümin, zayıf müminden Allah\'a daha sevimli ve daha hayırlıdır.', source: 'Müslim, Kader, 34' },
  { text: 'Kim bir kötülük görürse onu eliyle değiştirsin, gücü yetmezse diliyle, ona da gücü yetmezse kalbiyle buğz etsin.', source: 'Müslim, İman, 78' },
  { text: 'Sizden biriniz kendisi için sevdiğini kardeşi için de sevmedikçe iman etmiş olmaz.', source: 'Buhari, İman, 7' },
  { text: 'İnsanların en hayırlısı, insanlara en faydalı olandır.', source: 'Darükutnî, Sünen' },
  { text: 'Kıyamet günü kulun ilk hesaba çekileceği şey namazdır.', source: 'Tirmizi, Salât, 188' },
  { text: 'Cennet kapılarından biri olan Reyyan, oruçlulara mahsustur.', source: 'Buhari, Savm, 4' },
  { text: 'Öfkelendiğinde öfkesini yenen ve insanları affeden kişiyi Allah sever.', source: 'Âl-i İmrân, 134' },
  { text: 'Her Müslümanın diğer Müslüman üzerinde beş hakkı vardır: Selamına karşılık vermek, hastayı ziyaret, cenazesine katılmak, davetine gitmek, hapşırınca dua etmek.', source: 'Buhari, Cenâiz, 2' },
];

// ═══ GÜNÜN DUASI ═══

interface DailyDua {
  text: string;
  source: string;
}

const DAILY_DUAS: DailyDua[] = [
  { text: 'Allah\'ım! Günahımı, bilgisizliğimi, haddimi aşarak işlediklerimi ve benden daha iyi bildiğin bütün kusurlarımı bağışla!', source: 'Müslim, Zikir, 70' },
  { text: 'Allah\'ım! Acizlikten, tembellikten, korkaklıktan, düşkünlük derecesine varan ihtiyarlıktan ve cimrilikten sana sığınırım.', source: 'Buhari, Daavat, 38' },
  { text: 'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.', source: 'Bakara, 201' },
  { text: 'Allah\'ım! Faydasız ilimden, korkmayan kalpten, doymayan nefisten ve kabul olunmayan duadan sana sığınırım.', source: 'Müslim, Zikir, 73' },
  { text: 'Hasbiyallahu la ilahe illa hu, aleyhi tevekkeltü ve huve Rabbul Arşil Azîm.', source: 'Tevbe, 129' },
  { text: 'Allah\'ım! Kalbimi nifaktan, amelimi riyadan, dilimi yalandan, gözümü hıyanetten temizle!', source: 'Beyhaki, Daavat' },
  { text: 'Rabbimiz! Bizi doğru yola ilettikten sonra kalplerimizi eğriltme. Bize katından rahmet bağışla.', source: 'Âl-i İmrân, 8' },
  { text: 'La havle vela kuvvete illa billahil aliyyil azîm.', source: 'Buhari, Daavat, 50' },
  { text: 'Allah\'ım! İşlerimin sonunu hayırlı eyle, dünya zilletinden ve ahiret azabından koru.', source: 'İbn Hibban, 949' },
  { text: 'Sübhânallahi ve bihamdihi, Sübhânallahil Azîm.', source: 'Buhari, Daavat, 65' },
  { text: 'Allah\'ım! Senden hidayet, takva, iffet ve gönül zenginliği istiyorum.', source: 'Müslim, Zikir, 72' },
  { text: 'Rabbimiz! Bizi ve bizden önce iman etmiş olan kardeşlerimizi bağışla.', source: 'Haşr, 10' },
  { text: 'Allah\'ım! Senin rızanı ve cenneti istiyorum. Gazabından ve cehennemden sana sığınıyorum.', source: 'Ebu Davud, Salat, 367' },
  { text: 'Ya Hayyu ya Kayyûm! Rahmetinle yardımını istiyorum, halimi düzelt, beni göz açıp kapayıncaya kadar nefsime bırakma!', source: 'Hakim, Daavat, 1' },
  { text: 'Estağfirullahe\'l-azîm ellezî la ilahe illa huve\'l-Hayye\'l-Kayyûme ve etûbu ileyh.', source: 'Tirmizi, Daavat, 15' },
  { text: 'Allah\'ım! Beni bağışla, bana merhamet et, bana afiyet ver, beni rızıklandır.', source: 'Müslim, Zikir, 35' },
  { text: 'Allah\'ım! Kalpleri halden hale çeviren! Kalbimi dinin üzere sabit kıl.', source: 'Tirmizi, Kader, 7' },
  { text: 'Allah\'ım! İlmimi artır, kalbimi genişlet, işimi kolaylaştır.', source: 'Taha, 25-28' },
  { text: 'Allah\'ım! Rızan için çalışmayı, cennetini ummayı ve rahmetine kavuşmayı nasip et.', source: 'Ahmed, Müsned' },
  { text: 'Allah\'ım! Göğsüme nur, gözüme nur, kulağıma nur ver. Sağımdan, solumdan, üstümden, altımdan nur ver.', source: 'Buhari, Daavat, 9' },
];

// ═══ GÜNÜN BİLGİSİ ═══

interface DailyInfo {
  title: string;
  text: string;
}

const DAILY_INFOS: DailyInfo[] = [
  { title: 'Ölüm korkusuyla başa çıkma', text: 'Her sağlıklı canlı hayatını devam ettirme, canını koruma içgüdüsüyle yaratılmıştır. Bu içgüdünün bir getirisi olarak ise ölüm korkusuna sahiptir. Yani ölüm korkusu aslında her sağlıklı insanın içinde olan doğal bir duygudur.' },
  { title: 'İslam\'da ilim öğrenmenin önemi', text: 'Hz. Peygamber "İlim öğrenmek her Müslüman\'a farzdır" buyurmuştur. İlim farz-ı ayn ve farz-ı kifaye olarak ikiye ayrılır. Herkesin bilmesi gereken dini bilgiler farz-ı ayndır.' },
  { title: 'Sabır ve şükür dengesi', text: 'İslam\'da sabır ve şükür birbirini tamamlayan iki temel ahlaki erdemdir. Sıkıntıda sabır, nimette şükür müminin temel vasfıdır. Kur\'an "Sabredin, sabırda yarışın" (Âl-i İmrân, 200) buyurur.' },
  { title: 'Tevekkül nedir?', text: 'Tevekkül, sebeplere sarıldıktan sonra sonucu Allah\'a bırakmaktır. Hz. Peygamber: "Deveni bağla, sonra tevekkül et" buyurmuştur. Tevekkül, tembellik değil, güvendir.' },
  { title: 'İslam\'da komşu hakkı', text: 'Cebrail bana komşu hakkını o kadar tavsiye etti ki, komşuyu komşuya mirasçı kılacak sandım. (Buhari) İslam\'da komşu hakkı sadece Müslüman komşuyla sınırlı değildir.' },
  { title: 'Kur\'an\'da güzel ahlak', text: 'Allah, Hz. Peygamber\'i övdüğü ayette "Sen elbette yüce bir ahlak üzeresin" (Kalem, 4) buyurmuştur. Güzel ahlak, İslam\'ın özüdür ve mizan\'da en ağır basacak ameldir.' },
  { title: 'İslam\'da emanetin önemi', text: 'Emanet, İslam\'ın temel ahlaki ilkelerindendir. Kur\'an: "Allah size, emanetleri ehline vermenizi emreder" (Nisa, 58). Emanete hıyanet, münafıklık alametlerinden biridir.' },
  { title: 'Namaz neden önemli?', text: 'Namaz, kulun Allah\'a en yakın olduğu anı temsil eder. Hz. Peygamber: "Gözümün nuru namaz kılındı" buyurmuştur. Kıyamette ilk sorulacak amel namazdır.' },
  { title: 'İyilik ve kötülüğün karşılığı', text: 'İslam\'da her iyilik ve kötülük kayıt altındadır. Kim zerre kadar hayır işlerse onu görür, kim zerre kadar şer işlerse onu görür. (Zilzal, 7-8)' },
  { title: 'Tövbe kapısı', text: 'Allah\'ın tövbe kapısı güneş batıdan doğuncaya kadar açıktır. Hz. Peygamber: "Allah, gece günah işleyenin tövbesini kabul etmek için gündüz elini açar, gündüz günah işleyenin tövbesini kabul etmek için gece elini açar." (Müslim)' },
  { title: 'İslam\'da kardeşlik', text: 'Müminler ancak kardeştirler. (Hucurat, 10) İslam kardeşliği kan bağından öte, iman bağına dayanır. Bu kardeşlik; sevgi, yardımlaşma, affetme ve dua etmeyi kapsar.' },
  { title: 'Rızkın genişlemesi', text: 'Hz. Peygamber: "Kim rızkının genişlemesini ve ömrünün uzamasını istiyorsa akrabalarıyla ilişkisini sürdürsün" buyurmuştur. (Buhari)' },
  { title: 'İslam\'da zaman yönetimi', text: 'Kur\'an "Asra yemin ederim ki insan gerçekten ziyan içindedir" (Asr, 1-2) buyurarak zamanın kıymetine dikkat çeker. Hz. Peygamber: "İki nimet vardır ki insanların çoğu aldanmıştır: Sağlık ve boş vakit."' },
  { title: 'Sadaka ve infak', text: 'Sadaka malı eksiltmez. Allah\'ın rızası için verilen her şey sadakadır — güler yüz bile. "Mallarınızı Allah yolunda harcayın, kendi ellerinizle kendinizi tehlikeye atmayın." (Bakara, 195)' },
  { title: 'İstişare (danışma) kültürü', text: 'Kur\'an "Onların işleri aralarında istişare iledir" (Şura, 38) buyurur. Hz. Peygamber önemli kararlarını ashabıyla istişare ederek alırdı. İstişare, hem tevazunun hem de akılcılığın göstergesidir.' },
  { title: 'İslam\'da çevre koruma', text: 'Hz. Peygamber: "Kıyamet koparken bile elinde bir fidan varsa onu diksin" buyurmuştur. İslam, insanı yeryüzünün halifesi (emanetçisi) olarak tanımlar; doğayı tahrip etmek emanete hıyanettir.' },
  { title: 'Peygamberimizin güler yüzü', text: 'Hz. Peygamber insanlara hep güler yüzlüydü. Cerir bin Abdullah: "Müslüman olduğumdan beri beni gördüğünde mutlaka gülümserdi." Karşısındakine değer veren, samimi bir gülümseme sünnettir ve sadakadır.' },
  { title: 'İslam\'da yardımlaşma', text: 'Hashr Suresi 9. ayette Ensar\'ın fedakarlığı övülür: "Kendileri ihtiyaç içinde olsalar bile başkalarını kendilerine tercih ederler." (îsâr) Bu, İslam ahlakının en üstün örneklerinden biridir.' },
  { title: 'Gece namazının fazileti', text: 'Teheccüd (gece namazı), farzlardan sonra en faziletli namazdır. Hz. Peygamber: "Rabbimiz her gece dünya semasına iner ve \'Bana dua eden yok mu? Ona icabet edeyim\' buyurur." Gecenin son üçte biri dua vaktidir.' },
  { title: 'İslam\'da kadının değeri', text: 'İslam, kadına cahiliyede olmayan haklar vermiştir: Mülk edinme, miras alma, eğitim, nikahta rıza hakkı. Hz. Peygamber: "Kadınlara en iyi davranan, en hayırlınızdır." Hz. Hatice ilk Müslüman, Hz. Aişe en büyük alimelerdendir.' },
];

// ═══ GÜNLÜK İÇERİK SEÇİCİ ═══

function getDayIndex(date: Date, arrayLength: number): number {
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
  return dayOfYear % arrayLength;
}

export function getDailyVerse(date: Date = new Date()): DailyVerse {
  return DAILY_VERSES[getDayIndex(date, DAILY_VERSES.length)];
}

export function getDailyHadith(date: Date = new Date()): DailyHadith {
  return DAILY_HADITHS[getDayIndex(date, DAILY_HADITHS.length)];
}

export function getDailyDua(date: Date = new Date()): DailyDua {
  return DAILY_DUAS[getDayIndex(date, DAILY_DUAS.length)];
}

export function getDailyInfo(date: Date = new Date()): DailyInfo {
  return DAILY_INFOS[getDayIndex(date, DAILY_INFOS.length)];
}
