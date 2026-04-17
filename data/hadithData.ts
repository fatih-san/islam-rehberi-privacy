// Hadis-i Şerif Koleksiyonu — Kütüb-i Sitte ve diğer kaynaklar

export interface Hadith {
  id: number;
  source: string;
  narrator: string;
  category: string;
  arabic?: string;
  turkish: string;
  explanation?: string;
  keywords: string[];
}

export const hadithDatabase: Hadith[] = [
  // === İMAN ===
  { id: 1, source: 'Buhari', narrator: 'Hz. Ömer (r.a.)', category: 'İman',
    turkish: 'Ameller niyetlere göredir. Herkes niyet ettiği şeyi elde eder. Kimin hicreti Allah\'a ve Resulüne ise, onun hicreti Allah\'a ve Resulünedir. Kimin hicreti dünya menfaati veya evleneceği bir kadın için ise, onun hicreti de hicret ettiği şeyedir.',
    explanation: 'İslam\'da amellerin değeri niyete bağlıdır. Bu hadis İslam\'ın temel kurallarından biridir.',
    keywords: ['niyet', 'amel', 'hicret', 'ibadet', 'samimiyet', 'ihlas'] },
  { id: 2, source: 'Buhari, Muslim', narrator: 'Hz. Ömer (r.a.)', category: 'İman',
    turkish: 'İslam beş temel üzerine kurulmuştur: Allah\'tan başka ilah olmadığına ve Muhammed\'in Allah\'ın Resulü olduğuna şehadet etmek, namaz kılmak, zekat vermek, hacca gitmek ve Ramazan orucu tutmak.',
    explanation: 'İslam\'ın beş şartı: Kelime-i şehadet, namaz, zekat, hac ve oruç.',
    keywords: ['islam', 'beş şart', 'namaz', 'zekat', 'hac', 'oruç', 'şehadet', 'iman', 'şartları'] },
  { id: 3, source: 'Buhari, Muslim', narrator: 'Hz. Ömer (r.a.)', category: 'İman',
    turkish: 'İman; Allah\'a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe, kadere (hayrına ve şerrine) inanmaktır.',
    explanation: 'İmanın altı şartı bu hadiste açıklanmıştır.',
    keywords: ['iman', 'altı şart', 'allah', 'melek', 'kitap', 'peygamber', 'ahiret', 'kader', 'şartları'] },
  { id: 4, source: 'Muslim', narrator: 'Hz. Ömer (r.a.)', category: 'İman',
    turkish: 'İhsan, Allah\'ı görüyormuş gibi ibadet etmendir. Her ne kadar sen O\'nu göremiyorsan da, O seni görmektedir.',
    keywords: ['ihsan', 'ibadet', 'takva', 'kulluk', 'allah'] },
  { id: 5, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'İman',
    turkish: 'İman yetmiş küsur şubedir. En üstünü "La ilahe illallah" demek, en aşağısı ise yoldan eziyet veren şeyleri kaldırmaktır. Haya da imanın bir şubesidir.',
    keywords: ['iman', 'şube', 'haya', 'kelime-i tevhid', 'edep'] },
  // === İBADET ===
  { id: 6, source: 'Buhari, Muslim', narrator: 'Abdullah ibn Ömer (r.a.)', category: 'İbadet',
    turkish: 'İslam beş şey üzerine bina edilmiştir: Allah\'tan başka ilah olmadığına ve Muhammed\'in Allah\'ın kulu ve Resulü olduğuna şehadet etmek, namazı dosdoğru kılmak, zekatı vermek, Beytullah\'ı haccetmek ve Ramazan orucunu tutmak.',
    keywords: ['namaz', 'zekat', 'hac', 'oruç', 'şehadet', 'ibadet'] },
  { id: 7, source: 'Buhari', narrator: 'Ebu Hureyre (r.a.)', category: 'İbadet',
    turkish: 'Kim Ramazan ayında inanarak ve sevabını Allah\'tan bekleyerek oruç tutarsa, geçmiş günahları bağışlanır.',
    keywords: ['ramazan', 'oruç', 'bağışlanma', 'günah', 'sevap'] },
  { id: 8, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'İbadet',
    turkish: 'Beş vakit namaz, iki cuma arasındaki günahlar, iki Ramazan arasındaki günahlar için kefaret olur; büyük günahlardan kaçınıldığı takdirde.',
    keywords: ['namaz', 'cuma', 'ramazan', 'kefaret', 'günah', 'bağışlanma'] },
  { id: 9, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'İbadet',
    turkish: 'Kim Kadir gecesinde inanarak ve sevabını Allah\'tan bekleyerek namaz kılar (ibadet eder) ise, geçmiş günahları bağışlanır.',
    keywords: ['kadir gecesi', 'namaz', 'ibadet', 'bağışlanma', 'ramazan'] },
  { id: 10, source: 'Buhari', narrator: 'Ebu Hureyre (r.a.)', category: 'İbadet',
    turkish: 'Allah (c.c.) buyurdu: "Oruç benim içindir ve onun mükafatını ben veririm." Oruçlunun ağız kokusu, Allah katında misk kokusundan daha güzeldir.',
    keywords: ['oruç', 'mükafat', 'allah', 'sevap'] },
  // === AHLAK ===
  { id: 11, source: 'Buhari, Muslim', narrator: 'Enes bin Malik (r.a.)', category: 'Ahlak',
    turkish: 'Sizden biriniz kendisi için istediğini mümin kardeşi için de istemedikçe gerçek anlamda iman etmiş olmaz.',
    explanation: 'İslam\'da kardeşlik ve empati en önemli ahlaki değerlerdendir.',
    keywords: ['kardeşlik', 'empati', 'iman', 'ahlak', 'mümin', 'sevgi'] },
  { id: 12, source: 'Buhari', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Mümin (insanlara) ülfet eden ve kendisiyle ülfet edilen kimsedir. Ülfet etmeyen ve kendisiyle ülfet edilmeyen kimsede hayır yoktur.',
    keywords: ['ülfet', 'dostluk', 'toplum', 'uyum', 'ahlak'] },
  { id: 13, source: 'Tirmizi', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Müminlerin en kamil imanlısı, ahlakı en güzel olanıdır. En hayırlınız eşlerine karşı en hayırlı olanınızdır.',
    keywords: ['ahlak', 'iman', 'eş', 'aile', 'güzel ahlak', 'evlilik'] },
  { id: 14, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Kim Allah\'a ve ahiret gününe inanıyorsa, komşusuna eziyet etmesin. Kim Allah\'a ve ahiret gününe inanıyorsa, misafirine ikram etsin. Kim Allah\'a ve ahiret gününe inanıyorsa, ya hayır söylesin ya da sussun.',
    keywords: ['komşu', 'misafir', 'söz', 'hayır', 'ahlak', 'edep', 'susmak'] },
  { id: 15, source: 'Tirmizi', narrator: 'Ebu Zerr (r.a.)', category: 'Ahlak',
    turkish: 'Nerede olursan ol Allah\'tan kork. Kötülüğün arkasından iyilik yap ki o kötülüğü silsin. İnsanlara güzel ahlakla muamele et.',
    keywords: ['takva', 'iyilik', 'güzel ahlak', 'tövbe', 'edep', 'muamele'] },
  { id: 16, source: 'Buhari', narrator: 'Abdullah ibn Amr (r.a.)', category: 'Ahlak',
    turkish: 'Müslüman, elinden ve dilinden diğer Müslümanların güvende olduğu kimsedir.',
    keywords: ['müslüman', 'güven', 'dil', 'el', 'zarar', 'emniyet'] },
  { id: 17, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Kuvvetli olan, güreşte yenen değildir. Gerçek kuvvetli, öfke anında nefsine hakim olan kimsedir.',
    keywords: ['öfke', 'sabır', 'nefis', 'kuvvet', 'kontrol', 'sabır'] },
  // === DUA VE ZİKİR ===
  { id: 18, source: 'Tirmizi', narrator: 'Hz. Aişe (r.a.)', category: 'Dua',
    turkish: 'En faziletli dua: "Allahümme inneke afüvvün kerîmün tuhibbül afve fa\'fu annî" (Allah\'ım! Sen affedicisin, kerimsin, affetmeyi seversin, beni de affet).',
    explanation: 'Kadir gecesinde okunması tavsiye edilen dua.',
    keywords: ['dua', 'af', 'bağışlanma', 'kadir gecesi', 'tövbe'] },
  { id: 19, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Dua',
    turkish: 'Sübhanallahi ve bihamdihi (Allah\'ı hamd ile tesbih ederim) diyen kimsenin, deniz köpüğü kadar bile olsa günahları bağışlanır.',
    keywords: ['tesbih', 'zikir', 'sübhanallah', 'bağışlanma'] },
  { id: 20, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Dua',
    turkish: 'Dua ibadetin özüdür. Rabbiniz buyurdu ki: Bana dua edin, size icabet edeyim.',
    keywords: ['dua', 'ibadet', 'allah', 'icabet', 'yalvarma'] },
  { id: 21, source: 'Tirmizi', narrator: 'Enes bin Malik (r.a.)', category: 'Dua',
    turkish: 'Peygamberimiz en çok şu duayı yapardı: "Rabbena atina fiddünya haseneten ve fil ahireti haseneten ve kına azabennar" (Rabbimiz! Bize dünyada iyilik, ahirette iyilik ver ve bizi ateş azabından koru).',
    keywords: ['dua', 'rabbena', 'dünya', 'ahiret', 'ateş', 'koruma'] },
  { id: 22, source: 'Buhari', narrator: 'Ebu Musa el-Eşari (r.a.)', category: 'Dua',
    turkish: 'Rabbini zikreden ile zikretmeyenin misali, diri ile ölünün misali gibidir.',
    keywords: ['zikir', 'allah', 'anma', 'kalp', 'diri', 'ölü'] },
  // === İLİM VE HİKMET ===
  { id: 23, source: 'Tirmizi', narrator: 'Ebu Hureyre (r.a.)', category: 'İlim',
    turkish: 'Kim ilim öğrenmek için bir yola girerse, Allah ona cennete giden yolu kolaylaştırır.',
    keywords: ['ilim', 'öğrenmek', 'cennet', 'yol', 'eğitim', 'bilgi'] },
  { id: 24, source: 'İbn Mace', narrator: 'Enes bin Malik (r.a.)', category: 'İlim',
    turkish: 'İlim öğrenmek her Müslüman\'a farzdır.',
    keywords: ['ilim', 'farz', 'öğrenmek', 'müslüman', 'eğitim'] },
  { id: 25, source: 'Tirmizi', narrator: 'Ebu Ümame (r.a.)', category: 'İlim',
    turkish: 'Alimin abide üstünlüğü, benim sizin en aşağınıza olan üstünlüğüm gibidir.',
    keywords: ['alim', 'abid', 'ilim', 'ibadet', 'fazilet'] },
  { id: 26, source: 'Buhari', narrator: 'Muaviye (r.a.)', category: 'İlim',
    turkish: 'Allah kimin iyiliğini dilerse, onu dinde fakih (anlayışlı) kılar.',
    keywords: ['fıkıh', 'din', 'anlayış', 'ilim', 'hayır'] },
  // === AİLE VE TOPLUM ===
  { id: 27, source: 'Buhari, Muslim', narrator: 'Abdullah ibn Ömer (r.a.)', category: 'Aile',
    turkish: 'Hepiniz çobansınız ve hepiniz sürünüzden mesulsünüz. Devlet başkanı çobandır ve halkından mesuldür. Erkek ailesinin çobanıdır ve ailesinden mesuldür. Kadın eşinin evinin çobanıdır ve mesuldür.',
    keywords: ['sorumluluk', 'aile', 'çoban', 'lider', 'devlet', 'mesuliyet'] },
  { id: 28, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Aile',
    turkish: 'Kadınlara hayırla, iyilikle davranmanızı tavsiye ederim.',
    keywords: ['kadın', 'iyilik', 'davranış', 'hak', 'aile'] },
  { id: 29, source: 'Tirmizi', narrator: 'Hz. Aişe (r.a.)', category: 'Aile',
    turkish: 'Sizin en hayırlınız ailesine en hayırlı olanınızdır. Ben de aileme en hayırlı olanınızım.',
    keywords: ['aile', 'hayırlı', 'eş', 'evlilik'] },
  // === SABIR VE TEVEKKÜL ===
  { id: 30, source: 'Buhari, Muslim', narrator: 'Ebu Yahya Suheyb (r.a.)', category: 'Sabır',
    turkish: 'Müminin durumu ne hoştur! Her hali kendisi için hayırlıdır. Bu durum müminden başkası için geçerli değildir. Başına güzel bir iş gelse şükreder, bu onun için hayırlı olur. Sıkıntılı bir iş gelse sabreder, bu da onun için hayırlı olur.',
    keywords: ['sabır', 'şükür', 'mümin', 'sıkıntı', 'hayır', 'tevekkül'] },
  { id: 31, source: 'Tirmizi', narrator: 'Enes bin Malik (r.a.)', category: 'Sabır',
    turkish: 'Allah bir kulunu sevdiğinde onu imtihan eder. Sabreden sabrın mükafatına kavuşur, sabretmeyen de pişmanlık duyar.',
    keywords: ['imtihan', 'sabır', 'sevgi', 'allah', 'mükafat'] },
  { id: 32, source: 'Tirmizi', narrator: 'Ömer bin Hattab (r.a.)', category: 'Sabır',
    turkish: 'Allah\'a hakkıyla tevekkül etseydiniz, kuşları rızıklandırdığı gibi sizi de rızıklandırırdı. Kuşlar sabah aç çıkar, akşam tok dönerler.',
    keywords: ['tevekkül', 'rızık', 'güven', 'allah', 'kuş'] },
  // === ADALET VE MERHAMET ===
  { id: 33, source: 'Muslim', narrator: 'Ebu Zerr (r.a.)', category: 'Adalet',
    turkish: 'Allah (c.c.) buyurdu: "Ey kullarım! Ben zulmü kendime haram kıldım, onu sizin aranızda da haram kıldım. Birbirinize zulmetmeyin."',
    explanation: 'Kudsi hadis – Allah\'ın doğrudan sözü.',
    keywords: ['zulüm', 'adalet', 'haram', 'kudsi hadis', 'allah', 'hak'] },
  { id: 34, source: 'Buhari, Muslim', narrator: 'Abdullah ibn Ömer (r.a.)', category: 'Merhamet',
    turkish: 'Merhamet edenlere Rahman (olan Allah) merhamet eder. Yeryüzündekilere merhamet edin ki göktekiler de size merhamet etsin.',
    keywords: ['merhamet', 'rahman', 'şefkat', 'iyilik'] },
  { id: 35, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Merhamet',
    turkish: 'Allah, rahmetini yüz parçaya ayırdı. Doksan dokuz parçasını kendi yanında tuttu, bir parçasını yeryüzüne indirdi. İşte o bir parça rahmet sebebiyle yaratıklar birbirine merhamet eder.',
    keywords: ['rahmet', 'merhamet', 'allah', 'sevgi', 'şefkat'] },
  // === HELAL VE HARAM ===
  { id: 36, source: 'Buhari, Muslim', narrator: 'Numan bin Beşir (r.a.)', category: 'Helal-Haram',
    turkish: 'Helal bellidir, haram da bellidir. İkisi arasında şüpheli şeyler vardır. Kim şüpheli şeylerden kaçınırsa dinini ve namusunu korumuş olur. Kim şüpheli şeylere düşerse harama düşer.',
    keywords: ['helal', 'haram', 'şüpheli', 'korunma', 'din', 'takva'] },
  { id: 37, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Helal-Haram',
    turkish: 'Allah Teala temizdir, ancak temiz olanı kabul eder. Allah peygamberlerine emrettiği şeyi müminlere de emretmiştir: "Ey Peygamberler! Temiz olan şeylerden yiyin ve salih amel işleyin."',
    keywords: ['helal', 'temiz', 'gıda', 'yiyecek', 'salih amel'] },
  // === DÜNYA VE AHİRET ===
  { id: 38, source: 'Buhari, Muslim', narrator: 'Abdullah ibn Ömer (r.a.)', category: 'Dünya',
    turkish: 'Dünyada bir garip veya yolcu gibi ol.',
    keywords: ['dünya', 'zühd', 'garip', 'yolcu', 'ahiret'] },
  { id: 39, source: 'Tirmizi', narrator: 'Ebu Hureyre (r.a.)', category: 'Dünya',
    turkish: 'Dünya müminin zindanı, kafirin cennetidir.',
    keywords: ['dünya', 'mümin', 'kafir', 'ahiret', 'cennet'] },
  { id: 40, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahiret',
    turkish: 'Kıyamet gününde insanların Allah\'a en yakın olanı ve O\'nun şefaatine en çok layık olanı, bana en çok salavat getirendir.',
    keywords: ['salavat', 'kıyamet', 'şefaat', 'peygamber'] },
  // === SOSYAL HAYAT ===
  { id: 41, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Toplum',
    turkish: 'Müslümanın Müslüman üzerinde beş hakkı vardır: Selamını almak, hasta ziyareti, cenazesine katılmak, davetine icabet etmek, aksırana \"yerhamükallah\" demek.',
    keywords: ['müslüman', 'hak', 'selam', 'hasta', 'cenaze', 'davet'] },
  { id: 42, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Toplum',
    turkish: 'Ey insanlar! Selamı yayın, yemek yedirin, akrabalık bağlarını gözetin, insanlar uyurken namaz kılın; selametle cennete girersiniz.',
    keywords: ['selam', 'yemek', 'akraba', 'namaz', 'cennet'] },
  { id: 43, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Toplum',
    turkish: 'Birbirinize haset etmeyin, birbirinize buğz etmeyin, birbirinize sırt çevirmeyin. Ey Allah\'ın kulları, kardeş olun! Bir Müslümanın, din kardeşine üç günden fazla küs durması helal değildir.',
    keywords: ['haset', 'buğz', 'kardeşlik', 'küslük', 'barış'] },
  // === PEYGAMBER SEVGİSİ VE SÜNNET ===
  { id: 44, source: 'Buhari', narrator: 'Enes bin Malik (r.a.)', category: 'Peygamber',
    turkish: 'Sizden biriniz, ben ona anasından, babasından, çocuklarından ve bütün insanlardan daha sevimli olmadıkça gerçek anlamda iman etmiş olmaz.',
    keywords: ['peygamber', 'sevgi', 'iman', 'muhabbet'] },
  { id: 45, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Peygamber',
    turkish: 'Bana bir kere salavat getirene Allah on kere rahmet eder.',
    keywords: ['salavat', 'rahmet', 'peygamber', 'sevap'] },
  // === TÖVBE VE BAĞIŞLANMA ===
  { id: 46, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Tövbe',
    turkish: 'Allah\'a yemin ederim ki ben günde yetmiş defadan fazla Allah\'tan bağışlanma diler ve tövbe ederim.',
    keywords: ['tövbe', 'istiğfar', 'bağışlanma', 'peygamber'] },
  { id: 47, source: 'Tirmizi', narrator: 'Enes bin Malik (r.a.)', category: 'Tövbe',
    turkish: 'Her Ademoğlu hata eder. Hata edenlerin en hayırlısı tövbe edenlerdir.',
    keywords: ['hata', 'tövbe', 'günah', 'bağışlanma'] },
  // === CENNET VE CEHENNEM ===
  { id: 48, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Cennet',
    turkish: 'Allah Teala buyurdu: "Ben salih kullarım için hiçbir gözün görmediği, hiçbir kulağın işitmediği ve hiçbir insanın kalbine gelmeyen nimetler hazırladım."',
    keywords: ['cennet', 'nimet', 'ahiret', 'kudsi hadis', 'mükafat'] },
  { id: 49, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Cennet',
    turkish: 'Cennet, nefsin hoşuna gitmeyen şeylerle; cehennem ise şehvetlerle kuşatılmıştır.',
    keywords: ['cennet', 'cehennem', 'nefis', 'şehvet', 'imtihan'] },
  // === İŞ VE TİCARET ===
  { id: 50, source: 'Beyhaki', narrator: 'Hz. Aişe (r.a.)', category: 'Çalışma',
    turkish: 'Allah, işini güzel yapan kişiyi sever.',
    keywords: ['iş', 'çalışma', 'güzellik', 'itkan', 'meslek'] },
  { id: 51, source: 'Buhari', narrator: 'Mikdam bin Ma\'dikerib (r.a.)', category: 'Çalışma',
    turkish: 'Hiç kimse kendi elinin emeğinden daha hayırlı bir yemek yememiştir. Allah\'ın peygamberi Davud (a.s.) da kendi elinin emeğiyle geçinirdi.',
    keywords: ['çalışma', 'emek', 'rızık', 'helal', 'kazanç'] },
  // === SAĞLIK VE BEDEN ===
  { id: 52, source: 'Tirmizi', narrator: 'Abdullah ibn Abbas (r.a.)', category: 'Sağlık',
    turkish: 'İki nimet vardır ki insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.',
    keywords: ['sağlık', 'vakit', 'nimet', 'aldanma', 'zaman'] },
  { id: 53, source: 'Tirmizi', narrator: 'Mikdam bin Ma\'dikerib (r.a.)', category: 'Sağlık',
    turkish: 'Ademoğlu midesinden daha kötü bir kap doldurmamıştır. İnsanoğluna belini doğrultacak birkaç lokma yeter.',
    keywords: ['yemek', 'mide', 'sağlık', 'israf', 'ölçü'] },
  // === NAMAZ ===
  { id: 54, source: 'Muslim', narrator: 'Cabir (r.a.)', category: 'Namaz',
    turkish: 'Kişi ile şirk ve küfür arasındaki fark namazı terk etmektir.',
    keywords: ['namaz', 'terk', 'şirk', 'küfür', 'farz'] },
  { id: 55, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Namaz',
    turkish: 'Sizden birinizin kapısının önünde bir ırmak olsa da günde beş defa o ırmakta yıkansa, kirinden bir şey kalır mı? İşte beş vakit namaz da böyledir. Allah onlarla günahları siler.',
    keywords: ['namaz', 'beş vakit', 'günah', 'temizlik', 'bağışlanma'] },
  // === ZEKAT VE SADAKA ===
  { id: 56, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Sadaka',
    turkish: 'Sadaka malı eksiltmez. Kul affettikçe Allah onun izzetini artırır. Allah için alçak gönüllü olanı Allah yükseltir.',
    keywords: ['sadaka', 'mal', 'af', 'tevazu', 'zenginlik'] },
  { id: 57, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Sadaka',
    turkish: 'Kim helal kazancından bir hurma kadar bile sadaka verirse — ki Allah ancak helal olanı kabul eder — Allah onu sağ eliyle alır ve sahibi için büyütür.',
    keywords: ['sadaka', 'helal', 'hurma', 'allah', 'kabul'] },
  // === ZÜHD VE KANAAT ===
  { id: 58, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Zühd',
    turkish: 'Zenginlik mal çokluğu ile değildir. Asıl zenginlik gönül zenginliğidir.',
    keywords: ['zenginlik', 'kanaat', 'gönül', 'mal', 'hırs'] },
  { id: 59, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Zühd',
    turkish: 'Senden yukarıya değil, aşağıya bak. Bu, Allah\'ın nimetini küçümsememeniz için daha uygundur.',
    keywords: ['kanaat', 'şükür', 'nimet', 'haset'] },
  // === ZAMAN VE ÖLÜM ===
  { id: 60, source: 'Buhari', narrator: 'Abdullah ibn Ömer (r.a.)', category: 'Ölüm',
    turkish: 'Akşama ulaştığında sabahı bekleme, sabaha ulaştığında akşamı bekleme. Sağlığından hastalığın için, hayatından ölümün için azık al.',
    keywords: ['ölüm', 'zaman', 'hazırlık', 'ahiret', 'sağlık'] },

  // ══════════════════════════════════════
  // İLİM VE HİKMET
  // ══════════════════════════════════════
  { id: 61, source: 'Tirmizi, İbn Mace', narrator: 'Enes bin Mâlik (r.a.)', category: 'İlim',
    turkish: 'İlim öğrenmek her Müslüman üzerine farzdır.',
    keywords: ['ilim', 'öğrenme', 'farz', 'bilgi', 'eğitim'] },
  { id: 62, source: 'Tirmizi, Ebu Davud', narrator: 'Ebu Derda (r.a.)', category: 'İlim',
    turkish: 'Kim ilim öğrenmek için bir yola girerse, Allah ona cennetin yolunu kolaylaştırır. Melekler ilim talibinden razı olarak onun için kanatlarını serer. Göklerde ve yerde olanlar, hatta sudaki balıklar bile alim için bağışlanma diler. Alimin abide üstünlüğü, dolunayın yıldızlara üstünlüğü gibidir. Alimler peygamberlerin varisleridir.',
    keywords: ['ilim', 'alim', 'cennet', 'melek', 'varis', 'öğrenme'] },
  { id: 63, source: 'İbn Mace', narrator: 'Ebu Hureyre (r.a.)', category: 'İlim',
    turkish: 'Hz. Peygamber (s.a.v.) şöyle dua ederdi: "Allah\'ım! Fayda vermeyen ilimden, huşu duymayan kalpten, doymayan nefisten ve kabul olunmayan duadan sana sığınırım."',
    keywords: ['ilim', 'fayda', 'huşu', 'kalp', 'dua', 'sığınma'] },

  // ══════════════════════════════════════
  // AHLAK VE MUÂŞERET
  // ══════════════════════════════════════
  { id: 64, source: 'Tirmizi', narrator: 'Ebu Derda (r.a.)', category: 'Ahlak',
    turkish: 'Kıyamet günü müminin mizanında güzel ahlaktan daha ağır bir şey yoktur. Allah, çirkin sözlü ve kaba kişiyi sevmez.',
    keywords: ['ahlak', 'güzel', 'mizan', 'kıyamet', 'ağır'] },
  { id: 65, source: 'Tirmizi', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Müminlerin iman bakımından en olgunu, ahlakı en güzel olanıdır. En hayırlınız, kadınlarına karşı en iyi davrananıdır.',
    keywords: ['iman', 'ahlak', 'kadın', 'eş', 'hayırlı'] },
  { id: 66, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Müslüman Müslümanın kardeşidir. Ona zulmetmez, onu (düşmanına) teslim etmez. Kim kardeşinin ihtiyacını giderirse, Allah da onun ihtiyacını giderir. Kim Müslümandan bir sıkıntıyı giderirse, Allah da kıyamet günü onun sıkıntılarından birini giderir. Kim bir Müslümanın ayıbını örterse, Allah da kıyamet günü onun ayıbını örter.',
    keywords: ['kardeşlik', 'yardım', 'sıkıntı', 'örtme', 'müslüman'] },
  { id: 67, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Ahlak',
    turkish: 'Birbirinizi kıskanmayın, birbirinize kin tutmayın, birbirinize sırt çevirmeyin. Ey Allah\'ın kulları, kardeş olun! Bir Müslümanın kardeşini üç günden fazla terk etmesi helal değildir.',
    keywords: ['kıskançlık', 'kin', 'kardeşlik', 'küs', 'barış'] },

  // ══════════════════════════════════════
  // ANNE-BABA VE AİLE
  // ══════════════════════════════════════
  { id: 68, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Aile',
    turkish: 'Bir adam Hz. Peygamber\'e geldi: "İnsanlardan güzel davranmama en layık olan kimdir?" Hz. Peygamber: "Annen." Adam: "Sonra kim?" Hz. Peygamber: "Annen." Adam: "Sonra kim?" Hz. Peygamber: "Annen." Adam: "Sonra kim?" Hz. Peygamber: "Baban."',
    keywords: ['anne', 'baba', 'aile', 'hak', 'güzel davranış'] },
  { id: 69, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Aile',
    turkish: 'Burnu yere sürtülsün! Burnu yere sürtülsün! Burnu yere sürtülsün! "Kimin ya Rasulallah?" dediler. Buyurdu ki: "Anne-babasına veya ikisinden birine yaşlılıklarında yetişip de cennete giremeyen kimsenin."',
    keywords: ['anne', 'baba', 'yaşlılık', 'cennet', 'hizmet'] },

  // ══════════════════════════════════════
  // DUA VE ZİKİR
  // ══════════════════════════════════════
  { id: 70, source: 'Tirmizi', narrator: 'Numan bin Beşir (r.a.)', category: 'Dua',
    turkish: 'Dua ibadetin ta kendisidir.',
    keywords: ['dua', 'ibadet', 'Allah', 'istek'] },
  { id: 71, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Dua',
    turkish: 'Kulun Rabbine en yakın olduğu an secdededir. Secdede çokça dua edin.',
    keywords: ['secde', 'dua', 'yakınlık', 'namaz', 'Rab'] },
  { id: 72, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Zikir',
    turkish: 'İki kelime vardır ki dilde hafif, mizanda ağır, Rahmana sevimlidir: Sübhanallahi ve bihamdihi, Sübhanallahil azim.',
    keywords: ['zikir', 'tesbih', 'sübhanallah', 'mizan', 'dil'] },

  // ══════════════════════════════════════
  // KOMŞULUK VE TOPLUM
  // ══════════════════════════════════════
  { id: 73, source: 'Buhari, Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Toplum',
    turkish: 'Allah\'a ve ahiret gününe iman eden kimse komşusuna eziyet etmesin. Allah\'a ve ahiret gününe iman eden kimse misafirine ikram etsin. Allah\'a ve ahiret gününe iman eden kimse ya hayır söylesin ya da sussun.',
    keywords: ['komşu', 'misafir', 'hayır', 'susan', 'iman', 'eziyet'] },
  { id: 74, source: 'Muslim', narrator: 'Ebu Hureyre (r.a.)', category: 'Toplum',
    turkish: 'Yolda eziyet veren bir şeyi kaldırmak imandan bir şubedir.',
    keywords: ['yol', 'eziyet', 'iman', 'şube', 'temizlik'] },
  { id: 75, source: 'Buhari', narrator: 'Ebu Musa (r.a.)', category: 'Toplum',
    turkish: 'İyi arkadaş ile kötü arkadaşın misali; misk taşıyan ile körük çeken gibidir. Misk taşıyan ya sana ikram eder veya sen ondan alırsın veya ondan güzel koku duyarsın. Körük üfleyen ise ya elbiseni yakar ya da ondan kötü koku duyarsın.',
    keywords: ['arkadaş', 'dost', 'misk', 'körük', 'iyi', 'kötü'] },
];


// Hadis arama fonksiyonu — kelime bazlı akıllı arama
export function searchHadith(query: string): Hadith[] {
  const q = query.toLowerCase();
  const stopWords = ['bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında', 'bilgi', 'ver', 'söyle', 'anlat', 'bana', 'bize', 'lütfen', 'var', 'yok', 'olan', 'ise', 'daha', 'çok', 'veya', 'ile'];
  const words = q.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));
  
  // Her hadise skor ver
  const scored = hadithDatabase.map(h => {
    let score = 0;
    const hText = h.turkish.toLowerCase();
    const hExpl = (h.explanation || '').toLowerCase();
    
    // Tam sorgu eşleşme (yüksek puan)
    if (hText.includes(q) || h.category.toLowerCase().includes(q)) score += 10;
    
    // Kelime bazlı eşleşme
    for (const word of words) {
      // Anahtar kelime tam eşleşme
      if (h.keywords.some(k => k.toLowerCase() === word)) score += 5;
      // Anahtar kelime kısmi eşleşme (en az 4 harf)
      else if (word.length >= 4 && h.keywords.some(k => k.toLowerCase().includes(word))) score += 3;
      // Hadis metninde geçme
      if (hText.includes(word)) score += 2;
      // Açıklamada geçme
      if (hExpl.includes(word)) score += 1;
      // Kaynak veya ravi eşleşmesi
      if (h.source.toLowerCase().includes(word) || h.narrator.toLowerCase().includes(word)) score += 2;
    }
    
    // Kategori eşleşmesi
    for (const word of words) {
      if (h.category.toLowerCase().includes(word)) score += 4;
    }
    
    return { hadith: h, score };
  });
  
  // Minimum 3 puan eşiği ve puana göre sırala
  return scored
    .filter(s => s.score >= 3)
    .sort((a, b) => b.score - a.score)
    .map(s => s.hadith);
}

// Kategoriye göre hadis getir
export function getHadithByCategory(category: string): Hadith[] {
  return hadithDatabase.filter(h => h.category.toLowerCase() === category.toLowerCase());
}

// Rastgele hadis getir
export function getRandomHadith(): Hadith {
  return hadithDatabase[Math.floor(Math.random() * hadithDatabase.length)];
}

// Kaynağa göre hadis getir
export function getHadithBySource(source: string): Hadith[] {
  const s = source.toLowerCase();
  return hadithDatabase.filter(h => h.source.toLowerCase().includes(s));
}
