// İslam bilgileri için basit veritabanı
export interface IslamicKnowledge {
  id: string;
  category: string;
  question: string;
  answer: string;
  source?: string;
  keywords: string[];
}

export const islamicKnowledgeBase: IslamicKnowledge[] = [
  // Temel İnanç
  {
    id: '1',
    category: 'Temel İnanç',
    question: 'İslam\'ın beş şartı nelerdir?',
    answer: 'İslam\'ın beş şartı şunlardır: 1) Kelime-i Şahadet (La ilahe illallahu Muhammedün Resulullah), 2) Namaz kılmak, 3) Zekat vermek, 4) Ramazan ayında oruç tutmak, 5) Hacca gitmek (gücü yeten için).',
    source: 'Buhari, Müslim',
    keywords: ['islam', 'beş şart', 'temel', 'şahadet', 'namaz', 'zekat', 'oruç', 'hac']
  },
  {
    id: '2',
    category: 'Temel İnanç',
    question: 'İmanın altı şartı nelerdir?',
    answer: 'İmanın altı şartı: 1) Allah\'a iman, 2) Meleklerine iman, 3) Kitaplarına iman, 4) Peygamberlerine iman, 5) Ahiret gününe iman, 6) Kader ve kazaya iman.',
    source: 'Buhari, Müslim',
    keywords: ['iman', 'altı şart', 'allah', 'melek', 'kitap', 'peygamber', 'ahiret', 'kader']
  },

  // Kuran-ı Kerim Ayetleri
  {
    id: '3',
    category: 'Kuran',
    question: 'Fatiha suresi nedir?',
    answer: 'Fatiha suresi: "Bismillahirrahmanirrahim. Elhamdulillahi rabbil alemin. Errahmanirrahim. Maliki yevmiddin. İyyake na\'budu ve iyyake nestein. İhdinassıratelmustakım. Sıratel lezine en\'amte aleyhim gayril magdubi aleyhim ve leddallın." (Rahman ve Rahim olan Allah\'ın adıyla. Hamd, alemlerin Rabbi Allah\'a mahsustur. Rahman, Rahim. Din gününün sahibi. Ancak sana ibadet ederiz ve ancak senden yardım dileriz. Bizi doğru yola ilet. Kendilerine nimet verdiğin kimselerin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil.)',
    source: 'Kuran-ı Kerim, Fatiha Suresi',
    keywords: ['fatiha', 'sure', 'bismillah', 'elhamdulillah', 'namaz', 'dua']
  },
  {
    id: '4',
    category: 'Kuran',
    question: 'İhlas suresi nedir?',
    answer: 'İhlas suresi: "Bismillahirrahmanirrahim. Kul huvellahu ehad. Allahussa med. Lem yelid ve lem yüled. Ve lem yekün lehü küfüven ehad." (Rahman ve Rahim olan Allah\'ın adıyla. De ki: O, Allah birdir. Allah Samed\'dir (her şey O\'na muhtaçtır, O hiçbir şeye muhtaç değildir). Doğurmamış ve doğurulmamıştır. Hiçbir şey O\'na denk ve benzer değildir.)',
    source: 'Kuran-ı Kerim, İhlas Suresi',
    keywords: ['ihlas', 'sure', 'allah', 'tevhid', 'birlik']
  },
  {
    id: '5',
    category: 'Kuran',
    question: 'Ayetel Kürsi nedir?',
    answer: 'Ayetel Kürsi: "Allahu la ilahe illa hüv, el hayyul kayyum. La te\'huzuhü sinetüv ve la nevm. Lehü ma fis semavati ve ma fil ard. Men zellezi yeşfeu indehü illa bi iznih. Ya\'lemü ma beyne eydiyhim ve ma halfehüm. Ve la yuhitune bi şey\'in min ilmihı illa bi ma şa. Vesia kürsiyyühüs semavati vel ard. Ve la yeudühü hıfzuhüma ve hüvel aliyyül azım." (Allah, kendisinden başka ilah olmayan, diri ve kayyumdur. Onu uyuklama ve uyku tutmaz. Göklerde ve yerde ne varsa hepsi O\'nundur. O\'nun izni olmadan yanında şefaatte bulunacak kimdir? O, önlerindekini ve arkalarındakini bilir. O\'nun ilminden, dilediği kadarından başka bir şey kavrayamazlar. O\'nun kürsüsü göklerle yeri kaplamıştır. Onları koruyup gözetmek O\'na güç gelmez. O yücedir, büyüktür.)',
    source: 'Kuran-ı Kerim, Bakara Suresi 255. Ayet',
    keywords: ['ayetel kürsi', 'bakara', 'allah', 'koruma', 'dua']
  },

  // Sahih Hadisler
  {
    id: '6',
    category: 'Hadis',
    question: 'Amellerin niyetlere göre olduğuna dair hadis',
    answer: 'Hz. Ömer (r.a.) rivayet ediyor: Resulullah (s.a.v.) şöyle buyurdu: "Ameller ancak niyetlere göredir. Herkesin elde edeceği niyetinin karşılığıdır. Kim hicretini Allah ve Resulü için yaparsa hicreti Allah ve Resulü içindir. Kim de hicretini dünyalık elde etmek veya bir kadınla evlenmek için yaparsa hicreti için gittiği şey uğrunadır."',
    source: 'Buhari, Müslim',
    keywords: ['niyet', 'amel', 'hijret', 'buhari', 'müslim', 'hadis']
  },
  {
    id: '7',
    category: 'Hadis',
    question: 'İslam\'ın temellerine dair Cebrail hadisi',
    answer: 'Hz. Ömer (r.a.) anlatıyor: Bir gün Peygamber (s.a.v.)\'in yanında otururken, elbisesi bembeyaz, saçı simsiyah, üzerinde yolculuk izi görünmeyen bir adam geldi... Adam: "Ey Muhammed! Bana İslam\'ı anlat" dedi. Peygamber (s.a.v.) şöyle cevapladı: "İslam; Allah\'tan başka ilah olmadığına ve Muhammed\'in Allah\'ın resulü olduğuna şahitlik etmen, namaz kılman, zekat vermen, Ramazan orucunu tutman ve yoluna gücün yeterse Beyt\'i haccetmendir."',
    source: 'Müslim',
    keywords: ['cebrail', 'hadis', 'islam', 'iman', 'ihsan', 'müslim']
  },
  {
    id: '8',
    category: 'Hadis',
    question: 'Müslümanın kardeşine zararı dokunmayacağına dair hadis',
    answer: 'Resulullah (s.a.v.) şöyle buyurmuştur: "Müslüman, elinden ve dilinden müslümanların emin olduğu kimsedir."',
    source: 'Buhari, Müslim',
    keywords: ['müslüman', 'kardeşlik', 'emin', 'zarar', 'buhari']
  },

  // İbadet
  {
    id: '9',
    category: 'İbadet',
    question: 'Günde kaç vakit namaz kılınır ve vakitleri nelerdir?',
    answer: 'Günde beş vakit farz namaz kılınır: 1) Sabah namazı (İmsak-Güneş doğumu), 2) Öğle namazı (Güneş tepe noktasından sonra), 3) İkindi namazı (Gölge uzunluk olduğunda), 4) Akşam namazı (Güneş battıktan sonra), 5) Yatsı namazı (Şafak kaybolduğunda).',
    source: 'Kuran-ı Kerim ve Hadisler',
    keywords: ['namaz', 'beş vakit', 'sabah', 'öğle', 'ikindi', 'akşam', 'yatsı', 'vakitler']
  },
  {
    id: '10',
    category: 'İbadet',
    question: 'Zekat kimden alınır, kime verilir?',
    answer: 'Zekat, nisaba ulaşan malı olan müslümanlardan alınır. Sekiz sınıfa verilir: 1) Fakirler, 2) Miskinler, 3) Zekat işiyle görevli olanlar, 4) Kalbi İslam\'a ısındırılacak olanlar, 5) Köleler, 6) Borçlular, 7) Allah yolunda olanlar, 8) Yolcular.',
    source: 'Kuran-ı Kerim, Tevbe Suresi 60. Ayet',
    keywords: ['zekat', 'nisab', 'fakir', 'miskin', 'allah yolu', 'tevbe suresi']
  },

  // Ahlak
  {
    id: '11',
    category: 'Ahlak',
    question: 'İslam\'da anne ve babaya davranış nasıl olmalı?',
    answer: 'Kuran-ı Kerim\'de: "Rabbin, yalnız kendisine kulluk etmenizi ve ana-babaya güzel davranmanızı emretti. Onlardan biri veya her ikisi senin yanında yaşlanırsa, onlara \'öf\' bile deme; onları azarlama; ikisine de güzel söz söyle." (İsra 17/23)',
    source: 'Kuran-ı Kerim, İsra Suresi 23. Ayet',
    keywords: ['anne', 'baba', 'ahlak', 'saygı', 'isra', 'öf', 'iyilik']
  },
  {
    id: '12',
    category: 'Ahlak',
    question: 'Komşu hakkı nedir?',
    answer: 'Resulullah (s.a.v.) buyurdu: "Cebrail bana komşu hakkında o kadar çok tavsiyede bulundu ki, neredeyse komşuyu varis yapacak sandım." Müslüman komşusunun aç olduğu halde tok yatan kişi değildir.',
    source: 'Buhari, Müslim',
    keywords: ['komşu', 'hak', 'cebrail', 'ahlak', 'iyilik', 'buhari']
  },

  // Peygamber
  {
    id: '13',
    category: 'Peygamber',
    question: 'Hz. Muhammed\'in doğum tarihi ve yeri',
    answer: 'Hz. Muhammed (s.a.v.) 12 Rebiu\'l-evvel 571 (Fil Yılı) tarihinde Mekke\'de doğmuştur. Babası Abdullah, annesi Aminedir.',
    source: 'Siyer kitapları',
    keywords: ['hz muhammed', 'peygamber', '571', 'mekke', 'fil yılı', 'abdullah', 'amine']
  },
  {
    id: '14',
    category: 'Peygamber',
    question: 'Hz. Muhammed\'in ahlaki özellikleri',
    answer: 'Hz. Aişe (r.a.) "Resulullah\'ın ahlakı Kuran idi" demiştir. O, en doğru sözlü, en güvenilir, en sabırlı, en merhametli, en adil insandı. Düşmanlarına bile merhamet gösterirdi.',
    source: 'Müslim, Siyer kitapları',
    keywords: ['hz muhammed', 'ahlak', 'kuran', 'aişe', 'doğruluk', 'merhamet', 'sabır']
  },

  // Kuran Sureleri (Devam)
  {
    id: '17',
    category: 'Kuran',
    question: 'Felak suresi nedir?',
    answer: 'Felak suresi: "Bismillahirrahmanirrahim. Kul euzu bi rabbil felak. Min şerri ma halak. Ve min şerri gasıkın iza vekab. Ve min şerrin neffasati fil ukad. Ve min şerri hasidin iza hasad." (Rahman ve Rahim olan Allah\'ın adıyla. De ki: Sabahın Rabbine sığınırım. Yarattığı şeylerin şerrinden, karanlık çöktüğü zaman gecenin şerrinden, düğümlere üfleyen kadınların şerrinden ve haset ettiği zaman hasetçinin şerrinden.)',
    source: 'Kuran-ı Kerim, Felak Suresi',
    keywords: ['felak', 'sure', 'sığınma', 'şer', 'haset', 'koruma']
  },
  {
    id: '18',
    category: 'Kuran',
    question: 'Nas suresi nedir?',
    answer: 'Nas suresi: "Bismillahirrahmanirrahim. Kul euzu bi rabbin nas. Melikin nas. İlahin nas. Min şerril vesvasi-l hannas. Ellezi yuvesvisu fi suduri-n nas. Minel cinneti ven nas." (Rahman ve Rahim olan Allah\'ın adıyla. De ki: İnsanların Rabbine sığınırım. İnsanların Kralına, İnsanların İlahına. Sinsi vesvesecinin şerrinden. O ki insanların kalplerine vesvese verir. Cinlerden ve insanlardan.)',
    source: 'Kuran-ı Kerim, Nas Suresi',
    keywords: ['nas', 'sure', 'sığınma', 'vesvese', 'şeytan', 'koruma']
  },
  {
    id: '19',
    category: 'Kuran',
    question: 'Kevser suresi nedir?',
    answer: 'Kevser suresi: "Bismillahirrahmanirrahim. İnna a-taynakél kevser. Fe salli li rabbike venhar. İnne şaniake hüvel ebter." (Rahman ve Rahim olan Allah\'ın adıyla. Şüphesiz biz sana Kevser\'i verdik. Öyleyse Rabbin için namaz kıl ve kurban kes. Şüphesiz sana buğzeden asıl soyu kesik olandır.)',
    source: 'Kuran-ı Kerim, Kevser Suresi',
    keywords: ['kevser', 'sure', 'namaz', 'kurban', 'cennet']
  },
  {
    id: '20',
    category: 'Kuran',
    question: 'Yasin suresinin fazileti',
    answer: 'Yasin suresi Kuran\'ın kalbidir. Hz. Peygamber (s.a.v.) buyurmuştur: "Her şeyin bir kalbi vardır, Kuran\'ın kalbi de Yasin süresidir." Bu sure ölen kişiye okunur, hastalara şifa için okunur.',
    source: 'Tirmizi, İbn Mace',
    keywords: ['yasin', 'sure', 'kalb', 'şifa', 'ölüm', 'fazilet']
  },
  {
    id: '21',
    category: 'Kuran',
    question: 'Bakara suresi 2:255 Ayetel Kürsi',
    answer: 'Allahu la ilahe illa hüvel hayyul kayyum. La te-huzühü sinetüv ve la nevm. Lehü ma fis semavati ve ma fil ard. Men zellezi yeşfeu indehü illa bi iznih. Ya-lemü ma beyne eydiyhim ve ma halfehüm. Ve la yuhitune bi şey-in min ilmihı illa bi ma şa. Vesia kürsiyyühüs semavati vel ard. Ve la yeudühü hıfzuhüma ve hüvel aliyyül azım.',
    source: 'Kuran-ı Kerim, Bakara 2:255',
    keywords: ['ayetel kürsi', 'bakara', 'allah', 'koruma', 'büyük']
  },
  {
    id: '22',
    category: 'Kuran',
    question: 'Bakara 2:286 - Kulağa yük olmaz',
    answer: '"Allah hiç kimseye gücünün yetmeyeceği şeyi yüklemez. Herkesin kazandığı iyilik kendisinin, kazandığı kötülük de kendisinindir. Rabbimiz! Unutur veya yanılırsak bizi sorumlu tutma. Rabbimiz! Bizden öncekilerine yüklediğin gibi bize de ağır yük yükleme. Rabbimiz! Bize gücümüzün yetmeyeceği şeyleri yükleme, bizi affet, bizi bağışla, bize merhamet et. Sen bizim Mevlamızsın. Kafir kavme karşı bize yardım et."',
    source: 'Kuran-ı Kerim, Bakara 2:286',
    keywords: ['bakara', 'yük', 'dua', 'af', 'merhamet', 'yardım']
  },

  // Dua
  {
    id: '15',
    category: 'Dua',
    question: 'İstiaze duası nedir?',
    answer: 'İstiaze duası: "Euzü billahi mines şeytanir racim" (Kovulmuş şeytandan Allah\'a sığınırım). Kuran okumadan önce ve şeytanın vesvesesinden korunmak için okunur.',
    source: 'Kuran-ı Kerim',
    keywords: ['istiaze', 'dua', 'şeytan', 'sığınma', 'kuran', 'okuma']
  },
  {
    id: '16',
    category: 'Dua',
    question: 'Besmele duası nedir?',
    answer: 'Besmele: "Bismillahirrahmanirrahim" (Rahman ve Rahim olan Allah\'ın adıyla). Her işe başlarken okunur. Kuran\'ın 113 surenin başında bulunur.',
    source: 'Kuran-ı Kerim',
    keywords: ['besmele', 'bismillah', 'rahman', 'rahim', 'allah', 'başlangıç']
  },
  {
    id: '23',
    category: 'Dua',
    question: 'Rabbena atina duası',
    answer: '"Rabbena atina fi\'d-dünya haseneten ve fi\'l-ahireti haseneten ve kina azabe\'n-nar." (Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi cehennem azabından koru.) Bu dua Kuran\'da geçen en kapsamlı dualardan biridir.',
    source: 'Kuran-ı Kerim, Bakara 2:201',
    keywords: ['rabbena', 'dünya', 'ahiret', 'iyilik', 'cehennem', 'dua']
  },
  {
    id: '24',
    category: 'Dua',
    question: 'Selamet duası',
    answer: '"Allahumme sellemna min külli su\'in ve atiyna min külli hayrin." (Allah\'ım! Bizi her türlü kötülükten koru ve bize her türlü iyilik ver.) Genel hayır ve selamet için okunur.',
    source: 'İslami Dualar',
    keywords: ['selamet', 'kötülük', 'iyilik', 'koruma', 'dua']
  },

  // === NAMAZ DUALARI ===
  {
    id: '25',
    category: 'Namaz Duaları',
    question: 'Sübhaneke duası nedir ve nasıl okunur?',
    answer: 'Sübhaneke: "Sübhanekellahümme ve bihamdik. Ve tebarekesmük ve teala ceddük. Ve la ilahe gayrük." (Allah\'ım! Seni bütün noksanlıklardan tenzih ederim. Seni hamd ile tesbih ederim. Senin adın mübarektir. Senin azametin yücedir. Senden başka ilah yoktur.) İftitah tekbirinden sonra okunur.',
    source: 'Namaz İlmihali',
    keywords: ['sübhaneke', 'namaz', 'dua', 'başlangıç', 'iftitah']
  },
  {
    id: '26',
    category: 'Namaz Duaları',
    question: 'Ettehiyyatü duası nedir?',
    answer: 'Ettehiyyatü: "Ettehiyyâtü lillâhi ves salavâtü vet tayyibât. Esselâmü aleyke eyyühen nebiyyü ve rahmetullâhi ve berekâtüh. Esselâmü aleynâ ve alâ ibâdillâhis sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve resûlüh." Her oturuşta okunur.',
    source: 'Namaz İlmihali',
    keywords: ['ettehiyyatü', 'tahiyyat', 'oturuş', 'namaz', 'dua']
  },
  {
    id: '27',
    category: 'Namaz Duaları',
    question: 'Salli ve Barik duası nasıl okunur?',
    answer: 'Allahümme Salli: "Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd." Allahümme Barik: "Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd." Son oturuşta Ettehiyyatü\'den sonra okunur.',
    source: 'Namaz İlmihali',
    keywords: ['salli', 'barik', 'salavat', 'namaz', 'son oturuş', 'ibrahim']
  },
  {
    id: '28',
    category: 'Namaz Duaları',
    question: 'Kunut duaları nasıl okunur?',
    answer: 'Kunut duaları vitir namazının üçüncü rekatında okunur. 1) "Allahümme innâ nesteînüke ve nestağfirüke ve nestehdîke. Ve nü\'minü bike ve netûbü ileyke ve netevekkelü aleyke..." 2) "Allahümme iyyâke na\'büdü ve leke nüsallî ve nescüdü ve ileyke nes\'â ve nahfidü nercû rahmeteke ve nahşâ azâbeke..." Vitir namazında son rekatta Fatiha ve sureden sonra tekbir alınıp kunut duaları okunur.',
    source: 'Namaz İlmihali',
    keywords: ['kunut', 'vitir', 'namaz', 'dua', 'gece namazı']
  },
  {
    id: '29',
    category: 'Namaz Duaları',
    question: 'Rüku ve secde tesbihleri nelerdir?',
    answer: 'Rüku tesbihi: "Sübhane Rabbiyel Azîm" (Yüce Rabbimi tenzih ederim) — en az 3 kere söylenir. Secde tesbihi: "Sübhane Rabbiyel A\'lâ" (En yüce Rabbimi tenzih ederim) — en az 3 kere söylenir. Rükudan kalkınca: "Semiallahü limen hamideh" (Allah kendisine hamd edeni işitti) ve ardından "Rabbenâ lekel hamd" (Rabbimiz! Hamd sanadır).',
    source: 'Namaz İlmihali',
    keywords: ['rüku', 'secde', 'tesbih', 'namaz', 'sübhane']
  },

  // === ABDEST VE TEMİZLİK ===
  {
    id: '30',
    category: 'İbadet',
    question: 'Abdest nasıl alınır?',
    answer: 'Abdest alma sırası: 1) Niyet edilir, 2) Besmele çekilir, 3) Eller bileklere kadar 3 kere yıkanır, 4) Ağza 3 kere su alınır (mazmaza), 5) Burna 3 kere su çekilir (istinşak), 6) Yüz 3 kere yıkanır, 7) Sağ kol dirseklerle birlikte 3 kere, sonra sol kol yıkanır, 8) Başın dörtte biri mesh edilir, 9) Kulaklar mesh edilir, 10) Sağ ayak topuklarla birlikte 3 kere, sonra sol ayak yıkanır.',
    source: 'İlmihal',
    keywords: ['abdest', 'nasıl', 'alma', 'yıkama', 'mesh', 'temizlik', 'su']
  },
  {
    id: '31',
    category: 'İbadet',
    question: 'Abdesti bozan durumlar nelerdir?',
    answer: 'Abdesti bozan haller: 1) Büyük veya küçük abdest bozma, 2) Yellenmek, 3) Uyumak (yaslanarak veya uzanarak), 4) Bayılmak, 5) Ağız dolusu kusmak, 6) Vücudun herhangi bir yerinden kan, irin çıkması (Hanefi), 7) Namazda sesli gülmek, 8) Sarhoşluk. Abdesti bozmayan haller: Az miktarda kan gelmesi (Şafii), ağlamak, esnemek, hafif tebessüm.',
    source: 'İlmihal',
    keywords: ['abdest', 'bozan', 'bozmak', 'uyku', 'kan', 'yellenme']
  },

  // === GÜNLÜK İBADETLER ===
  {
    id: '32',
    category: 'İbadet',
    question: 'Sabah namazının fazileti nedir?',
    answer: 'Hz. Peygamber (s.a.v.) buyurdu: "Sabah namazını kılan kişi Allah\'ın himayesindedir." (Müslim) "Sabah ve akşam namazlarını cemaatle kılan kişi, gece boyunca namaz kılmış gibidir." (Müslim) Sabah namazının sünneti çok faziletlidir: "Sabah namazının iki rekat sünneti, dünyadan ve dünyadaki her şeyden daha hayırlıdır." (Müslim)',
    source: 'Müslim',
    keywords: ['sabah', 'namaz', 'fazilet', 'sünnet', 'cemaat', 'fecir']
  },
  {
    id: '33',
    category: 'İbadet',
    question: 'Cuma namazı nasıl kılınır?',
    answer: 'Cuma namazı Cuma günü öğle namazı yerine kılınır ve erkekler için farzdır. Sırası: 1) İlk 4 rekat Cuma\'nın ilk sünneti (öğle namazı gibi), 2) Hutbe (imam vaaz verir), 3) 2 rekat farz (imam ile cemaatle), 4) 4 rekat son sünnet, 5) 4 rekat vaktin son sünneti. Cuma gününün faziletleri: "Cuma gününde bir saat vardır ki, Müslüman o saatte Allah\'tan bir şey isterse, Allah ona verir." (Buhari)',
    source: 'Buhari, İlmihal',
    keywords: ['cuma', 'namaz', 'hutbe', 'cemaat', 'farz', 'cuma günü', 'fazilet']
  },
  {
    id: '34',
    category: 'İbadet',
    question: 'Teravih namazı kaç rekat ve nasıl kılınır?',
    answer: 'Teravih namazı Ramazan ayında yatsı namazından sonra kılınan sünnet namazdır. Hanefi mezhebine göre 20 rekat, Şafii mezhebine göre de 20 rekattır. İkişer rekat kılınır, her 4 rekattan sonra dinlenilir (teraviha). Hz. Peygamber\'in bazı geceler 8 rekat kıldığı da rivayet edilmiştir. Cemaatle veya tek başına kılınabilir.',
    source: 'Buhari, İlmihal',
    keywords: ['teravih', 'ramazan', 'namaz', 'rekat', 'gece', 'sünnet', '20']
  },
  {
    id: '35',
    category: 'İbadet',
    question: 'Vitir namazı nasıl kılınır?',
    answer: 'Vitir namazı 3 rekattır ve vaciptir (Hanefi). Yatsı namazından sonra kılınır. İlk 2 rekatta Fatiha ve sure okunur, oturulup Ettehiyyatü okunur. 3. rekatta Fatiha ve sureden sonra tekbir alınıp eller kaldırılır ve kunut duaları okunur. Rüku ve secdelerden sonra oturuşta Ettehiyyatü, Salli-Barik ve Rabbena duaları okunarak selam verilir.',
    source: 'İlmihal',
    keywords: ['vitir', 'namaz', 'vacip', 'kunut', 'yatsı', 'gece']
  },

  // === ZIKIR VE TESBİH ===
  {
    id: '36',
    category: 'Zikir',
    question: 'Namazdan sonra hangi zikirler çekilir?',
    answer: 'Namazdan sonra: 1) 3 kere Estağfirullah, 2) Ayetel Kürsi, 3) 33 kere Sübhanallah, 4) 33 kere Elhamdülillah, 5) 33 kere Allahu ekber, 6) 1 kere "La ilahe illallahu vahdehu la şerike leh, lehül mülkü ve lehül hamdü ve hüve ala külli şey\'in kadir" (100 tamamlanır). Hz. Peygamber (s.a.v.) buyurdu: "Kim her namazdan sonra bunları söylerse, günahları deniz köpüğü kadar da olsa bağışlanır."',
    source: 'Müslim',
    keywords: ['zikir', 'tesbih', 'namaz', 'sübhanallah', 'elhamdülillah', 'allahu ekber']
  },
  {
    id: '37',
    category: 'Zikir',
    question: 'Salavat-ı Şerife nedir ve nasıl okunur?',
    answer: 'Salavat, Hz. Peygamber\'e (s.a.v.) salat ve selam getirmektir. En kısa hali: "Allahümme salli ala Muhammed" veya "Sallallahu aleyhi ve sellem". "Kim bana bir salavat getirirse, Allah ona on rahmet eder." (Müslim) Özellikle Cuma günleri çok salavat getirilmesi tavsiye edilmiştir. "Cuma günü bana çok salavat getirin, çünkü salavatlarınız bana arzolunur." (Ebu Davud)',
    source: 'Müslim, Ebu Davud',
    keywords: ['salavat', 'peygamber', 'rahmet', 'cuma', 'dua', 'allahümme']
  },
  {
    id: '38',
    category: 'Zikir',
    question: 'İstiğfar nedir ve nasıl çekilir?',
    answer: 'İstiğfar, Allah\'tan bağışlanma dilemektir. Formları: 1) "Estağfirullah" (Allah\'tan bağışlanma dilerim), 2) "Estağfirullah el-azîm ellezî lâ ilâhe illâ hüvel hayyul kayyûme ve etûbü ileyh" (seyyidül istiğfar). Hz. Peygamber (s.a.v.) günde 70-100 kere istiğfar ederdi. "Kim istiğfara devam ederse, Allah her darlıktan bir çıkış, her sıkıntıdan bir kurtuluş yolu gösterir ve onu ummadığı yerden rızıklandırır." (Ebu Davud)',
    source: 'Buhari, Ebu Davud',
    keywords: ['istiğfar', 'tövbe', 'bağışlanma', 'estağfirullah', 'günah', 'af']
  },

  // === HELAL VE HARAM ===
  {
    id: '39',
    category: 'Helal-Haram',
    question: 'İslam\'da alkol neden haramdır?',
    answer: 'Kuran\'da: "Ey iman edenler! Şarap (içki), kumar, dikili taşlar ve fal okları şeytanın işinden birer pisliktir. Bunlardan kaçının ki kurtuluşa eresiniz." (Maide 90) Alkol, aklı örttüğü, sağlığa zarar verdiği, aile düzenini bozduğu ve toplumsal sorunlara yol açtığı için yasaklanmıştır. İslam\'da az miktarı da çoğu da haramdır: "Çoğu sarhoş eden şeyin azı da haramdır." (Ebu Davud)',
    source: 'Kuran-ı Kerim, Maide 90',
    keywords: ['alkol', 'içki', 'haram', 'şarap', 'sarhoşluk', 'yasak']
  },
  {
    id: '40',
    category: 'Helal-Haram',
    question: 'İslam\'da domuz eti neden haramdır?',
    answer: 'Kuran\'da: "Allah size ancak leş, kan, domuz eti ve Allah\'tan başkası adına kesilenleri haram kılmıştır." (Bakara 173, Maide 3, Enam 145, Nahl 115) Domuz eti; sağlık riskleri (parazitler, virüsler), hijyenik sorunlar ve ilahi emir olarak yasaklanmıştır. Bu yasak mutlaktır; zorunlu haller (hayati tehlike) dışında hiçbir koşulda yenmez.',
    source: 'Kuran-ı Kerim, Bakara 173',
    keywords: ['domuz', 'haram', 'et', 'yemek', 'yasak', 'helal']
  },
  {
    id: '41',
    category: 'Helal-Haram',
    question: 'İslam\'da faiz neden haramdır?',
    answer: 'Kuran\'da: "Allah alışverişi helal, faizi haram kılmıştır." (Bakara 275) "Ey iman edenler! Allah\'tan korkun, eğer gerçek müminler iseniz, faizden geriye kalanı bırakın." (Bakara 278) Faiz; zengin-fakir arasındaki uçurumu artırdığı, adaletsiz kazanca yol açtığı, borçluyu ezen bir sistem olduğu için yasaklanmıştır. Alternatifler: Karz-ı hasen (güzel borç), ortaklık, mudârebe, murabaha.',
    source: 'Kuran-ı Kerim, Bakara 275-279',
    keywords: ['faiz', 'riba', 'haram', 'banka', 'borç', 'helal', 'ticaret']
  },
  {
    id: '42',
    category: 'Helal-Haram',
    question: 'Gıybet (dedikodu) hakkında İslam ne diyor?',
    answer: 'Kuran\'da: "Birbirinizin gıybetini yapmayın. Herhangi biriniz ölmüş kardeşinin etini yemekten hoşlanır mı?" (Hucurat 12) Gıybet, bir kişinin arkasından hoşlanmayacağı şeyleri söylemektir. Hz. Peygamber buyurdu: "Gıybet, kardeşini hoşlanmadığı şeyle anmandır." Sahabe sordu: "Ya söylediğimiz onda varsa?" Buyurdu: "Söylediğin ondaysa gıybet, onda yoksa iftira etmiş olursun." (Müslim)',
    source: 'Kuran-ı Kerim, Hucurat 12; Müslim',
    keywords: ['gıybet', 'dedikodu', 'haram', 'günah', 'dil', 'iftira']
  },

  // === TÖVBE VE AF ===
  {
    id: '43',
    category: 'Tövbe',
    question: 'Tövbe nasıl yapılır ve şartları nelerdir?',
    answer: 'Tövbenin şartları: 1) Günahı bırakmak, 2) Yaptığına pişmanlık duymak, 3) Bir daha yapmamaya niyet etmek, 4) Kul hakkı varsa hak sahibiyle helalleşmek. Tövbe duası: "Estağfirullahel azîm ellezî lâ ilâhe illâ hüvel hayyul kayyûme ve etûbü ileyh." Kuran\'da: "Ey iman edenler! Allah\'a nasuh (samimi) bir tövbe ile tövbe edin." (Tahrim 8) Hz. Peygamber: "Günahtan tövbe eden, hiç günah işlememiş gibidir." (İbn Mace)',
    source: 'Kuran-ı Kerim, İbn Mace',
    keywords: ['tövbe', 'pişmanlık', 'günah', 'af', 'bağışlanma', 'estağfirullah']
  },
  {
    id: '44',
    category: 'Tövbe',
    question: 'Allah\'ın affediciliği hakkında ayetler',
    answer: 'Kuran\'da Allah\'ın affediciliği: 1) "De ki: Ey nefisleri aleyhine israf etmiş kullarım! Allah\'ın rahmetinden ümit kesmeyin. Çünkü Allah bütün günahları bağışlar." (Zümer 53) 2) "Kim kötülük yapar veya nefsine zulmeder, sonra Allah\'tan bağışlanma dilerse, Allah\'ı çok bağışlayıcı ve merhamet edici bulur." (Nisa 110) 3) "Ben tövbe eden, iman edip salih amel işleyen, sonra doğru yolda devam eden kimseyi elbette bağışlarım." (Taha 82)',
    source: 'Kuran-ı Kerim',
    keywords: ['af', 'bağışlanma', 'rahmet', 'allah', 'ümit', 'günahlar']
  },

  // === SABIR VE TEVEKKÜL ===
  {
    id: '45',
    category: 'Ahlak',
    question: 'İslam\'da sabır nedir ve fazileti nelerdir?',
    answer: 'Kuran\'da: "Ey iman edenler! Sabır ve namazla yardım isteyin. Allah sabredenlerle beraberdir." (Bakara 153) "Sabredenlere mükafatları hesapsız verilir." (Zümer 10) Sabır üç türlüdür: 1) İbadete sabır (ibadetlere devam etmek), 2) Günahtan sabır (günahlardan kaçınmak), 3) Musibete sabır (belaları metanetle karşılamak). Hz. Peygamber: "Sabır, acı bir olayın ilk anında gösterilendir."',
    source: 'Kuran-ı Kerim, Buhari',
    keywords: ['sabır', 'metanet', 'musibet', 'bela', 'tahammül', 'fazilet']
  },
  {
    id: '46',
    category: 'Ahlak',
    question: 'Tevekkül nedir?',
    answer: 'Tevekkül, sebeplere sarıldıktan sonra sonucu Allah\'a havale etmektir. Kuran\'da: "...Allah\'a tevekkül et. Vekil olarak Allah yeter." (Ahzab 3) Hz. Peygamber\'e "devemi bağlayıp mı tevekkül edeyim, yoksa bağlamadan mı?" diye sorulduğunda "Önce deveni bağla, sonra tevekkül et" buyurmuştur. (Tirmizi) Tevekkül, tembellik değil; elinden geleni yaptıktan sonra Allah\'a güvenmektir.',
    source: 'Kuran-ı Kerim, Tirmizi',
    keywords: ['tevekkül', 'güven', 'allah', 'sebep', 'sonuç', 'deve']
  },

  // === İSLAM\'DA ADAB ===
  {
    id: '47',
    category: 'Adab',
    question: 'İslam\'da selam verme adabı nedir?',
    answer: 'Selamlaşma Müslümanlar arasında sünnettir. "Esselamu aleyküm ve rahmetullahi ve berekâtühü" (Allah\'ın selamı, rahmeti ve bereketi üzerinize olsun). Cevabı: "Ve aleykümüsselam ve rahmetullahi ve berekâtühü." Hz. Peygamber buyurdu: "Sizden biri kardeşiyle karşılaştığında selam versin." "İman etmedikçe cennete giremezsiniz, birbirinizi sevmedikçe iman etmiş olamazsınız. Yaptığınız zaman birbirinizi seveceğiniz bir şeyi size göstereyim mi? Aranızda selamı yayınız." (Müslim)',
    source: 'Müslim',
    keywords: ['selam', 'selamlaşma', 'adab', 'esselamu aleyküm', 'sünnet']
  },
  {
    id: '48',
    category: 'Adab',
    question: 'İslam\'da yemek adabı nedir?',
    answer: 'Yemek adabı: 1) Besmele ile başlamak, 2) Sağ elle yemek, 3) Önünden yemek, 4) Yere düşeni temizleyip yemek, 5) Tabağı artırmamak, 6) "Elhamdülillahillezi et\'amena ve sekana ve cealena minel müslimin" diyerek bitirmek. Hz. Peygamber buyurdu: "Besmeleyi söyle, sağ elinle ye ve önünden ye." (Buhari) İsraf yapmamak, sofraya oturmadan el yıkamak ve sofradan kalktıktan sonra da yıkamak sünnettendir.',
    source: 'Buhari, Müslim',
    keywords: ['yemek', 'adab', 'besmele', 'sağ el', 'sofra', 'israf']
  },
  {
    id: '49',
    category: 'Adab',
    question: 'İslam\'da uyku adabı nedir?',
    answer: 'Uyku adabı: 1) Abdestli yatmak, 2) Sağ tarafa yatmak, 3) Sağ elini yanağının altına koymak, 4) Ayetel Kürsi okumak, 5) İhlas, Felak ve Nas surelerini okuyup ellere üfleyerek vücudu mesh etmek, 6) "Bismikellahümme emûtü ve ahyâ" (Allah\'ım! Senin adınla ölür ve dirilirim) demek. Uyanınca: "Elhamdülillahillezi ahyânâ ba\'de mâ emâtenâ ve ileyhinnüşûr" (Bizi öldürdükten sonra dirilten Allah\'a hamd olsun) denir.',
    source: 'Buhari',
    keywords: ['uyku', 'yatmak', 'adab', 'dua', 'gece', 'uyanmak', 'sünnet']
  },
  {
    id: '50',
    category: 'Adab',
    question: 'Misafirperverlik hakkında İslam ne diyor?',
    answer: 'Hz. Peygamber (s.a.v.) buyurdu: "Kim Allah\'a ve ahiret gününe inanıyorsa, misafirine ikram etsin." (Buhari) "Misafirin hakkı üç gündür. Bunun ötesinde ev sahibi için sadaka olur." (Buhari) Hz. İbrahim, misafirlerine ikramıyla meşhurdur. Kuran\'da onun meleklere ikramı anlatılır (Hud 69-73). Misafirperverlik İslam ahlakının temel taşlarından biridir.',
    source: 'Buhari',
    keywords: ['misafir', 'ikram', 'ev', 'yemek', 'izzet', 'adab']
  },

  // === KURAN SURELERİ (EK) ===
  {
    id: '51',
    category: 'Kuran',
    question: 'Asr suresi nedir?',
    answer: 'Asr suresi: "Vel asr. İnnel insane le fi husr. İllellezîne âmenû ve amilus sâlihâti ve tevâsav bil hakkı ve tevâsav bis sabr." (Asra yemin olsun ki, insan gerçekten ziyan içindedir. Ancak iman edip salih amel işleyenler, birbirlerine hakkı tavsiye edenler ve birbirlerine sabrı tavsiye edenler bunun dışındadır.) İmam Şafii: "İnsanlar sadece bu sureyi düşünseler, bu onlara yeterdi" demiştir.',
    source: 'Kuran-ı Kerim, 103. Sure',
    keywords: ['asr', 'sure', 'zaman', 'iman', 'sabır', 'hak', 'amel']
  },
  {
    id: '52',
    category: 'Kuran',
    question: 'Mülk suresi ve fazileti',
    answer: 'Mülk suresi (Tebareke) 30 ayettir ve mülk, hakimiyet konularını işler. Hz. Peygamber (s.a.v.) buyurdu: "Kuran\'da 30 ayetlik bir sure vardır ki, bağışlanıncaya kadar sahibine şefaat eder. O sure Tebarekellezî bi yedihil mülk (Mülk suresi) dür." (Tirmizi) Her gece Mülk suresi okunması tavsiye edilmiştir. Sure, Allah\'ın yaratma gücünü ve insanın imtihanını anlatır.',
    source: 'Tirmizi, Kuran-ı Kerim',
    keywords: ['mülk', 'tebareke', 'sure', 'fazilet', 'şefaat', 'gece', '30 ayet']
  },
  {
    id: '53',
    category: 'Kuran',
    question: 'Rahman suresi ve içeriği',
    answer: 'Rahman suresi, Allah\'ın nimetlerini sayar ve her nimetin ardından "Rabbinizin nimetlerinden hangisini yalanlayabilirsiniz?" (Febieyyi alai rabbikuma tükezziban) sorusunu tekrar eder. 78 ayettir. Allah\'ın Rahman sıfatıyla başlar. Cennet tasvirleri, yaratılış mucizeleri ve hesap günü anlatılır. Hz. Peygamber: "Her şeyin bir gelini vardır. Kuran\'ın gelini de Rahman suresidir." İki cennet, akan pınarlar, meyveler ve huriler anlatılır.',
    source: 'Kuran-ı Kerim, 55. Sure',
    keywords: ['rahman', 'sure', 'nimet', 'cennet', 'tükezziban', 'güzellik']
  },
  {
    id: '54',
    category: 'Kuran',
    question: 'Vakıa suresi ve fazileti',
    answer: 'Vakıa suresi 96 ayettir ve kıyameti, insanların üç grubunu anlatır: 1) Sabikun (öncüler, Allah\'a en yakın olanlar), 2) Ashabül yemin (sağ ehli, cennetlikler), 3) Ashabül şimal (sol ehli, cehennemlikler). "Kim her gece Vakıa suresini okursa, fakirlik ona dokunmaz." rivayeti meşhurdur. Sure, yaratılış delilleri, rızık ve kıyamet sahneleriyle doludur.',
    source: 'Kuran-ı Kerim, 56. Sure',
    keywords: ['vakıa', 'sure', 'kıyamet', 'fazilet', 'cennet', 'cehennem', 'fakirlik']
  },
  {
    id: '55',
    category: 'Kuran',
    question: 'Nebe suresi nedir?',
    answer: 'Nebe suresi (Amme suresi) Kuran\'ın 78. suresidir ve Amme (Nebe) cüzünün başıdır. 40 ayetten oluşur. İçeriği: Büyük haber (kıyamet), Allah\'ın yaratma gücünün delilleri (dağlar, gece-gündüz, uyku, gökyüzü), kıyamet sahneleri. "Birbirlerine neyi soruyorlar? O büyük haberi mi?" diye başlar. Cehennem azabı ve cennet nimetleri ayrıntılı olarak tasvir edilir.',
    source: 'Kuran-ı Kerim, 78. Sure',
    keywords: ['nebe', 'amme', 'sure', 'kıyamet', 'büyük haber', 'cennet', 'cehennem']
  },
  {
    id: '56',
    category: 'Kuran',
    question: 'Tebbet suresi nedir?',
    answer: 'Tebbet suresi (Leheb suresi): "Tebbet yedâ ebî lehebin ve tebb. Mâ ağnâ anhü mâlühû ve mâ keseb. Seyaslâ nâren zâte leheb. Vemraetühû hammâletel hatab. Fî cîdihâ hablün min mesed." (Ebu Leheb\'in elleri kurusun, kurudu da! Malı ve kazandığı şeyler ona fayda vermedi. O, alevli bir ateşe girecektir. Karısı da — odun taşıyıcı olarak — boynunda hurma lifinden bir iple.) Amcası Ebu Leheb ve karısı Peygamber\'e düşmanlık etmişlerdir.',
    source: 'Kuran-ı Kerim, 111. Sure',
    keywords: ['tebbet', 'leheb', 'sure', 'ebu leheb', 'ateş']
  },
  {
    id: '57',
    category: 'Kuran',
    question: 'Kafirun suresi nedir?',
    answer: 'Kafirun suresi: "Kul yâ eyyuhel kâfirûn. Lâ a\'büdü mâ ta\'büdûn. Ve lâ entüm âbidûne mâ a\'büd. Ve lâ ene âbidün mâ abedtüm. Ve lâ entüm âbidûne mâ a\'büd. Leküm dînüküm veliye dîn." (De ki: Ey kafirler! Ben sizin taptıklarınıza tapmam. Siz de benim taptığıma tapacak değilsiniz. Ben de sizin taptıklarınıza tapacak değilim. Siz de benim taptığıma tapacak değilsiniz. Sizin dininiz size, benim dinim bana.) İnanç özgürlüğünün açık ifadesidir.',
    source: 'Kuran-ı Kerim, 109. Sure',
    keywords: ['kafirun', 'sure', 'din', 'inanç', 'özgürlük', 'ibadet']
  },
  {
    id: '58',
    category: 'Kuran',
    question: 'Nasr suresi nedir?',
    answer: 'Nasr suresi: "İzâ câe nasrullâhi vel feth. Ve raeytennâse yedhulûne fî dînillâhi efvâcâ. Fe sebbih bi hamdi rabbike vestağfirhü, innehü kâne tevvâbâ." (Allah\'ın yardımı ve fetih geldiğinde, insanların bölük bölük Allah\'ın dinine girdiğini gördüğünde, Rabbini hamd ile tesbih et ve O\'ndan bağışlanma dile. Çünkü O tövbeleri çok kabul edendir.) Bu sure, Mekke\'nin fethini ve İslam\'ın yayılmasını müjdeler.',
    source: 'Kuran-ı Kerim, 110. Sure',
    keywords: ['nasr', 'sure', 'yardım', 'fetih', 'mekke', 'zafer']
  },
  {
    id: '59',
    category: 'Kuran',
    question: 'Alak suresi nedir ve önemi nedir?',
    answer: 'Alak suresi ilk inen suredir (ilk 5 ayeti): "İkra bismi rabbikellezî halak. Halekal insâne min alak. İkra ve rabbükel ekrem. Ellezî alleme bil kalem. Allemel insâne mâ lem ya\'lem." (Yaratan Rabbinin adıyla oku! O, insanı alak\'tan yarattı. Oku! Senin Rabbin en cömert olandır. Kalemle öğretendir. İnsana bilmediğini öğretendir.) İlk vahiy 610 yılında Hira mağarasında gelmiştir. "Oku!" emri İslam\'da ilmin önemini gösterir.',
    source: 'Kuran-ı Kerim, 96. Sure',
    keywords: ['alak', 'sure', 'ikra', 'oku', 'ilk vahiy', 'hira', 'ilim', 'yaratılış']
  },

  // === PEYGAMBERİN HAYATI ===
  {
    id: '60',
    category: 'Siyer',
    question: 'Hicret nedir ve önemi nedir?',
    answer: 'Hicret, Hz. Muhammed\'in (s.a.v.) 622 yılında Mekke\'den Medine\'ye göç etmesidir. Mekke\'deki müşriklerin baskısından kurtulmak ve İslam devletini kurmak amacıyla yapılmıştır. Hz. Ebubekir yol arkadaşı olmuş, Sevr mağarasında üç gün saklanmışlardır. Hicret, İslam tarihinin dönüm noktasıdır ve Hicri takvimin başlangıcıdır. Hz. Ömer döneminde hicri takvim başlatılmıştır. Kuran\'da: "İkinin ikincisi... Allah\'ın yardımı onunla beraberdi." (Tevbe 40)',
    source: 'Siyer, Kuran-ı Kerim',
    keywords: ['hicret', 'mekke', 'medine', 'göç', 'ebubekir', 'sevr', 'takvim', '622']
  },
  {
    id: '61',
    category: 'Siyer',
    question: 'İsra ve Miraç mucizesi nedir?',
    answer: 'İsra: Hz. Peygamber\'in bir gece Mescid-i Haram\'dan Mescid-i Aksa\'ya götürülmesi. Miraç: Mescid-i Aksa\'dan göklere yükselmesi ve Allah\'ın huzuruna çıkması. Bu mucize Recep ayının 27. gecesinde gerçekleşmiştir. Miraçta: Beş vakit namaz farz kılınmış, Bakara suresinin son iki ayeti verilmiş, şirk koşmayan ümmetin bağışlanma müjdesi verilmiştir. Kuran\'da İsra suresinin ilk ayetiyle bildirilmiştir.',
    source: 'Kuran-ı Kerim, İsra 1; Buhari',
    keywords: ['isra', 'miraç', 'gece yolculuğu', 'namaz', 'mucize', 'gökyüzü']
  },
  {
    id: '62',
    category: 'Siyer',
    question: 'Veda Hutbesi nedir?',
    answer: 'Veda Hutbesi, Hz. Peygamber\'in (s.a.v.) hicretin 10. yılında Arafat\'ta okuduğu son hutbedir. 100.000\'den fazla Müslümana hitap etmiştir. Ana mesajları: 1) İnsanlar eşittir, üstünlük takvadadır, 2) Faiz haramdır, 3) Kadın hakları korunmalıdır, 4) Can, mal ve namus dokunulmazdır, 5) Cahiliye adetleri kaldırılmıştır, 6) Kuran ve Sünnet\'e sarılanlar asla sapmaz. "Tebliğ ettim mi?" diye sormuş, sahabe "Evet!" demiştir. "Ya Rabbi şahit ol!" buyurmuştur.',
    source: 'Buhari, Müslim',
    keywords: ['veda', 'hutbe', 'arafat', 'eşitlik', 'hak', 'insan hakları']
  },
  {
    id: '63',
    category: 'Siyer',
    question: 'Bedir Savaşı nedir?',
    answer: 'Bedir Savaşı, 624 yılında (Hicret\'in 2. yılı, Ramazan 17) Müslümanlarla Mekkeli müşrikler arasında yapılan ilk büyük savaştır. 313 Müslüman, 1000 müşrike karşı savaşmış ve büyük bir zafer kazanmıştır. Allah melekleriyle yardım etmiştir: "Hani siz Rabbinizden yardım istiyordunuz da O, \'Ben size birbiri ardınca bin melekle yardım ediyorum\' diye cevap vermişti." (Enfal 9) Bu zafer Müslümanların özgüvenini artırmış ve İslam\'ın yayılmasında dönüm noktası olmuştur.',
    source: 'Kuran-ı Kerim, Enfal 9; Siyer',
    keywords: ['bedir', 'savaş', 'zafer', 'melek', '313', 'müşrik', 'ramazan']
  },
  {
    id: '64',
    category: 'Siyer',
    question: 'Mekke\'nin fethi nasıl gerçekleşti?',
    answer: 'Mekke\'nin fethi 630 yılında (Hicret\'in 8. yılı) gerçekleşmiştir. Hz. Peygamber 10.000 kişilik orduyla Mekke\'ye girmiş, neredeyse kan dökülmeden şehri fethetmiştir. Kabe\'deki 360 put kırılmıştır. Hz. Peygamber genel af ilan etmiştir: "Bugün size kınama yoktur. Gidin, hepiniz serbestsiniz!" Bu, İslam\'ın hoşgörü ve merhametin en büyük örneklerinden biridir. Mekkelilerin çoğu bu af sonrası Müslüman olmuştur.',
    source: 'Siyer, Buhari',
    keywords: ['mekke', 'fetih', 'af', 'put', 'kabe', 'merhamet', '630']
  },

  // === GÜZEL AHLAK ===
  {
    id: '65',
    category: 'Ahlak',
    question: 'Doğruluk (sıdk) hakkında İslam ne diyor?',
    answer: 'Kuran\'da: "Ey iman edenler! Allah\'tan korkun ve doğru sözlü olun." (Ahzab 70) Hz. Peygamber buyurdu: "Doğru olun, doğruluk iyiliğe götürür, iyilik de cennete götürür. Kişi doğru söyleye söyleye Allah katında sıddık (çok doğru) yazılır. Yalandan sakının, yalan kötülüğe götürür, kötülük de cehenneme götürür. Kişi yalan söyleye söyleye Allah katında kezzab (çok yalancı) yazılır." (Buhari)',
    source: 'Buhari, Kuran-ı Kerim',
    keywords: ['doğruluk', 'sıdk', 'yalan', 'dürüstlük', 'cennet', 'cehennem']
  },
  {
    id: '66',
    category: 'Ahlak',
    question: 'Şükür nedir ve nasıl yapılır?',
    answer: 'Şükür, Allah\'ın nimetlerini tanımak ve O\'na minnet duymaktır. Kuran\'da: "Eğer şükrederseniz, elbette size nimetimi artırırım." (İbrahim 7) Şükür üç kısımdır: 1) Kalple şükür: Nimetin Allah\'tan olduğunu bilmek, 2) Dille şükür: Elhamdülillah demek, Allah\'a hamd etmek, 3) Organlarla şükür: Nimetleri Allah\'ın rızasına uygun kullanmak. "İnsanlara teşekkür etmeyen, Allah\'a da şükretmemiş olur." (Tirmizi)',
    source: 'Kuran-ı Kerim, Tirmizi',
    keywords: ['şükür', 'nimet', 'hamd', 'elhamdülillah', 'teşekkür', 'minnet']
  },
  {
    id: '67',
    category: 'Ahlak',
    question: 'İslam\'da sadaka ve infak',
    answer: 'Kuran\'da: "Mallarını Allah yolunda infak edenlerin durumu, yedi başak veren bir dane gibidir; her başakta yüz dane vardır." (Bakara 261) Hz. Peygamber buyurdu: "Sadaka malı eksiltmez." (Müslim) "Yarım hurmayla da olsa cehennemden korunun." (Buhari) Sadaka çeşitleri: Mali sadaka, gülümsemek, güzel söz söylemek, yoldan eziyet kaldırmak, su vermek. "Güler yüz sadakadır." (Tirmizi)',
    source: 'Kuran-ı Kerim, Buhari, Müslim',
    keywords: ['sadaka', 'infak', 'hayır', 'ihsan', 'cömertlik', 'vermek']
  },
  {
    id: '68',
    category: 'Ahlak',
    question: 'Merhamet hakkında İslami görüş',
    answer: 'Hz. Peygamber (s.a.v.): "Merhamet edenlere Rahman olan Allah da merhamet eder. Yerdekilerine merhamet edin ki göktekiler de size merhamet etsin." (Tirmizi) "Merhamet etmeyene merhamet olunmaz." (Buhari) "Komşusu açken tok yatan bizden değildir." (Buhari) Allah\'ın 99 isminden ikisi Rahman (çok merhametli) ve Rahim (çok bağışlayıcı) dir. Kuran\'ın her suresi "Rahman ve Rahim olan Allah\'ın adıyla" başlar.',
    source: 'Buhari, Tirmizi',
    keywords: ['merhamet', 'şefkat', 'rahman', 'rahim', 'iyilik']
  },
  {
    id: '69',
    category: 'Ahlak',
    question: 'Tevazu (alçakgönüllülük) nedir?',
    answer: 'Hz. Peygamber (s.a.v.) buyurdu: "Kim Allah için tevazu gösterirse, Allah onu yükseltir. Kim de kibirlenirse, Allah onu alçaltır." (Müslim) Peygamberimiz tevazunun canlı örneğiydi: Yere oturur, kendi elbisesini yamar, evini süpürür, koyunlarını sağar, ashabıyla birlikte çalışırdı. Kuran\'da: "Allah\'ın kulları yeryüzünde tevazu ile yürürler." (Furkan 63) Kibir ise en büyük günahlardan biridir: "Kalbinde zerre kadar kibir olan cennete giremez."',
    source: 'Müslim, Kuran-ı Kerim',
    keywords: ['tevazu', 'alçakgönüllülük', 'kibir', 'gurur', 'edep']
  },

  // === ÇOCUK EĞİTİMİ ===
  {
    id: '70',
    category: 'Aile',
    question: 'İslam\'da çocuk eğitimi nasıl olmalı?',
    answer: 'Hz. Peygamber (s.a.v.) buyurdu: "Hiçbir baba, çocuğuna güzel terbiyeden daha değerli bir hediye veremez." (Tirmizi) "Çocuklarınıza yedi yaşında namazı emredin, on yaşında kılmazlarsa ikaz edin." (Ebu Davud) Çocuğa: 1) Güzel isim koymak, 2) Kuran öğretmek, 3) Yüzme, atıcılık gibi spor öğretmek, 4) Güzel ahlak ve edep öğretmek, 5) Adil davranmak (çocuklar arası eşitlik), 6) Sevgi ve şefkat göstermek. Hz. Peygamber torunlarını öper ve onlarla oynar, namaza durduğunda sırtına çıkan torununu sabırla indirirdi.',
    source: 'Tirmizi, Ebu Davud',
    keywords: ['çocuk', 'eğitim', 'terbiye', 'aile', 'namaz', 'edep', 'sevgi']
  },

  // === İLİM ===
  {
    id: '71',
    category: 'İlim',
    question: 'İslam\'da ilim ve bilginin önemi',
    answer: 'Kuran\'ın ilk emri "Oku!" (İkra) dur. "Hiç bilenlerle bilmeyenler bir olur mu?" (Zümer 9) Hz. Peygamber: "İlim öğrenmek her Müslümana farzdır." (İbn Mace) "Beşikten mezara kadar ilim öğreniniz." "Alimler peygamberlerin varisleridir." (Ebu Davud) "İlim Çin\'de de olsa gidiniz alınız." İslam medeniyeti bu ilim anlayışıyla cebir, algoritmayı, optik bilimini, tıbbı, astronomiyi geliştirmiştir. Baytül Hikme (Bağdat), Endülüs medreseleri ilim merkezleri olmuştur.',
    source: 'İbn Mace, Kuran-ı Kerim',
    keywords: ['ilim', 'bilgi', 'oku', 'ikra', 'öğrenme', 'alim', 'medrese']
  },

  // === SAĞLIK ===
  {
    id: '72',
    category: 'Sağlık',
    question: 'İslam\'da sağlığın önemi',
    answer: 'Hz. Peygamber (s.a.v.) buyurdu: "İki nimet vardır, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit." (Buhari) "Beş şeyi, beş şeyden önce değerlendir: Gençliğini yaşlılıktan önce, sağlığını hastalıktan önce, zenginliğini fakirlikten önce, boş vaktini meşguliyetten önce, hayatını ölümden önce." Temizlik: "Temizlik imanın yarısıdır." (Müslim) Misvak kullanmak, abdest almak, gusül yapmak İslam\'ın temizlik kurallarıdır. "Tedavi olun, Allah her hastalığa bir şifa kılmıştır." (Ebu Davud)',
    source: 'Buhari, Müslim',
    keywords: ['sağlık', 'temizlik', 'hastalık', 'şifa', 'tedavi', 'misvak']
  },

  // === EZAN ===
  {
    id: '73',
    category: 'İbadet',
    question: 'Ezan nedir ve nasıl okunur?',
    answer: 'Ezan, namaz vaktini bildiren çağrıdır. "Allahu ekber" (4 kere), "Eşhedü en la ilahe illallah" (2 kere), "Eşhedü enne Muhammeden resulullah" (2 kere), "Hayye ales salah" (2 kere), "Hayye alel felah" (2 kere), "Allahu ekber" (2 kere), "La ilahe illallah" (1 kere). Sabah ezanında "Hayye alel felah"tan sonra "Essalatü hayrün minen nevm" (Namaz uykudan hayırlıdır) eklenir. İlk müezzin Bilal-i Habeşi\'dir.',
    source: 'Buhari, Müslim',
    keywords: ['ezan', 'müezzin', 'bilal', 'namaz', 'çağrı', 'allahu ekber']
  },
  {
    id: '74',
    category: 'İbadet',
    question: 'Ezan duası ne okunur?',
    answer: 'Ezan dinlerken müezzinin söyledikleri tekrar edilir. "Hayye ales salah" ve "Hayye alel felah" yerine "La havle vela kuvvete illa billahil aliyyil azim" denir. Ezandan sonra salavat getirilir ve şu dua okunur: "Allahümme Rabbe hazihid da\'vetit tammeti ves salatil kaimeti, ati Muhammeden el vesîlete vel fazîlete veddereceter rafîate veb\'ashü makamen mahmuden ellezî vea\'dtehü." Hz. Peygamber: "Kim ezan duasını okursa, kıyamette şefaatim ona helal olur." (Buhari)',
    source: 'Buhari',
    keywords: ['ezan', 'dua', 'salavat', 'şefaat', 'müezzin']
  },

  // === İSLAM TARİHİ (EK) ===
  {
    id: '75',
    category: 'Tarih',
    question: 'Endülüs İslam medeniyeti nedir?',
    answer: 'Endülüs (İspanya), 711-1492 yılları arasında Müslümanların hakimiyetinde kalmıştır. Kurtuba, dünyanın en büyük ve en aydınlık şehriydi. Kurtuba Camii, Elhamra Sarayı mimari şaheserlerdir. Bilim: İbn Rüşd (felsefe), İbn Zühr (tıp), İbn Firnas (uçuş deneyi), Zerkali (astronomi). Kurtuba Üniversitesi Avrupa\'ya ilim ışığı saçmıştır. Hristiyanlar, Müslümanlar ve Yahudiler asırlarca barış içinde yaşamıştır (Convivencia). 1492\'de Granada\'nın düşmesiyle Endülüs dönemi sona ermiştir.',
    source: 'İslam Tarihi',
    keywords: ['endülüs', 'ispanya', 'kurtuba', 'elhamra', 'ibn rüşd', 'medeniyet']
  },
  {
    id: '76',
    category: 'Tarih',
    question: 'Osmanlı Devleti ve İslam',
    answer: 'Osmanlı Devleti (1299-1922) İslam tarihinin en uzun ömürlü devletlerinden biridir. Hilafet makamını taşımıştır. Fatih Sultan Mehmet 1453\'te İstanbul\'u fethetmiştir. Mimar Sinan\'ın eserleri (Süleymaniye, Selimiye) İslam mimarisinin zirvesidir. Osmanlı\'da: İlim geleneği (medreseler), vakıf sistemi, adalet sistemi, hoşgörü (Gavur İmparatorluk yerine "Millet Sistemi"). Kanuni Sultan Süleyman döneminde en geniş sınırlara ulaşmıştır. İslam\'ın yayılmasında ve korunmasında büyük rol oynamıştır.',
    source: 'Osmanlı Tarihi',
    keywords: ['osmanlı', 'istanbul', 'fatih', 'mimar sinan', 'hilafet', 'tarih']
  },

  // === KURAN KIRALARI ===
  {
    id: '77',
    category: 'Kuran',
    question: 'Hz. Yusuf kıssası',
    answer: 'Hz. Yusuf kıssası Kuran\'ın en güzel kıssası (Ahsenül Kasas) olarak anılır. Rüya tabiri yeteneği olan Hz. Yusuf, kardeşleri tarafından kuyuya atılmış, Mısır\'a köle olarak satılmış, iftiraya uğramış ve hapse girmiştir. Ancak sabrıyla yükselerek Mısır\'ın hazine bakanı olmuştur. Sonunda ailesine kavuşmuş ve kardeşlerini bağışlamıştır. Sabır, tevekkül, iffet ve bağışlama dersleri içerir. Kuran\'da Yusuf suresi (12. sure) tamamen bu kıssaya ayrılmıştır.',
    source: 'Kuran-ı Kerim, Yusuf Suresi',
    keywords: ['yusuf', 'kıssa', 'mısır', 'rüya', 'sabır', 'kardeş', 'kuyu']
  },
  {
    id: '78',
    category: 'Kuran',
    question: 'Hz. Musa ve Firavun kıssası',
    answer: 'Hz. Musa, Kuran\'da en çok adı geçen peygamberdir. Firavun\'un zulmünden kurtularak büyümüş, Allah tarafından peygamber seçilmiştir. Asası yılan olan, Kızıldeniz\'i yaran mucizeler göstermiştir. Tûr dağında Allah ile konuşmuş (Kelimullah) ve İsrailoğullarına Tevrat verilmiştir. Firavun ve ordusu denizde boğulmuştur: "Bugün seni bedeninle kurtaracağız ki, senden sonrakilere ibret olasın." (Yunus 92) Kıssa: İman, sabır, zulme karşı direnme.',
    source: 'Kuran-ı Kerim',
    keywords: ['musa', 'firavun', 'mısır', 'asa', 'deniz', 'tevrat', 'mucize']
  },
  {
    id: '79',
    category: 'Kuran',
    question: 'Hz. İbrahim\'in hikayeleri',
    answer: 'Hz. İbrahim (Halilullah - Allah\'ın dostu), tevhidin sembolüdür. Yıldızları, ayı ve güneşi putlaştıranlara karşı "Ben batanları sevmem" demiştir. Putları kırarak kavmine hesap sormuştur. Ateşe atılmış ama Allah ateşi serinlik kılmıştır: "Ey ateş! İbrahim\'e serin ve esenlik ol!" (Enbiya 69) Oğlu İsmail\'i kurban etmeye razı olmuş, Allah koç göndererek onu kurtarmıştır (Kurban Bayramı). Oğlu İsmail ile Kabe\'yi inşa etmiştir. Hac ibadetinin kökenindeki peygamberdir.',
    source: 'Kuran-ı Kerim',
    keywords: ['ibrahim', 'halilullah', 'put', 'ateş', 'kabe', 'ismail', 'kurban']
  },

  // === GÜNLÜK HAYAT ===
  {
    id: '80',
    category: 'Günlük Hayat',
    question: 'Sabah ve akşam zikirleri nelerdir?',
    answer: 'Sabah ve akşam (güneş doğduktan ve ikindiden sonra) zikirleri: 1) 3 kere İhlas, Felak, Nas sureleri, 2) Ayetel Kürsi, 3) "Sabahladık ve mülk Allah\'ındır" duaları, 4) 100 kere Sübhanallahi ve bihamdihi, 5) 100 kere Estağfirullah, 6) 100 kere La ilahe illallah, 7) Salavat. Hz. Peygamber bu zikirlere çok önem vermiştir. "Kim sabah ve akşam bunları söylerse, hiç kimse onun getirdiğinden daha faziletlisini getiremez." (Müslim)',
    source: 'Müslim, Buhari',
    keywords: ['sabah', 'akşam', 'zikir', 'vird', 'dua', 'günlük']
  },
  {
    id: '81',
    category: 'Günlük Hayat',
    question: 'Tuvalete girerken ve çıkarken ne söylenir?',
    answer: 'Tuvalete girerken sol ayakla girilir ve "Allahümme innî eûzü bike minel hubsi vel habâis" (Allah\'ım! Pislikten ve şer olan şeylerden sana sığınırım) denir. Tuvalettan çıkarken sağ ayakla çıkılır ve "Gufrânek, elhamdülillahillezî ezhebe annil ezâ ve âfânî" (Bağışlamanı dilerim. Benden ezayı gideren ve bana afiyet veren Allah\'a hamdolsun) denir.',
    source: 'Buhari, Tirmizi',
    keywords: ['tuvalet', 'dua', 'adab', 'temizlik', 'günlük']
  },
  {
    id: '82',
    category: 'Günlük Hayat',
    question: 'Yolculuk duası nedir?',
    answer: 'Yolculuğa çıkarken: "Sübhânellezî sehhara lenâ hâzâ ve mâ künnâ lehû mukrinîn ve innâ ilâ Rabbinâ lemünkalibûn. Allahümme innî es\'elüke fî seferî hâzet tekva vel ame\'leterzâhü ve yessir lenâ seferanâ hâzâ vatvî annâ bu\'deh." (Bunu bizim hizmetimize veren Allah\'ı tenzih ederiz. Yoksa biz buna güç yetiremezdik. Şüphesiz biz Rabbimize döneceğiz. Allah\'ım! Bu yolculuğumuzda senden takva ve rızana uygun ameller dileriz.) Bir vasıtaya binince 3 kere Allahu ekber söylenir.',
    source: 'Müslim, Tirmizi',
    keywords: ['yolculuk', 'seyahat', 'dua', 'vasıta', 'araba', 'uçak']
  },

  // === DİĞER ÖNEMLİ KONULAR ===
  {
    id: '83',
    category: 'İbadet',
    question: 'İtikaf nedir?',
    answer: 'İtikaf, bir camide ibadet niyetiyle belirli süre kalmaktır. Ramazan\'ın son on gününde yapılması sünnet-i müekkededir. Hz. Peygamber her Ramazan\'ın son on gününde itikafa girerdi. İtikaf yapan kişi camide kalır, namaz kılar, Kuran okur, zikir ve dua eder. Zorunlu ihtiyaçlar dışında camiden çıkmaz. İtikaf, dünyevi meşguliyetlerden uzaklaşarak tamamen ibadete yönelmektir.',
    source: 'Buhari, Müslim',
    keywords: ['itikaf', 'cami', 'ramazan', 'ibadet', 'son on gün']
  },
  {
    id: '84',
    category: 'İbadet',
    question: 'Sadaka-i cariye nedir?',
    answer: 'Sadaka-i cariye, sevabı kesintisiz devam eden sadakadır. Hz. Peygamber buyurdu: "İnsan öldüğünde ameli kesilir, ancak üç şey müstesna: 1) Sadaka-i cariye, 2) Faydalanılan ilim, 3) Kendisine dua eden salih evlat." (Müslim) Sadaka-i cariye örnekleri: Cami, okul, çeşme, kuyu, yol yapmak, ağaç dikmek, hayır kurumları kurmak, Kuran ve ilmi eserler bırakmak.',
    source: 'Müslim',
    keywords: ['sadaka-i cariye', 'devamlı', 'ölüm', 'hayır', 'sevap', 'ilim']
  },
  {
    id: '85',
    category: 'Dua',
    question: 'Sıkıntı ve dert için hangi dualar okunur?',
    answer: 'Sıkıntı duaları: 1) "La ilahe illallahul azîmul halîm. La ilahe illallahu Rabbul arşil azîm. La ilahe illallahu Rabbus semavati ve Rabbul ardı ve Rabbul arşil kerîm." (Buhari) 2) "Allahümme rahmeteke ercû, felâ tekilnî ilâ nefsî tarfete aynin ve aslih lî şe\'nî küllehû, lâ ilâhe illâ ente." (Ebu Davud) 3) Hz. Yunus\'un duası: "Lâ ilâhe illâ ente sübhâneke innî küntü minez zâlimîn." (Enbiya 87) Bu dua çok etkilidir. Hz. Peygamber: "Zunnûn\'un (Yunus\'un) duası ile dua eden hiçbir Müslüman yoktur ki Allah ona icabet etmesin."',
    source: 'Buhari, Ebu Davud',
    keywords: ['sıkıntı', 'dert', 'keder', 'dua', 'yunus', 'yardım', 'rahmet']
  },
  {
    id: '86',
    category: 'Dua',
    question: 'Yatarken okunan dualar nelerdir?',
    answer: 'Yatarken okunacak dualar: 1) Ayetel Kürsi — "Kim yatarken Ayetel Kürsi\'yi okursa, Allah ona bir koruyucu görevlendirir." (Buhari) 2) İhlas, Felak, Nas sureleri 3 kere okunarak avuçlara üflenir ve vücut mesh edilir. 3) "Bismikellahümme emûtü ve ahyâ" (Buhari) 4) "Allahümme kınî azâbeke yevme teb\'asü ibâdek" (Allah\'ım! Kullarını dirilttiğin gün beni azabından koru) (Ebu Davud) 5) Bakara suresinin son iki ayeti (Amenerrasulü) — "Kim gece bu iki ayeti okursa, ona yeter." (Buhari)',
    source: 'Buhari, Ebu Davud',
    keywords: ['gece', 'uyku', 'dua', 'yatmak', 'ayetel kürsi', 'koruma']
  },
  {
    id: '87',
    category: 'Dua',
    question: 'Cenaze duası (tekbir arasında okunanlar)',
    answer: 'Cenaze namazında 4 tekbir alınır: 1. Tekbirden sonra: Sübhaneke duası (ve la ilahe gayrük eklenir). 2. Tekbirden sonra: Salli-Barik duaları. 3. Tekbirden sonra: Cenaze duası: "Allahümmağfir li hayyinâ ve meyyitinâ ve şâhidinâ ve gâibinâ ve sağîrinâ ve kebîrinâ ve zekerinâ ve ünsânâ. Allahümme men ahyeytehü minnâ fe ahyihî alel islâm, ve men teveffeytehü minnâ fe teveffehü alel îmân." 4. Tekbirden sonra: Selam verilir.',
    source: 'İlmihal, Hadis',
    keywords: ['cenaze', 'namaz', 'tekbir', 'dua', 'ölü', 'defin']
  },

  // === İSLAMİ KAVRAMLAR ===
  {
    id: '88',
    category: 'Kavramlar',
    question: 'Takva nedir?',
    answer: 'Takva, Allah\'tan korkup sakınmak ve O\'nun emirlerine uymaktır. Hz. Peygamber kalbine işaret ederek: "Takva buradadır" buyurmuştur. Kuran\'da: "Allah katında en şerefliniz, en takvalı olanınızdır." (Hucurat 13) Takva, günahlardan kaçınmak, ibadetlere devam etmek, dinin ahkamına uymak ve sürekli Allah bilincinde olmaktır. Muttaki (takva sahibi) olanlar Kuran\'da cennetle müjdelenmiştir.',
    source: 'Kuran-ı Kerim, Hucurat 13',
    keywords: ['takva', 'allah korkusu', 'sakınma', 'iman', 'muttaki']
  },
  {
    id: '89',
    category: 'Kavramlar',
    question: 'Kader ve kazaya iman nedir?',
    answer: 'Kader, Allah\'ın ezelden ebede kadar olacak her şeyi bilmesi ve takdir etmesidir. Kaza, kaderde olanın gerçekleşmesidir. İmanın altıncı şartıdır. "Şüphesiz biz her şeyi bir ölçüye göre yarattık." (Kamer 49) İnsan irade sahibidir ve tercih yapabilir, ancak Allah tüm tercihleri bilir. Kadere iman; insanı musibetlerde sabırlı, nimetlerde şükürlü yapar. Hz. Peygamber: "Başına gelen seni kaçıracak değildi, seni kaçıran da başına gelecek değildi." (Tirmizi)',
    source: 'Kuran-ı Kerim, Tirmizi',
    keywords: ['kader', 'kaza', 'takdir', 'irade', 'iradet', 'iman']
  },
  {
    id: '90',
    category: 'Kavramlar',
    question: 'Sünnet nedir ve çeşitleri nelerdir?',
    answer: 'Sünnet, Hz. Peygamber\'in (s.a.v.) sözleri, fiilleri ve onaylarıdır. Çeşitleri: 1) Kavli sünnet: Sözleri (hadisler), 2) Fiili sünnet: Yaptıkları (namazı nasıl kıldığı gibi), 3) Takriri sünnet: Gördüğü halde sustuğu, onayladığı davranışlar. Hüküm olarak: Sünnet-i müekkede (kuvvetli sünnet, terk edilmemeli), Sünnet-i gayr-i müekkede (zayıf sünnet, yapılması tavsiye edilir). Hz. Peygamber: "Kim sünnetime yapışırsa, iki şehid ecri alır." (Müslim)',
    source: 'İlmihal',
    keywords: ['sünnet', 'peygamber', 'hadis', 'kavli', 'fiili', 'takriri']
  },
  {
    id: '91',
    category: 'Kavramlar',
    question: 'Bid\'at nedir?',
    answer: 'Bid\'at, dinde olmayan bir şeyi dindenmiş gibi göstermektir. Hz. Peygamber: "İşlerin en kötüsü uydurulanlardır. Her uydurulmuş şey bid\'attir ve her bid\'at sapıklıktır." (Müslim) Bid\'at iki kısımdır: 1) Dinde bid\'at (haram olan): Dini ibadetlere ilave yapmak veya çıkarmak, 2) Dünyevi bid\'at (mubah olan): Teknoloji, ulaşım gibi hayatı kolaylaştıran yenilikler. Kaçınılması gereken bid\'atler, dinin aslını bozan yeniliklerdir.',
    source: 'Müslim',
    keywords: ['bidat', 'yenilik', 'uydurma', 'din', 'sünnet', 'sapıklık']
  },

  // === CENNET VE CEHENNEM ===
  {
    id: '92',
    category: 'Ahiret',
    question: 'Cennet hakkında bilgi',
    answer: 'Cennet 8 kattan oluşur. En yücesi Firdevs\'tir. Kuran\'da cennet tasvirleri: Altından nehirler akan bahçeler, süt, bal ve şarap nehirleri (sarhoşluk vermeyen), misk kokulu çeşmeler, ipek giysiler, altın koltuklar, huriler, servis, meyveler. "Hiçbir göz görmedi, hiçbir kulak duymadı, hiçbir kalbe doğmadı ki, Allah onlar için ne hazırlamıştır." (Buhari) Cennetin en büyük nimeti: Allah\'ı görmek (rüyet). "O gün yüzler ışıl ışıl parlayacak, Rablerine bakacaklardır." (Kıyame 22-23)',
    source: 'Kuran-ı Kerim, Buhari',
    keywords: ['cennet', 'firdevs', 'nimet', 'ahiret', 'ödül', 'rüyet']
  },
  {
    id: '93',
    category: 'Ahiret',
    question: 'Cehennem hakkında bilgi',
    answer: 'Cehennem 7 tabakadan oluşur. İtaat etmeyenler ve kafirler için hazırlanmıştır. "Ey iman edenler! Yakıtı insanlar ve taşlar olan ateşten kendinizi ve ailenizi koruyun." (Tahrim 6) Cehennemde: Yakıcı ateş, kaynar su (hamîm), zakkum ağacı, zincirler. Günahkar müminler cezalarını çektikten sonra çıkacaklardır. Kafirler ise ebedi kalacaktır. Cehennemden korunmak için: İman, salih amel, tövbe, Allah\'ın rahmetine sığınma.',
    source: 'Kuran-ı Kerim, Tahrim 6',
    keywords: ['cehennem', 'ateş', 'azap', 'ceza', 'ahiret', 'zakkum']
  },

  // === ÖZEL KONULAR ===
  {
    id: '94',
    category: 'Özel',
    question: 'Kuran dinlemenin fazileti',
    answer: 'Kuran\'da: "Kuran okunduğunda onu dinleyin ve susun ki, belki merhamet olunursunuz." (Araf 204) Kuran dinlemek ibadettir. Hz. Peygamber sahabelerden Kuran dinlemeyi severdi. İbn Mesud\'a: "Bana Kuran oku" demiş, Nisa suresinden okununca gözlerinden yaşlar akmıştır. Kuran\'ın sesli ve güzel okunması (tertil) önerilmiştir: "Kuran\'ı güzel sesle (ve tecvid ile) okuyun." (Ebu Davud) Kuran tilaveti kalplere huzur, ruhlara şifa verir.',
    source: 'Kuran-ı Kerim, Buhari',
    keywords: ['kuran', 'dinleme', 'tilâvet', 'okuma', 'fazilet', 'huzur']
  },
  {
    id: '95',
    category: 'Özel',
    question: 'Nazar (göz değmesi) ve rukye',
    answer: 'Nazar (göz değmesi) hakikattir. Hz. Peygamber buyurdu: "Göz değmesi haktır. Eğer kaderi geçecek bir şey olsaydı, göz değmesi geçerdi." (Müslim) Korunma yolları: 1) Sabah-akşam zikirleri, 2) İhlas, Felak, Nas sureleri, 3) Ayetel Kürsi, 4) "Bismillahillezi la yedurru measmihi şey\'ün fil ardı ve la fis semai ve hüves semiül alîm" (3 kere), 5) Maşallah ve Besmele söylemek. Rukye (şer\'i dua ile tedavi) meşrudur. Muska, büyü, falcılık ise haramdır.',
    source: 'Müslim, Buhari',
    keywords: ['nazar', 'göz', 'rukye', 'koruma', 'ihlas', 'felak', 'nas']
  },
  {
    id: '96',
    category: 'Özel',
    question: 'İslam\'da rüya ve tabiri',
    answer: 'Hz. Peygamber buyurdu: "Salih (doğru) rüya, peygamberliğin kırk altı cüzünden biridir." (Buhari) Rüya türleri: 1) Salih (sadık) rüya: Allah\'tan gelen doğru rüya, 2) Şeytani rüya: Korkutucu, rahatsız edici, 3) Nefsi rüya: Günlük düşüncelerin yansıması. Adabı: İyi rüya görünce Allah\'a hamdedilir ve sevenlere anlatılır. Kötü rüya görünce: Sol tarafa 3 kere tükürülür, Euzü çekilir, kimseye anlatılmaz, yatış yönü değiştirilir.',
    source: 'Buhari',
    keywords: ['rüya', 'tabir', 'uyku', 'salih', 'şeytan', 'yorum']
  },
  {
    id: '97',
    category: 'İbadet',
    question: 'Bayram namazı nasıl kılınır?',
    answer: 'Bayram namazı vaciptir (Hanefi) ve cemaatle kılınır. İki rekattır. 1. Rekat: Tekbir alınır (iftitah tekbiri), ardından 3 zevaid tekbiri alınır (eller her birinde kaldırılır). Fatiha ve sure okunur, rüku ve secdeler yapılır. 2. Rekat: Fatiha ve sure okunur, sonra 3 zevaid tekbiri alınır, ardından rüku yapılır. Namazdan sonra hutbe okunur (Cuma\'nın aksine namaz hutbeden öncedir). Bayram namazı sabah namazından sonra, kuşluk vaktinde kılınır.',
    source: 'İlmihal',
    keywords: ['bayram', 'namaz', 'tekbir', 'vacip', 'cemaat', 'rekat']
  },
  {
    id: '98',
    category: 'Dua',
    question: 'Peygamberimizin en çok yaptığı dua',
    answer: 'Hz. Peygamber\'in (s.a.v.) en çok yaptığı dualar: 1) "Rabbenâ âtinâ fid dünyâ haseneten ve fil âhireti haseneten ve kınâ azâben nâr." (Bakara 201) 2) "Yâ mukallibel kulûb, sebbit kalbî alâ dînik." (Ey kalpleri çeviren! Kalbimi dinin üzere sabit kıl.) (Tirmizi) 3) "Allahümme innî eûzü bike minel hemmi vel hazen." (Allah\'ım! Keder ve hüzünden sana sığınırım.) (Buhari) 4) "Allahümme innî es\'elükel afve vel âfiye." (Allah\'ım! Senden af ve afiyet dilerim.) (Tirmizi)',
    source: 'Buhari, Tirmizi',
    keywords: ['peygamber', 'dua', 'en çok', 'rabbena', 'kalp', 'sığınma']
  },
  {
    id: '99',
    category: 'Kavramlar',
    question: 'İslam\'da hayvan hakları',
    answer: 'İslam hayvanlara merhameti emreder. Hz. Peygamber: "Bir kadın bir kediyi hapsettiği için cehenneme girdi." (Buhari) "Bir adam susuz bir köpeğe su verdiği için bağışlandı." (Buhari) "Her canlıya iyilikte bulunmak sadakadır." (Buhari) Kuran\'da: "Yeryüzünde yürüyen hiçbir hayvan ve iki kanadıyla uçan hiçbir kuş yoktur ki, sizin gibi birer ümmet olmasınlar." (Enam 38) Hayvan hakları: Beslenmesi, eziyet edilmemesi, aşırı yük yüklenmemesi, hedef olarak kullanılmaması.',
    source: 'Buhari, Kuran-ı Kerim',
    keywords: ['hayvan', 'hak', 'merhamet', 'kedi', 'köpek', 'eziyet']
  },
  {
    id: '100',
    category: 'Kuran',
    question: 'Amenerrasulü nedir?',
    answer: 'Amenerrasulü, Bakara suresinin son iki ayetidir (285-286). Hz. Peygamber: "Kim gece Bakara suresinin son iki ayetini okursa, bu onun için yeterlidir." (Buhari) 285. Ayet: "Peygamber, Rabbinden kendisine indirilene iman etti, müminler de. Her biri Allah\'a, meleklerine, kitaplarına ve peygamberlerine iman etti..." 286. Ayet: "Allah hiçbir kimseye gücünün yetmeyeceği şeyi yüklemez..." Miraç gecesinde Peygamberimize doğrudan verilmiş ayetlerdendir.',
    source: 'Kuran-ı Kerim, Bakara 285-286',
    keywords: ['amenerrasulü', 'bakara', 'son iki ayet', '285', '286', 'gece', 'fazilet']
  },

  // ══════════════════════════════════════
  // İSLAM TARİHİ VE MEDENİYET
  // ══════════════════════════════════════
  {
    id: '101',
    category: 'Tarih',
    question: 'Emeviler ve Abbasiler dönemi hakkında bilgi',
    answer: 'Emeviler (661-750): Hz. Muaviye tarafından kuruldu. Başkent Şam. İslam devletinin sınırları İspanya\'dan Çin\'e kadar genişledi. Ömer bin Abdülaziz adaletli yönetimiyle tanınır (beşinci halife). Kerbela olayı (680) bu dönemde yaşandı. Arapçayı resmi dil yaptılar. Abbasiler (750-1258): Ebu\'l-Abbas es-Seffah tarafından kuruldu. Başkent Bağdat. İslam\'ın altın çağı bu dönemde yaşandı. Beytül Hikme (Bilgelik Evi) kuruldu — Yunanca, Farsça, Hintçe eserler Arapça\'ya çevrildi. Harun Reşid ve Me\'mun dönemleri zirvedir. 1258\'de Moğol istilasıyla yıkıldı.',
    source: 'İslam Tarihi',
    keywords: ['emevi', 'abbasi', 'muaviye', 'bağdat', 'şam', 'altın çağ', 'tarih']
  },
  {
    id: '102',
    category: 'Tarih',
    question: 'Endülüs (İslam İspanyası) hakkında bilgi',
    answer: 'Endülüs (711-1492): Tarık bin Ziyad\'ın 711\'de İspanya\'yı fethiyle başladı. Tarık ordusuyla Cebelitarık Boğazı\'nı geçti (Cebelitarık = Tarık\'ın Dağı). Kurtuba, Gırnata, İşbiliye büyük şehirlerdi. Kurtuba Ulu Camii mimari şaheseri. Kurtuba kütüphanesinde 400.000+ el yazması vardı — Avrupa\'nın en büyüğü. İbn Rüşd (felsefe), İbnü\'l-Arabi (tasavvuf), İbn Hazm (fıkıh), Zehravi (cerrahi) gibi alimler yetişti. Müslümanlar, Hristiyanlar ve Yahudiler birlikte yaşadı (convivencia). 1492\'de Gırnata\'nın düşmesiyle sona erdi. Avrupa Rönesansı\'na büyük katkı sağladı.',
    source: 'İslam Tarihi',
    keywords: ['endülüs', 'ispanya', 'tarık', 'kurtuba', 'gırnata', 'medeniyet', 'bilim']
  },
  {
    id: '103',
    category: 'Kavramlar',
    question: 'Bid\'at nedir? Çeşitleri nelerdir?',
    answer: 'Bid\'at, Hz. Peygamber döneminde olmayıp sonradan dine eklenen uygulamalardır. Hz. Peygamber: "Her bid\'at dalalettir (sapıklıktır)" (Müslim). İmam Şafii bid\'atı ikiye ayırmıştır: 1) Bid\'at-ı Hasene (güzel bid\'at): Kuran\'a ve Sünnete aykırı olmayan yenilikler — teravih namazının cemaatle kılınması (Hz. Ömer düzenledi), Kuran\'a hareke konulması, hadis kitaplarının tasnifi. Hz. Ömer: "Bu ne güzel bid\'at!" demiştir. 2) Bid\'at-ı Seyyie (kötü bid\'at): İnanç ve ibadette Kuran-Sünnet\'e aykırı uygulamalar — bunlar reddedilir. Alimler arasında bid\'at tanımı ve kapsamı konusunda farklı görüşler vardır.',
    source: 'Müslim, İslam Fıkhı',
    keywords: ['bidat', 'yenilik', 'sünnet', 'hasene', 'seyyie', 'dalaet']
  },
  {
    id: '104',
    category: 'Kavramlar',
    question: 'İslam\'da şefaat nedir?',
    answer: 'Şefaat, kıyamet gününde Allah\'ın izniyle peygamberlerin ve salih kulların günahkâr müminlere yardım etmesidir. Büyük Şefaat (Şefaat-i Uzma): Mahşer meydanında insanlar sıkıntıdan bunaldığında Hz. Muhammed\'in hesabın başlaması için şefaat etmesi — Makam-ı Mahmud. Hz. Peygamber: "Şefaatim ümmetimin büyük günah sahipleri içindir" (Tirmizi). Şefaat edecekler: Peygamberler, alimler, şehitler, hafızlar, Kuran. Şefaatin şartları: 1) Allah\'ın izni: "Allah\'ın izni olmadan katında şefaat edecek olan kimdir?" (Bakara 255). 2) Allah\'ın razı olması. 3) Şirk koşmamış olmak. Mutezile şefaati kabul etmez, Ehl-i Sünnet kabul eder.',
    source: 'Bakara 255, Tirmizi',
    keywords: ['şefaat', 'kıyamet', 'peygamber', 'mahmud', 'günah', 'af']
  },
  {
    id: '105',
    category: 'Kuran',
    question: 'Kuran\'da kıssa nedir? Önemli kıssalar nelerdir?',
    answer: 'Kıssa, Kuran\'da anlatılan öğretici tarihi olaylardır. "Kıssalarda akıl sahipleri için ibretler vardır" (Yusuf 111). Önemli kıssalar: 1) Hz. Yusuf kıssası — sabır, iffet, af (Yusuf Suresi, "kıssaların en güzeli"). 2) Hz. Musa-Firavun — zulme karşı direniş, İsrailoğullarının kurtuluşu. 3) Hz. İbrahim — tevhid mücadelesi, ateşe atılma, Kâbe\'nin inşası. 4) Ashâb-ı Kehf — iman uğruna mağaraya sığınma, 309 yıl uyuma (Kehf Suresi). 5) Hz. Nuh — tufan, sabır, davet. 6) Hz. Süleyman — saltanat, cinler, Belkıs. 7) Ashâb-ı Uhdud — ateş çukurlarına atılan müminler (Büruc Suresi). Kıssaların amacı: İbret almak, teselli, iman gücü.',
    source: 'Kuran-ı Kerim',
    keywords: ['kıssa', 'hikaye', 'yusuf', 'musa', 'ibrahim', 'kehf', 'ibret']
  },
  {
    id: '106',
    category: 'Kavramlar',
    question: 'Kabir hayatı (Berzah) hakkında bilgi',
    answer: 'Berzah, ölümden kıyamete kadar süren ara dönemdir. "Onların gerisinde, tekrar dirilecekleri güne kadar bir berzah vardır" (Müminun 100). Kabir sorgusu: Münker ve Nekir adlı iki melek gelip sorar: "Rabbin kim? Dinin ne? Peygamberin kim?" Mümin rahatça cevaplar, kabri genişler, cennet bahçesi olur. Kafir cevap veremez, kabri daralır, azap başlar. Hz. Peygamber: "Kabir ya cennet bahçelerinden bir bahçe ya da cehennem çukurlarından bir çukurdur" (Tirmizi). Kabir azabı Ehl-i Sünnet\'e göre haktır. Ölüye fayda veren ameller: Dua, sadaka-i cariye, faydalı ilim, hayırlı evlat (Müslim).',
    source: 'Müminun 100, Tirmizi, Müslim',
    keywords: ['kabir', 'berzah', 'münker', 'nekir', 'sorgu', 'ölüm', 'azap']
  },
  {
    id: '107',
    category: 'Dua',
    question: 'İstihare namazı nedir ve nasıl kılınır?',
    answer: 'İstihare, önemli konularda karar vermeden önce Allah\'tan hayırlısını isteme ibadetidir. Nasıl kılınır: 1) İki rekat nafile namaz kılınır (birinci rekatta Kafirun, ikincide İhlas okunması tavsiye edilir). 2) Namazdan sonra İstihare duası okunur: "Allahümme innî estehîruke bi ilmike ve estakdiruke bi kudretike..." (Allah\'ım! İlminle senden hayırlısını isterim, kudretinle senden güç isterim...). 3) Normal hayatına devam edilir — işler kolaylaşırsa hayırlı, zorlaşırsa hayırsız olarak kabul edilir. İstihare rüyayla sınırlı değildir. 7 gece arka arkaya yapılabilir. Hz. Peygamber: "Biriniz bir işe azmettiğinde iki rekat namaz kılsın..." (Buhari).',
    source: 'Buhari',
    keywords: ['istihare', 'namaz', 'karar', 'hayırlı', 'dua', 'danışma']
  },
  {
    id: '108',
    category: 'Kavramlar',
    question: 'Müslümana fayda veren ibadetler: Nafile ibadetler',
    answer: 'Nafile (sünnet/mendup) ibadetler, farzların dışında yapılan gönüllü ibadetlerdir. Namaz: Teheccüd (gece namazı — nafilelerin en faziletlisi), Duhâ (kuşluk namazı, 2-8 rekat), Evvâbin (akşamdan sonra 6 rekat), Tahiyyetü\'l-mescid (camiye girince 2 rekat), sünnet-i revâtib (vakit namazlarının sünnetleri). Oruç: Pazartesi-Perşembe, Eyyâm-ı bîd (her ayın 13-14-15\'i), Şevval orucu (6 gün), Arefe günü, Aşure (9-10 Muharrem). Sadaka: "Her tesbih sadakadır, her tekbir sadakadır, iyiliği emretmek sadakadır, kötülükten nehyetmek sadakadır" (Müslim). Zikir: Sabah-akşam tesbihatı, salavat. Bu ibadetler farzdaki eksiklikleri tamamlar ve kulun derecesini yükseltir.',
    source: 'Buhari, Müslim, Tirmizi',
    keywords: ['nafile', 'sünnet', 'teheccüd', 'duha', 'oruç', 'sadaka', 'zikir']
  },
  {
    id: '109',
    category: 'Kuran',
    question: 'Yasin Suresi\'nin fazileti ve içeriği',
    answer: 'Yasin Suresi, Kuran\'ın 36. suresi olup 83 ayettir. Hz. Peygamber: "Her şeyin bir kalbi vardır. Kuran\'ın kalbi Yasin\'dir" (Tirmizi). "Ölülerinize Yasin okuyun" (Ebu Davud). Surenin içeriği: 1) Peygamberlik ve risalet (1-12). 2) Antakya halkı kıssası ve üç elçi (13-32). 3) Allah\'ın varlık delilleri: Ölü toprağı diriltme, gece-gündüz, güneş-ay (33-44). 4) Kıyamet sahneleri ve hesap günü (45-68). 5) Kuran\'ın ilahi kaynaklı olduğu ve Allah\'ın kudreti (69-83). "Kün fe yekün" (Ol der, oluverir) ayeti (82) bu surededir. Yasin suresi özellikle Cuma geceleri, hasta ziyaretinde ve ölüm anında okunur.',
    source: 'Tirmizi, Ebu Davud',
    keywords: ['yasin', 'sure', 'kalp', 'kuran', 'ölü', 'fazilet', 'cuma']
  },
  {
    id: '110',
    category: 'Kavramlar',
    question: 'İslam\'da müzik, şarkı ve eğlence hükmü',
    answer: 'Müzik konusu İslam alimleri arasında ihtilaflıdır. Haram diyen görüş (çoğunluk): Çalgı aletleriyle müzik haram veya mekruhtur. Delil: "İnsanlardan öylesi var ki, bilgisizce Allah yolundan saptırmak için boş söz (lehve\'l-hadis) satın alır" (Lokman 6). İbn Mesud bu ayeti müzikle tefsir etmiştir. "Ümmetimden bir topluluk... çalgı aletlerini helal sayacaklardır" (Buhari). Caiz gören görüş: Def çalmak düğünlerde sünnettir. Güzel ses ve şiir mubahtır. İmam Gazali: İçeriği masiyet olmayan, şehveti kamçılamayan, müziği dinlemek mubahtır. Orta yol: Harama teşvik etmeyen, İslami değerlerle çelişmeyen sesli sanat caizdir. İlahi ve neşideler tüm alimlerce caiz görülmüştür.',
    source: 'Lokman 6, Buhari, İhyâ',
    keywords: ['müzik', 'şarkı', 'çalgı', 'def', 'ilahi', 'haram', 'mubah', 'eğlence']
  }
];

export function searchIslamicKnowledge(query: string): IslamicKnowledge[] {
  const lowercaseQuery = query.toLowerCase().replace(/[^\wığüşöçİĞÜŞÖÇ\s]/gi, '');
  const queryWords = lowercaseQuery.split(' ').filter(word => word.length > 2);
  
  // Etkisiz kelimeleri filtrele (stopwords)
  const stopWords = ['bir', 'ile', 'için', 'gibi', 'nasıl', 'nedir', 'neler', 'hakkında', 'bilgi', 'ver', 'söyle', 'anlat', 'bana', 'bize', 'lütfen', 'acaba', 'midir', 'nelerdir', 'olan', 'olan', 'ise', 'veya', 'daha', 'çok', 'kadar', 'sonra', 'önce', 'şey', 'var', 'yok'];
  const meaningfulWords = queryWords.filter(w => !stopWords.includes(w));
  
  // Eğer anlamlı kelime kalmadıysa original kelimeleri kullan
  const searchWords = meaningfulWords.length > 0 ? meaningfulWords : queryWords;
  
  return islamicKnowledgeBase.filter(item => {
    let score = 0;
    
    // Soruya göre tam eşleşme (yüksek öncelik)
    if (item.question.toLowerCase().includes(lowercaseQuery)) {
      score += 10;
    }
    
    // Anahtar kelimelere göre arama — sadece anlamlı kelimelerle
    for (const keyword of item.keywords) {
      const kw = keyword.toLowerCase();
      for (const word of searchWords) {
        if (kw === word) {
          score += 5; // Tam eşleşme
        } else if (word.length >= 4 && kw.includes(word)) {
          score += 3; // Kısmi eşleşme (en az 4 harf)
        } else if (word.length >= 4 && word.includes(kw)) {
          score += 2; // Ters kısmi eşleşme
        }
      }
    }
    
    // Kategoriye göre arama
    if (searchWords.some(w => item.category.toLowerCase().includes(w))) {
      score += 2;
    }
    
    // En az 3 puan olmalı (yani gerçekten ilgili)
    return score >= 3;
  });
}

export function getRandomIslamicFact(): IslamicKnowledge {
  const randomIndex = Math.floor(Math.random() * islamicKnowledgeBase.length);
  return islamicKnowledgeBase[randomIndex];
}