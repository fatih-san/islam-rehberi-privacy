// ═══════════════════════════════════════════════════════════════
// İSLAMİ KÜTÜPHANE VERİTABANI — Tefsir, Hadis, Fıkıh, Kelam, Tasavvuf, Düşünce Tarihi
// ═══════════════════════════════════════════════════════════════

export interface LibraryBook {
  id: number;
  title: string;
  author: string;
  category: string;        // 'Tefsir' | 'Hadis' | 'Fıkıh' | 'Kelam' | 'Tasavvuf' | 'İslam Düşüncesi' | 'Siyer' | 'İlmihal'
  period: string;          // Yüzyıl veya tarih aralığı
  description: string;     // Detaylı tanım
  significance: string;    // Önem ve etki
  keywords: string[];
}

export const libraryDatabase: LibraryBook[] = [

  // ════════════════════════════════════════════════════════
  // TEFSİR — Kuran-ı Kerim Yorumları
  // ════════════════════════════════════════════════════════
  {
    id: 101,
    title: 'Câmiʿu\'l-Beyân fî Teʾvîli\'l-Kurʾân (Taberî Tefsiri)',
    author: 'İmam Muhammed ibn Cerîr et-Taberî (839-923)',
    category: 'Tefsir',
    period: '10. yüzyıl',
    description: 'İslam tarihinin en kapsamlı ve en eski rivayet tefsirlerinden biridir. 30 ciltten oluşur. Taberî, her ayetin tefsirinde önce sahabe ve tâbiîn görüşlerini isnad zincirleriyle aktarır, ardından dilbilimsel tahlil yapar ve kendi tercihini belirtir. Farklı kıraat vecihlerini de değerlendirir.\n\nEserin özellikleri:\n• Her ayet için birden fazla rivayeti karşılaştırmalı olarak sunar\n• Arapça gramer ve lügat tahlilleri içerir\n• Nüzul sebeplerini (esbab-ı nüzul) detaylı aktarır\n• Nesih meselelerini inceler\n• Fıkhi hükümlerin ayetlerden çıkarımını gösterir\n\nTaberî, tarih ve hadis ilminde de otorite kabul edilir. Eseri, kendinden sonra gelen bütün müfessirlerin temel başvuru kaynağı olmuştur.',
    significance: 'Rivayet tefsirinin zirve eseridir. Kendinden sonra yazılan neredeyse tüm tefsirler bu eserden alıntı yapar. İbn Kesîr, Kurtubî, Beğavî gibi müfessirler Taberî\'yi temel kaynak olarak kullanmışlardır.',
    keywords: ['taberi', 'tefsir', 'rivayet', 'kuran', 'yorum', 'sahabe', 'câmiu\'l-beyan']
  },
  {
    id: 102,
    title: 'Tefsîru\'l-Kurʾâni\'l-Azîm (İbn Kesîr Tefsiri)',
    author: 'İmâdüddîn İsmâîl ibn Kesîr (1301-1373)',
    category: 'Tefsir',
    period: '14. yüzyıl',
    description: 'Rivayet ağırlıklı, Ehl-i Sünnet çerçevesinde yazılmış en muteber tefsirlerden biridir. İbn Kesîr, Şam\'da hadis ve tarih ilimlerinin otoritelerinden ders almış, İbn Teymiyye\'nin öğrencisidir.\n\nTefsirin yöntemi:\n• "Kuran\'ı Kuran ile tefsir" ilkesini öncelikle uygular\n• Bir ayetin tefsirinde ilgili diğer ayetleri toplar\n• Ardından Hz. Peygamber\'in hadislerini, sahabe ve tâbiîn görüşlerini aktarır\n• Zayıf ve uydurma rivayetleri eleştirir, hadis kritiği yapar\n• İsrailiyyat (Yahudi-Hristiyan kaynaklı) rivayetlere mesafeli durur\n• Sade ve anlaşılır bir dil kullanır\n\n4 cilt olan eser, Taberî\'nin genişliğini daha özlü ve hadis kritiği süzgecinden geçirerek sunar.',
    significance: 'Sünni dünyada en çok okunan ve güvenilen üç tefsirden biridir. Hadis ilmiyle tefsiri birleştirmesi, zayıf rivayetleri ayıklaması ve İsrailiyyat\'a eleştirel yaklaşımıyla öne çıkar. Günümüzde de en çok basılan ve okunan klasik tefsirdir.',
    keywords: ['ibn kesir', 'tefsir', 'rivayet', 'kuran', 'hadis', 'sünni']
  },
  {
    id: 103,
    title: 'el-Câmiʿ li-Ahkâmi\'l-Kurʾân (Kurtubî Tefsiri)',
    author: 'Ebû Abdillâh Muhammed el-Kurtubî (ö. 1273)',
    category: 'Tefsir',
    period: '13. yüzyıl',
    description: 'Ahkâm tefsirlerinin en kapsamlısıdır. Kurtubî, Endülüslü Maliki bir alim olup Mısır\'a göçerek eserini orada tamamlamıştır. 20 ciltten oluşan bu tefsir, ayetlerdeki hukuki hükümleri (ahkam) merkeze alır.\n\nEserin özellikleri:\n• Fıkhi ayetlerin tüm mezheplerdeki yorumlarını karşılaştırmalı sunar\n• Hanefi, Maliki, Şafii ve Hanbeli görüşlerini delilleriyle aktarır\n• Arapça dil tahlilleri ve i\'rab (gramer çözümleme) yapar\n• Nüzul sebeplerini, nesih meselelerini inceler\n• Kıssa ayetlerinde tarihsel bağlam verir\n• Tasavvufi yorumlara da yer verir\n\nKurtubî, mezhep taassubundan uzak, delile dayalı bir yaklaşım sergiler. Maliki olmasına rağmen diğer mezheplerin güçlü delillerini takdir eder.',
    significance: 'Ahkam (hukuk) tefsirlerinin en kapsamlısı ve en çok referans gösterilenidir. Mezhepler arası karşılaştırmalı fıkıh kaynağı olarak da değerlidir. Günümüz İslam hukuku çalışmalarının temel kaynaklarından biridir.',
    keywords: ['kurtubi', 'tefsir', 'ahkam', 'fıkıh', 'kuran', 'maliki', 'hukuk']
  },
  {
    id: 104,
    title: 'Mefâtîhu\'l-Gayb (Fahreddin Râzî Tefsiri)',
    author: 'Fahreddin er-Râzî (1149-1210)',
    category: 'Tefsir',
    period: '12-13. yüzyıl',
    description: 'Dirayet (akıl) tefsirinin en büyük eserlerinden biridir. 32 ciltten oluşur. Fahreddin Râzî, döneminin en büyük kelamcısı ve filozoflarından biri olup tefsirinde felsefi ve kelami tartışmalara geniş yer verir.\n\nEserin özellikleri:\n• Aklî ve naklî delilleri birlikte kullanır\n• Mutezile, Eşari ve felsefi görüşleri mukayese eder\n• Tabiat bilimlerinden (astronomi, tıp, matematik) örnekler verir\n• Her surenin giriş ve sonucu arasındaki yapısal bütünlüğü gösterir (münasebet ilmi)\n• Ayetler arası ilişkileri (tenasüb) inceler\n• Kelam ilmi perspektifinden Allah\'ın sıfatları ve kader meselesini işler\n\nRâzî hakkında "Tefsirinde tefsir hariç her şey var" denmiş olsa da bu eleştiri abartılıdır; eser son derece zengin tefsir malzemesi içerir.',
    significance: 'Aklî/felsefi tefsir geleneğinin zirve eseridir. Kelam ve felsefe tarihinin anlaşılması için de vazgeçilmez bir kaynaktır. Sonraki müfessirler Râzî\'nin yaklaşımından büyük ölçüde etkilenmişlerdir.',
    keywords: ['razi', 'fahreddin', 'tefsir', 'kelam', 'felsefe', 'akıl', 'mefatih']
  },
  {
    id: 105,
    title: 'Tefsîru\'l-Celâleyn',
    author: 'Celâlüddîn el-Mahallî (ö. 1459) ve Celâlüddîn es-Süyûtî (ö. 1505)',
    category: 'Tefsir',
    period: '15. yüzyıl',
    description: 'İki Celal (Celaleyn) tarafından yazılmış kompakt ve pratik bir tefsirdir. Mahallî, Bakara suresinden Nas suresine kadar yazdıktan sonra vefat etmiş, öğrencisi Süyûtî Fatiha suresini ve kalan kısmı tamamlamıştır.\n\n1 ciltte tüm Kuran\'ı tefsir eden bu eser, öğrenciler ve halk için yazılmıştır. Kısa ve öz açıklamalar, kelime manaları ve i\'rab notları içerir. Medreselerde yüzyıllardır okutulan temel müfredat kitabıdır.',
    significance: 'En çok okunan ve medreselerde öğretilen kompakt tefsirdir. Tefsir ilmine giriş kitabı olarak yüzyıllardır kullanılmaktadır. Üzerine yüzlerce haşiye (şerh) yazılmıştır.',
    keywords: ['celaleyn', 'tefsir', 'suyuti', 'mahalli', 'kompakt', 'medrese']
  },
  {
    id: 106,
    title: 'Rûhu\'l-Meʿânî',
    author: 'Şihâbüddîn el-Âlûsî (1802-1854)',
    category: 'Tefsir',
    period: '19. yüzyıl',
    description: 'Osmanlı döneminin en kapsamlı tefsirlerinden biridir. Âlûsî, Bağdat müftüsü olup geniş ilmi birikimini bu eserde toplamıştır. 30 cilt olan eser, rivayet ve dirayet yöntemlerini dengeli biçimde birleştirir.\n\nÖnceki tefsirlerin (Taberî, İbn Kesîr, Râzî, Beyzâvî) birikimini sentezler, işari (tasavvufi) yorumlara da yer verir. Osmanlı ilim geleneğinin zirvesini temsil eder.',
    significance: 'Son dönem klasik tefsirler arasında en kapsamlı olanıdır. Önceki tefsir birikiminin ansiklopedik bir sentezini sunar.',
    keywords: ['alusi', 'tefsir', 'osmanlı', 'ruhul meani', 'bağdat']
  },
  {
    id: 107,
    title: 'Hak Dini Kur\'an Dili (Elmalılı Tefsiri)',
    author: 'Elmalılı Muhammed Hamdi Yazır (1878-1942)',
    category: 'Tefsir',
    period: '20. yüzyıl',
    description: 'Türkçe kaleme alınmış en önemli ve en kapsamlı tefsirdir. TBMM\'nin talebiyle 1926-1938 yılları arasında yazılmıştır. 9 ciltten oluşur.\n\nElmalılı, klasik tefsir geleneğinin tüm birikimini Türkçe\'ye aktarmış, buna kendi özgün yorumlarını eklemiştir. Arapça, Farsça, felsefe, mantık ve kelam ilimlerinde üstün yetkinliğe sahiptir.\n\nEserin özellikleri:\n• Akıcı ve edebi Türkçe ile yazılmıştır\n• Kelam, fıkıh ve tasavvuf boyutlarını dengeli sunar\n• Ayetlerin Türkçe mealini de içerir\n• Batı felsefesine karşı İslami argümanlar geliştirir\n• Modern çağın sorularına klasik ilim geleneğiyle cevap verir',
    significance: 'Türkçe\'nin en büyük tefsir eseridir. Cumhuriyet döneminde İslami ilmin Türkçe\'de üretilmesinin en önemli örneğidir. Günümüzde de en çok okunan Türkçe tefsirdir.',
    keywords: ['elmalılı', 'tefsir', 'türkçe', 'hak dini', 'kuran dili', 'hamdi yazır']
  },

  // ════════════════════════════════════════════════════════
  // HADİS — Hadis Külliyatları ve Şerhleri
  // ════════════════════════════════════════════════════════
  {
    id: 201,
    title: 'el-Câmiʿu\'s-Sahîh (Sahîh-i Buhârî)',
    author: 'İmam Muhammed ibn İsmâîl el-Buhârî (810-870)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'İslam dünyasında "Kuran\'dan sonra en sahih kitap" olarak kabul edilen eserdir. Buhârî, 600.000\'den fazla hadis arasından 16 yıllık bir çalışmayla 7.275 hadis (tekrarsız yaklaşık 2.602) seçmiştir.\n\nEserin özellikleri:\n• Her hadis için isnad zincirini eksiksiz verir\n• Ravilerin güvenilirliği konusunda son derece titizdir\n• 97 kitap (bölüm) ve 3.450 bab (alt bölüm) içerir\n• Bab başlıkları (teracim) kendi başına bir fıkıh eseri niteliğindedir\n• Bir hadisi birden fazla yerde, farklı isnadlarla tekrarlar\n\nBuhârî\'nin Hadis Kabul Şartları:\n1) Ravinin adil ve zabt sahibi olması\n2) İsnad zincirinin kesintisiz olması\n3) Ravinin hocasıyla görüştüğünün kesin olması (mülakat şartı)\n4) Şâz (tekil/farklı) ve muallel (gizli kusurlu) olmaması',
    significance: 'Altı büyük hadis kitabının (Kütüb-i Sitte) birincisidir. İslam tarihinde Kuran\'dan sonra en güvenilir kaynak kabul edilir. Üzerine yüzden fazla şerh yazılmıştır; en meşhuru İbn Hacer el-Askalânî\'nin Fethu\'l-Bârî\'sidir.',
    keywords: ['buhari', 'sahih', 'hadis', 'kütüb-i sitte', 'rivayet', 'isnad']
  },
  {
    id: 202,
    title: 'el-Müsnedü\'s-Sahîh (Sahîh-i Müslim)',
    author: 'İmam Müslim ibn el-Haccâc (821-875)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'Buhârî ile birlikte "Sahihayn" (iki sahih) olarak anılan eserin ikincisidir. Müslim, 300.000 hadis arasından yaklaşık 3.033 tekrarsız hadis seçmiştir.\n\nBuhârî\'den farkları:\n• Bir hadisin tüm tariklerini (rivayetlerini) tek yerde toplar\n• Bab başlıkları koymaz (veya çok kısa koyar)\n• Mukaddime\'sinde hadis usulü kurallarını sistematik açıklar\n• Hadisleri konularına göre tertip eder\n• Buhârî\'nin mülakat şartını aramaz; muasır (çağdaş) olmayı yeterli görür\n\n54 kitaptan (bölümden) oluşur. İman, Taharet, Salat, Zekat, Hac, Nikah, Ticaret, Cihad, Zühd gibi konuları kapsar.',
    significance: 'Kütüb-i Sitte\'nin ikincisi, Buhârî ile birlikte en güvenilir iki hadis kaynağından biri. Hadis usulü açısından ve sistematik tertip bakımından bazı alimler Müslim\'i Buhârî\'den üstün tutmuştur.',
    keywords: ['müslim', 'sahih', 'hadis', 'kütüb-i sitte', 'sahihayn']
  },
  {
    id: 203,
    title: 'es-Sünen (Sünen-i Ebû Dâvûd)',
    author: 'İmam Ebû Dâvûd Süleymân es-Sicistânî (817-889)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'Kütüb-i Sitte\'nin üçüncü kitabıdır. Fıkhi hadislere odaklanır. 500.000 hadisten seçilen yaklaşık 4.800 hadis içerir. 35 kitap ve 1.871 babdan oluşur.\n\nEbû Dâvûd, her hadisin sıhhat derecesini belirtir: sahih, hasen (güzel) veya zayıf. Bir konuda sahih hadis bulamazsa hasen, o da yoksa zayıf hadis aktarır ancak bunu açıkça belirtir. Eser, İslam hukuku için temel hadis kaynağıdır.',
    significance: 'Ahkam (hukuk) hadislerinin en zengin kaynağıdır. Fıkıh alimleri bu eseri özellikle tercih ederler.',
    keywords: ['ebu davud', 'sünen', 'hadis', 'kütüb-i sitte', 'ahkam', 'fıkıh']
  },
  {
    id: 204,
    title: 'el-Câmiʿu\'l-Kebîr (Sünen-i Tirmizî)',
    author: 'İmam Muhammed ibn Îsâ et-Tirmizî (824-892)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'Kütüb-i Sitte\'nin dördüncü kitabıdır. Yaklaşık 3.956 hadis içerir. Tirmizî, her hadisin ardından sıhhat derecesini (sahih, hasen, garip, zayıf) belirtir ve o konudaki diğer sahabelerin rivayetlerini de kaydeder.\n\nEserin özellikleri:\n• Her bab sonunda fıkhi sonuçları özetler\n• Mezheplerin görüşlerini karşılaştırmalı aktarır\n• "Hasen" kavramını hadis terminolojisine kazandırmıştır\n• Raviler hakkında cerh ve ta\'dil bilgileri verir',
    significance: 'Hadis usulü ve fıkıh ilmini birleştiren özgün bir eserdir. Karşılaştırmalı fıkıh açısından çok değerlidir.',
    keywords: ['tirmizi', 'sünen', 'hadis', 'kütüb-i sitte', 'hasen']
  },
  {
    id: 205,
    title: 'es-Sünen (Sünen-i Nesâî)',
    author: 'İmam Ahmed ibn Şuayb en-Nesâî (829-915)',
    category: 'Hadis',
    period: '9-10. yüzyıl',
    description: 'Kütüb-i Sitte\'nin beşinci kitabıdır. Nesâî\'nin orijinal eseri es-Sünenü\'l-Kübrâ olup, kısaltılmış hali el-Müctebâ (es-Sünenü\'s-Suğrâ) Kütüb-i Sitte\'ye dahil edilmiştir. Yaklaşık 5.761 hadis içerir.\n\nNesâî, hadis kritiğinde Buhârî ve Müslim\'den sonra en titiz kabul edilen muhaddistir. Raviler hakkındaki değerlendirmeleri çok sert ve tutarlıdır.',
    significance: 'Kütüb-i Sitte içinde isnad kritiği bakımından en titiz olanlardan biridir. Buhârî ve Müslim\'in almadığı bazı sahih hadisleri de içerir.',
    keywords: ['nesai', 'sünen', 'hadis', 'kütüb-i sitte', 'isnad']
  },
  {
    id: 206,
    title: 'es-Sünen (Sünen-i İbn Mâce)',
    author: 'İmam Muhammed ibn Yezîd İbn Mâce (824-887)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'Kütüb-i Sitte\'nin altıncı kitabıdır. Yaklaşık 4.341 hadis içerir. 37 kitap ve 1.500 babdan oluşur. İbn Mâce, diğer beş kitapta bulunmayan yaklaşık 1.339 hadis eklemiştir.\n\nBu ek hadislerden bir kısmı zayıf kabul edilse de, fıkhi konularda zengin bir kaynak sunar. Özellikle ticaret, zühd ve ahkam bölümleri değerlidir.',
    significance: 'Kütüb-i Sitte\'yi tamamlayan altıncı eserdir. Diğer beş kitapta bulunmayan önemli rivayetleri barındırır.',
    keywords: ['ibn mace', 'sünen', 'hadis', 'kütüb-i sitte']
  },
  {
    id: 207,
    title: 'el-Muvattâ',
    author: 'İmam Mâlik bin Enes (711-795)',
    category: 'Hadis',
    period: '8. yüzyıl',
    description: 'İslam tarihinin ilk sistemli hadis ve fıkıh kitabıdır. İmam Mâlik bu eseri 40 yıl boyunca yazmış ve sürekli revize etmiştir. Yaklaşık 1.720 rivayet içerir: hadisler, sahabe kavilleri, tâbiîn görüşleri ve Medine ameli.\n\nKitap fıkıh konularına göre bab\'lara ayrılmıştır. Maliki mezhebinin temel kaynağıdır. Halife Mansur tüm İslam dünyasına dayatmak istemiş, İmam Mâlik reddetmiştir.',
    significance: 'İslam tarihinin ilk derlenmiş hadis/fıkıh kitabı. Maliki mezhebinin temel kaynağı. Hadis tarihinde Buhârî\'den önce yazılan en önemli eser.',
    keywords: ['muvatta', 'imam malik', 'hadis', 'fıkıh', 'medine', 'maliki']
  },
  {
    id: 208,
    title: 'el-Müsned',
    author: 'İmam Ahmed bin Hanbel (780-855)',
    category: 'Hadis',
    period: '9. yüzyıl',
    description: 'İslam tarihinin en büyük hadis koleksiyonlarından biridir. Yaklaşık 27.000-30.000 hadis içerir. Ravilere (sahabelere) göre tertip edilmiştir — her sahabenin rivayet ettiği hadisler bir arada sunulur.\n\nİmam Ahmed 750.000 hadis içinden en güvenilir olanları seçmiş, 30 yıl boyunca derlemiştir. Eser, Kütüb-i Sitte\'nin dışında tutulsa da güvenilirlik ve kapsamlılık bakımından onlarla boy ölçüşür.',
    significance: 'Hadis külliyatları içinde en kapsamlı olanlardan biri. Hanbeli mezhebinin temel hadis kaynağı. Sadece sahih ve hasen hadisler değil, zayıf hadisler de açıkça belirtilerek aktarılır.',
    keywords: ['ahmed bin hanbel', 'müsned', 'hadis', 'hanbeli', 'sahabe']
  },
  {
    id: 209,
    title: 'Riyâzü\'s-Sâlihîn',
    author: 'İmam Muhyiddîn en-Nevevî (1233-1277)',
    category: 'Hadis',
    period: '13. yüzyıl',
    description: 'En çok okunan hadis seçki kitabıdır. Nevevî, Kütüb-i Sitte ve diğer sahih kaynaklardan seçtiği 1.896 hadisi konularına göre tertip etmiştir. 372 bab ve 19 kitaptan oluşur.\n\nHer babın başında konuyla ilgili Kuran ayetleri verilir, ardından hadisler sıralanır. İman, ibadet, ahlak, zühd, dua, cihad, edep gibi geniş bir yelpaze sunar.\n\nSadeliği ve güvenilirliği sayesinde hem alimler hem halk tarafından yüzyıllardır sevilerek okunmaktadır.',
    significance: 'Dünyada en çok okunan ve en çok basılan hadis kitabıdır. Cami vaazlarının ve ahlak eğitiminin temel başvuru kaynağıdır.',
    keywords: ['nevevî', 'riyazüs salihin', 'hadis', 'ahlak', 'seçki', 'edep']
  },
  {
    id: 210,
    title: 'Fethu\'l-Bârî (Buhârî Şerhi)',
    author: 'İbn Hacer el-Askalânî (1372-1449)',
    category: 'Hadis',
    period: '15. yüzyıl',
    description: 'Sahîh-i Buhârî\'nin en kapsamlı ve en muteber şerhidir (açıklamasıdır). 13 ciltten oluşur. İbn Hacer, 25 yıl süren bir çalışmayla, her hadisin isnadını incelemiş, ravi biyografilerini vermiş, hadisin fıkhi, kelami ve dilsel açıklamalarını yapmıştır.\n\n"Hadis için İbn Hacer ne yaptıysa, fıkıh için İbn Âbidîn o yapmıştır" denilir. Eser, Buhârî\'nin gizemli bab başlıklarını (teracim) da açıklar.',
    significance: 'Hadis şerhlerinin en büyüğü ve en muteberidir. "Fethu\'l-Bârî yazıldıktan sonra Buhârî\'yi anlamak kolaylaştı" denilmiştir. İslam ilimlerinin en önemli ansiklopedik eserlerinden biridir.',
    keywords: ['ibn hacer', 'fethul bari', 'buhari', 'şerh', 'hadis', 'açıklama']
  },

  // ════════════════════════════════════════════════════════
  // FIKIH — Fıkıh Usulü ve Mezhep Kitapları
  // ════════════════════════════════════════════════════════
  {
    id: 301,
    title: 'el-Mebsût',
    author: 'Şemsü\'l-Eimme es-Serahsî (ö. 1090)',
    category: 'Fıkıh',
    period: '11. yüzyıl',
    description: 'Hanefi fıkhının en kapsamlı ve en büyük eseridir. 30 ciltten oluşur. Serahsî, bu eseri hapiste bulunduğu sırada talebelerine yazdırmıştır (kuyudan seslenerek).\n\nEser, İmam Muhammed eş-Şeybânî\'nin el-Mebsût\'u üzerine yazılmış kapsamlı bir şerhtir. Hanefi mezhebinin bütün fıkhi konularını delilleriyle, tartışmalarıyla ve farklı görüşleriyle içerir. Diğer mezheplerin görüşlerini de karşılaştırmalı sunar.',
    significance: 'Hanefi fıkhının en geniş ansiklopedik eseridir. Hapiste yazılması İslam ilim tarihinin en dramatik öykülerinden biridir.',
    keywords: ['serahsi', 'mebsut', 'hanefi', 'fıkıh', 'ansiklopedi']
  },
  {
    id: 302,
    title: 'Büyük İslam İlmihali',
    author: 'Ömer Nasuhi Bilmen (1882-1971)',
    category: 'Fıkıh',
    period: '20. yüzyıl',
    description: 'Türkiye\'de en çok okunan ve en yaygın ilmihal kitabıdır. Ömer Nasuhi Bilmen, son dönem Osmanlı ve Cumhuriyet dönemi\'nin en önemli İslam hukukçularından biridir. Diyanet İşleri Başkanlığı yapmıştır.\n\nEser, İslam\'ın inanç, ibadet ve ahlak esaslarını Hanefi mezhebi çerçevesinde, sade ve anlaşılır bir Türkçe ile sunar. İman, namaz, oruç, zekat, hac, nikah, ticaret, miras, ceza hukuku gibi tüm fıkhi konuları içerir.\n\nÖzellikleri:\n• Sade ve anlaşılır Türkçe\n• Hanefi mezhebi temelli ama diğer mezheplere de atıflar\n• Günlük hayat odaklı pratik bilgiler\n• Ayet ve hadis referansları\n• İbadetlerin hem teorisi hem pratiği',
    significance: 'Türkiye\'de en çok satılan ve okunan ilmihal kitabıdır. Cumhuriyet dönemi din eğitiminin temel kaynağıdır. Her Türk evinde bulunması gereken eser olarak nitelendirilir.',
    keywords: ['ömer nasuhi bilmen', 'ilmihal', 'büyük islam ilmihali', 'hanefi', 'ibadet', 'türkçe', 'fıkıh']
  },
  {
    id: 303,
    title: 'el-Hidâye',
    author: 'Burhânüddîn el-Merğînânî (1135-1197)',
    category: 'Fıkıh',
    period: '12. yüzyıl',
    description: 'Hanefi fıkhının en meşhur ve en çok okunan el kitabıdır. Medreselerde yüzyıllardır temel müfredat kitabı olarak okutulur. Merğînânî, kendi eseri Bidâyetü\'l-Mübtedî\'nin şerhi olarak yazmıştır.\n\n4 ciltten oluşan eser, Hanefi fıkhının tüm konularını delilleriyle sunar. Karşı mezheplerin görüşlerini de aktararak tartışmalı konularda mukayese imkânı verir. Üzerine 50\'den fazla şerh ve haşiye yazılmıştır.',
    significance: 'Hanefi fıkhında en çok okutulan kitaptır. Osmanlı kadı okullarının temel müfredat kitabıydı. Hindistan, Pakistan ve Orta Asya medreselerinde hâlâ okutulan temel eserdir.',
    keywords: ['hidaye', 'merginani', 'hanefi', 'fıkıh', 'medrese']
  },
  {
    id: 304,
    title: 'Reddü\'l-Muhtâr ale\'d-Dürri\'l-Muhtâr (İbn Âbidîn)',
    author: 'İbn Âbidîn Muhammed Emîn (1784-1836)',
    category: 'Fıkıh',
    period: '19. yüzyıl',
    description: 'Hanefi fıkhının son dönemdeki en kapsamlı ve en otoriter kaynağıdır. 6 ciltten oluşur. İbn Âbidîn, Haskefî\'nin ed-Dürrü\'l-Muhtâr adlı eserine yazdığı bu haşiyede, Hanefi fıkhının tüm birikimini toplamış ve güncel meselelere uygulamıştır.\n\nOsmanlı mahkemelerinde ve fetvahânelerinde temel referans olarak kullanılmıştır. Hanefi dünyasında "son söz" kabul edilir.',
    significance: 'Hanefi fıkhında "son söz" kabul edilen eserdir. Osmanlı hukuk sisteminin ve modern Türk aile hukukunun dolaylı kaynağıdır.',
    keywords: ['ibn abidin', 'reddül muhtar', 'hanefi', 'fıkıh', 'osmanlı', 'fetva']
  },
  {
    id: 305,
    title: 'el-Ümm',
    author: 'İmam Muhammed ibn İdrîs eş-Şâfiî (767-820)',
    category: 'Fıkıh',
    period: '9. yüzyıl',
    description: 'Şafii mezhebinin kurucusu İmam Şafii\'nin en kapsamlı fıkıh eseridir. 8 ciltten oluşur. Mısır döneminde yazılmış olup "yeni görüş" (kavl-i cedid) olarak bilinen son dönem görüşlerini içerir.\n\nİmam Şafii, ilk defa fıkıh usulünü sistematik hale getiren alimdir. el-Ümm\'de her konuyu Kuran, Sünnet, İcma ve Kıyas çerçevesinde delillendirerek işler.',
    significance: 'Şafii mezhebinin kurucu eseridir. Fıkıh usulünün sistematik olarak uygulandığı ilk büyük fıkıh kitabıdır.',
    keywords: ['imam şafii', 'el-ümm', 'şafii', 'fıkıh', 'usul']
  },
  {
    id: 306,
    title: 'Minhâcü\'t-Tâlibîn',
    author: 'İmam Muhyiddîn en-Nevevî (1233-1277)',
    category: 'Fıkıh',
    period: '13. yüzyıl',
    description: 'Şafii fıkhının en özlü ve en çok kullanılan el kitabıdır. Nevevî, Râfiî\'nin eserlerini özetleyerek bu kompakt fıkıh metnini oluşturmuştur. Güneydoğu Asya ve Doğu Afrika\'da Şafii mezhebinin temel referans kitabıdır.\n\nÜzerine İbn Hacer el-Heytemî\'nin Tuhfetü\'l-Muhtâc ve Remlî\'nin Nihâyetü\'l-Muhtâc şerhleri yazılmıştır.',
    significance: 'Şafii fıkhında en çok okutulan ve fetva verilen temel kitaptır. Üzerine yazılan şerhler Şafii fıkıh külliyatının çekirdeğini oluşturur.',
    keywords: ['nevevî', 'minhac', 'şafii', 'fıkıh', 'el kitabı']
  },
  {
    id: 307,
    title: 'el-Muğnî',
    author: 'İbn Kudâme el-Makdisî (1147-1223)',
    category: 'Fıkıh',
    period: '12-13. yüzyıl',
    description: 'Hanbeli fıkhının en kapsamlı ve en önemli eseridir. 10 ciltten oluşur. İbn Kudâme, her konuyu Hanbeli mezhebinin görüşüyle sunarken diğer üç mezhebin delillerini de karşılaştırmalı aktarır.\n\nEser, mukayeseli (karşılaştırmalı) fıkıh alanında da temel kaynaktır. Dört mezhebin görüşlerini delilleriyle tartışır.',
    significance: 'Hanbeli fıkhının en büyük eseridir. Karşılaştırmalı fıkıh için de temel kaynak. İbn Teymiyye\'nin birçok görüşünün kaynağıdır.',
    keywords: ['ibn kudame', 'muğni', 'hanbeli', 'fıkıh', 'karşılaştırmalı']
  },
  {
    id: 308,
    title: 'el-Müdevvene',
    author: 'Sahnûn bin Saîd (776-854)',
    category: 'Fıkıh',
    period: '9. yüzyıl',
    description: 'Maliki mezhebinin en kapsamlı fıkıh ansiklopedisidir. 16 ciltten oluşur. Aslen İmam Mâlik\'in talebesi Esed bin Furat\'ın sorularına verilen cevapları Sahnûn\'un derlediği bir eserdir.\n\nİmam Mâlik\'in fetvalarını ve fıkhi görüşlerini sistematik hale getiren bu eser, Kuzey Afrika\'daki Maliki fıkıh geleneğinin temelini oluşturmuştur.',
    significance: 'Maliki fıkhının en kapsamlı ve en eski sistematik eseridir. Kuzey ve Batı Afrika medreselerinde yüzyıllardır okutulur.',
    keywords: ['müdevvene', 'sahnun', 'maliki', 'fıkıh', 'imam malik']
  },
  {
    id: 309,
    title: 'er-Risâle (Fıkıh Usulü)',
    author: 'İmam Muhammed ibn İdrîs eş-Şâfiî (767-820)',
    category: 'Fıkıh',
    period: '9. yüzyıl',
    description: 'İslam tarihinin ilk fıkıh usulü (hukuk metodolojisi) kitabıdır. İmam Şafii, bu eserde İslam hukukunun kaynaklarını ve bunlardan hüküm çıkarma yöntemlerini ilk kez sistematik olarak ortaya koymuştur.\n\nKuran, Sünnet, İcma ve Kıyas\'ın tanımları, şartları ve aralarındaki ilişki; nâsih-mensûh (hükmü kaldırılan ayetler); âm-hâs (genel-özel); mutlak-mukayyed gibi usul konularını işler.',
    significance: 'Fıkıh usulünün ilk ve kurucu eseridir. İslam hukuk metodolojisinin temeli burada atılmıştır. Tüm sonraki usul eserleri bu kitabın çerçevesini temel alır.',
    keywords: ['imam şafii', 'risale', 'fıkıh usulü', 'metodoloji', 'kıyas', 'icma']
  },
  {
    id: 310,
    title: 'Bidâyetü\'l-Müctehid ve Nihâyetü\'l-Muktesıd',
    author: 'İbn Rüşd el-Hafîd (1126-1198)',
    category: 'Fıkıh',
    period: '12. yüzyıl',
    description: 'Karşılaştırmalı fıkıh (mukayeseli hukuk) alanının en önemli eseridir. Filozof İbn Rüşd (Averroes), dört mezhebin görüşlerini karşılaştırmalı olarak sunar ve her birinin dayandığı delil ve yöntemi analiz eder.\n\nEser, mezhep taassubundan uzak, analitik bir yaklaşım sergiler. Her ihtilaf noktasında alimlerin farklı düşünmelerinin sebebini (delil ve yorum farkını) açıklar.',
    significance: 'Mukayeseli İslam hukukunun (karşılaştırmalı fıkıh) en önemli eseridir. Modern İslam hukuku çalışmaları için vazgeçilmez bir kaynaktır.',
    keywords: ['ibn rüşd', 'bidaye', 'karşılaştırmalı fıkıh', 'mezhep', 'mukayeseli']
  },

  // ════════════════════════════════════════════════════════
  // KELAM — İslam İnancı ve Akaid
  // ════════════════════════════════════════════════════════
  {
    id: 401,
    title: 'el-Akîdetü\'t-Tahâviyye',
    author: 'İmam Ebû Cafer et-Tahâvî (843-933)',
    category: 'Kelam',
    period: '10. yüzyıl',
    description: 'Ehl-i Sünnet akidesinin en özlü ve en çok kabul gören metnidir. Tahâvî, Hanefi kelamcısı olup Ebu Hanife, Ebu Yusuf ve İmam Muhammed\'in akaid görüşlerini derleyerek bu risaleyi yazmıştır.\n\nAllah\'ın varlığı, birliği, sıfatları, kader, nübüvvet, ahiret, iman-amel ilişkisi, sahabe gibi konularda Ehl-i Sünnet\'in temel inançlarını 105 maddede özetler. Kısa, net ve tartışmasız ifadeler kullanır.',
    significance: 'En çok kabul gören Sünni akaid metnidir. Tüm Sünni mezheplerin (Eşari, Maturidi) ortak noktalarını yansıtır. Üzerine yüzlerce şerh yazılmıştır.',
    keywords: ['tahavi', 'akide', 'kelam', 'ehl-i sünnet', 'iman', 'inanç']
  },
  {
    id: 402,
    title: 'Kitâbu\'t-Tevhîd',
    author: 'İmam Ebû Mansûr el-Mâtürîdî (ö. 944)',
    category: 'Kelam',
    period: '10. yüzyıl',
    description: 'Maturidi kelam ekolünün kurucu eseridir. Mâtürîdî (Semerkand, bugünkü Özbekistan), İmam Ebu Hanife\'nin akaid görüşlerini geliştirerek sistematik bir kelam okulu kurmuştur.\n\nEserde Allah\'ın varlığı ve sıfatları, aklın dindeki yeri, nübüvvet, kader, iman-küfür sınırı gibi konular işlenir. Mutezile, Cehmiyye ve diğer bid\'at fırkalara reddiyeler içerir.\n\nMaturidi ekolünün temel özellikleri:\n• Akla önemli yer verilir (Eşari\'den farklı olarak)\n• İman kalple tasdiktir, amel imanın parçası değildir\n• Allah\'ın Tekvin (yaratma) sıfatı ezelidir\n• İnsan cüz\'i iradeye sahiptir',
    significance: 'Türklerin, Orta Asya ve Hint alt kıtası Müslümanlarının itikadi mezhebinin kurucu eseridir. Hanefi dünyasının kelam temeli.',
    keywords: ['maturidi', 'tevhid', 'kelam', 'akaid', 'hanefi', 'akıl', 'semerkand']
  },
  {
    id: 403,
    title: 'el-İbâne an Usûli\'d-Diyâne',
    author: 'İmam Ebu\'l-Hasan el-Eşʿarî (874-936)',
    category: 'Kelam',
    period: '10. yüzyıl',
    description: 'Eşari kelam ekolünün kurucu eserlerinden biridir. Eşarî, gençliğinde Mutezile ekolüne mensupken 40 yaşında Ehl-i Sünnet\'e dönmüş ve bu eseri yazmıştır.\n\nAllah\'ın sıfatları, rü\'yetullah (Allah\'ı görme), Kuran\'ın mahluk olmadığı, kader gibi tartışmalı konularda Ehl-i Sünnet görüşünü savunur.\n\nEşari ekolünün temel özellikleri:\n• Allah\'ın zatî ve subuti sıfatları ayrılır\n• Kesb teorisi: kulun fiillerini Allah yaratır, kul onu kazanır\n• Kuran Allah\'ın ezelî kelamıdır, mahluk değildir\n• Akıl nakle tabidir, nakil olmadan ahlaki bilgi elde edilemez',
    significance: 'Arap dünyası, Şafii ve Maliki Müslümanların itikadi mezhebinin temel eseridir. Eşarilik, İslam dünyasının çoğunluğunun kelam mezhebidir.',
    keywords: ['eşari', 'kelam', 'akaid', 'inanç', 'sıfat', 'kader']
  },
  {
    id: 404,
    title: 'el-İktisâd fi\'l-İtikâd',
    author: 'İmam Ebû Hâmid el-Gazâlî (1058-1111)',
    category: 'Kelam',
    period: '11-12. yüzyıl',
    description: 'Gazâlî\'nin kelam alanındaki en önemli eserlerinden biridir. "İtikadda Orta Yol" anlamına gelen bu eser, Eşari kelam ilkelerini sistematik ve anlaşılır bir şekilde sunar.\n\nAllah\'ın varlığı, birliği, sıfatları, fiilleri; nübüvvet, ahiret, imamet gibi konuları ele alır. Filozoflara, Mutezile\'ye ve Batınilere karşı Ehl-i Sünnet\'i savunur.',
    significance: 'Eşari kelamının en etkili sistematik sunumlarından biridir. Gazâlî\'nin kelam, felsefe ve tasavvuf sentezinin kelam ayağıdır.',
    keywords: ['gazali', 'kelam', 'itikad', 'eşari', 'allah', 'sıfat']
  },
  {
    id: 405,
    title: 'Şerhu\'l-Akâid (Nesefiyye Şerhi)',
    author: 'Sa\'düddîn et-Teftâzânî (1322-1390)',
    category: 'Kelam',
    period: '14. yüzyıl',
    description: 'Necmüddîn en-Nesefî\'nin el-Akâid adlı kompakt akaid metninin en meşhur şerhidir. Teftâzânî, Osmanlı ve Orta Asya medreselerinde yüzyıllardır okutulan bu şerhte Maturidi-Eşari sentezini sunar.\n\nKelam ilminin tüm temel konularını (ilahiyat, nübüvvet, mead) tartışmalı meseleleri de dahil ederek işler. Mantık, dil ve felsefe araçlarını kullanarak argüman üretir.',
    significance: 'Osmanlı medreselerinin temel kelam kitabıdır. Maturidi ve Eşari ekolleri arasındaki farkları en iyi gösteren eserlerdendir.',
    keywords: ['teftazani', 'nesefi', 'akaid', 'kelam', 'osmanlı', 'medrese', 'maturidi']
  },

  // ════════════════════════════════════════════════════════
  // TASAVVUF — Maneviyat ve İç Dünya
  // ════════════════════════════════════════════════════════
  {
    id: 501,
    title: 'İhyâu Ulûmi\'d-Dîn (Din İlimlerinin İhyası)',
    author: 'İmam Ebû Hâmid el-Gazâlî (1058-1111)',
    category: 'Tasavvuf',
    period: '12. yüzyıl',
    description: 'İslam dünyasının en etkili ve en çok okunan eserlerinden biridir. 4 ciltten oluşur ve her cilt 10 kitap içerir (toplam 40 kitap).\n\n**1. Çeyrek — İbadetler:** Bilgi, akaid, taharet, namaz, zekat, hac, Kuran okuma, zikir, dua, günlük ibadet düzeni.\n**2. Çeyrek — Muamelat:** Yeme-içme adabı, nikah, kazanç, helal-haram, dostluk, uzlet, sefer, müzik dinleme, iyiliği emretme.\n**3. Çeyrek — Helak Edici Sıfatlar (Mühlikât):** Nefsin terbiyesi, şehvet, öfke, haset, kibir, ucub, riya, cimrilik, dünya sevgisi.\n**4. Çeyrek — Kurtarıcı Sıfatlar (Münciyât):** Tövbe, sabır, şükür, havf (korku) ve recâ (umut), fakr ve zühd, tevhid ve tevekkül, muhabbet, niyet ve ihlas, murakabe, tefekkür, ölüm.\n\nGazâlî, fıkıh (zahir) ile tasavvuf (batın) arasında denge kurar, her ibadetin hem şekli hem manevi boyutunu birlikte sunar.',
    significance: '"Kuran\'dan sonra en faydalı kitap" denilmiştir. Fıkıh ile tasavvufu birleştiren, ahlak ve nefis terbiyesini sistematik hale getiren en etkili İslami eserdir. Yüzyıllardır dünya çapında okunmaktadır.',
    keywords: ['gazali', 'ihya', 'tasavvuf', 'ahlak', 'nefis', 'kalp', 'ibadet', 'din ilimleri']
  },
  {
    id: 502,
    title: 'Mesnevî-i Manevî',
    author: 'Mevlânâ Celâleddîn-i Rûmî (1207-1273)',
    category: 'Tasavvuf',
    period: '13. yüzyıl',
    description: 'Farsça yazılmış en büyük tasavvufi eserlerden biridir. 6 cilt ve yaklaşık 25.632 beyitten oluşur. Mevlânâ, hikayeler, metaforlar ve alegoriler aracılığıyla derin tasavvufi hakikatleri anlatır.\n\n"Dükkanı Kuran\'dır" denilen Mesnevi, ayetlere ve hadislere dayalı olarak aşk, tevhid, nefsin halleri, ilahi bilgi, insanın yolculuğu gibi konuları işler. Her hikaye birden fazla düzeyde okunabilir.\n\nEser, "ilahi aşk"ı merkeze alan, insanın Allah\'a dönüş yolculuğunu anlatan bir başyapıttır.',
    significance: 'Dünya edebiyatının en önemli eserlerinden biridir. UNESCO tarafından "insanlığın ortak mirası" kabul edilmiştir. Mevlevi tarikatının temel metnidir. Yüzlerce dile çevrilmiştir.',
    keywords: ['mevlana', 'mesnevi', 'tasavvuf', 'aşk', 'farsça', 'şiir', 'hikmet']
  },
  {
    id: 503,
    title: 'Fütûhâtü\'l-Mekkiyye',
    author: 'Muhyiddîn İbn Arabî (1165-1240)',
    category: 'Tasavvuf',
    period: '13. yüzyıl',
    description: 'İslam tasavvufunun en kapsamlı ve en derin eseridir. 37 ciltten oluşur (560 bab). İbn Arabî, "Şeyhu\'l-Ekber" (en büyük şeyh) lakabıyla bilinir.\n\nİbn Arabî bu eserde kozmoloji, ontoloji, epistemoloji, ahlak, fıkıh, hadis, tefsir, kelam ve tasavvufu bir sentez halinde sunar. Vahdet-i vücud (varlığın birliği) felsefesinin en derin açıklaması burada yapılır.\n\nEser, İslam entelektüel tarihinin en karmaşık ve en tartışmalı metinlerinden biridir. Yüzyıllar boyunca hem büyük hayranlık hem şiddetli eleştiri almıştır.',
    significance: 'İslam mistisizminin en büyük ansiklopedik eseridir. İslam felsefesi, kelam ve tasavvuf tarihini derinden etkilemiştir. Osmanlı entelektüel hayatında çok önemli bir yer tutmuştur.',
    keywords: ['ibn arabi', 'fütuhat', 'tasavvuf', 'vahdet-i vücud', 'irfan', 'mistisizm']
  },
  {
    id: 504,
    title: 'er-Risâletü\'l-Kuşeyriyye',
    author: 'İmam Abdülkerîm el-Kuşeyrî (986-1072)',
    category: 'Tasavvuf',
    period: '11. yüzyıl',
    description: 'Tasavvufun temel kavramlarını ve büyük sufilerin biyografilerini sistematik olarak sunan klasik bir eserdir. Kuşeyrî, Ehl-i Sünnet kelamcısı olup tasavvufu şeriat çerçevesinde meşrulaştırmak için bu eseri yazmıştır.\n\n83 büyük sufinin kısa biyografisini verdikten sonra tasavvufun temel kavramlarını (makam ve haller) açıklar: tövbe, zühd, sabır, şükür, korku, umut, murakabe, rıza, tevekkül, aşk, vecd, fena, beka vb.',
    significance: 'Tasavvufu şeriat çerçevesinde sistematize eden en önemli klasik eserdir. Medreselerde okutulan temel tasavvuf kitabıdır.',
    keywords: ['kuşeyri', 'risale', 'tasavvuf', 'sufi', 'makam', 'hal', 'biyografi']
  },
  {
    id: 505,
    title: 'Kimyâ-yı Saâdet (Mutluluk Kimyası)',
    author: 'İmam Ebû Hâmid el-Gazâlî (1058-1111)',
    category: 'Tasavvuf',
    period: '12. yüzyıl',
    description: 'Gazâlî\'nin İhyâ\'nın Farsça özetidir denilebilecek eseridir. İhyâ\'nın temel argümanlarını daha popüler bir dilde sunar. 4 bölüm: İbadetler, Muamelat, Helak edici sıfatlar, Kurtarıcı sıfatlar.\n\nEser, nefis bilgisi (marifet-i nefs), kalp bilgisi, dünya bilgisi ve ahiret bilgisi olmak üzere 4 temel bilgi alanını tanımlar. Pratik ve anlaşılır bir üslupla yazılmıştır.',
    significance: 'Farsça İslam-tasavvuf edebiyatının en önemli eserlerinden biridir. İhyâ\'nın çekirdek mesajlarını daha geniş kitlelere ulaştırmıştır.',
    keywords: ['gazali', 'kimya-yı saadet', 'tasavvuf', 'mutluluk', 'nefis', 'kalp']
  },
  {
    id: 506,
    title: 'Hilyetü\'l-Evliyâ ve Tabakâtü\'l-Asfiyâ',
    author: 'Ebû Nuaym el-İsfahânî (948-1038)',
    category: 'Tasavvuf',
    period: '11. yüzyıl',
    description: 'İlk büyük sufi biyografi ansiklopedisidir. 10 ciltten oluşur. Sahabe döneminden başlayarak büyük velilerin ve zahidlerin hayatlarını, sözlerini ve kerametlerini aktarır. 689 biyografi içerir.\n\nEser, sahabenin zühdünü başlangıç noktası alarak tasavvufun İslam\'ın özünden kaynaklandığını göstermeye çalışır.',
    significance: 'İslam tasavvuf tarihinin en kapsamlı biyografi kaynağıdır. Sufi geleneğinin sahabe ve tâbiîn dönemine dayandığını belgeleyen temel eser.',
    keywords: ['ebu nuaym', 'hilye', 'evliya', 'biyografi', 'tasavvuf', 'sufi', 'sahabe']
  },

  // ════════════════════════════════════════════════════════
  // İSLAM DÜŞÜNCESİ VE TARİHİ
  // ════════════════════════════════════════════════════════
  {
    id: 601,
    title: 'Mukaddime',
    author: 'İbn Haldûn (1332-1406)',
    category: 'İslam Düşüncesi',
    period: '14. yüzyıl',
    description: 'Tarih felsefesi, sosyoloji ve siyaset biliminin kurucu eseridir. İbn Haldûn, bu eserde devletlerin doğuş, yükseliş ve çöküşünü analiz eder. "Asabiyet" (grup dayanışması) kavramını geliştirir.\n\nİslam medeniyetinin ekonomi, eğitim, bilim, sanat ve uygarlık anlayışını da inceler. Umran ilmini (medeniyet bilimi) kurmuştur.\n\nEser, Batı dünyası tarafından da "tarih biliminin kurucusu" olarak tanınmıştır. Arnold Toynbee bu eseri "şimdiye kadar herhangi bir dönemde, herhangi bir ülkede, herhangi bir zihin tarafından yazılmış en büyük tarih felsefesi eseri" olarak nitelendirmiştir.',
    significance: 'Sosyoloji ve tarih felsefesinin kurucu eseri. İslam medeniyetinin dünya entelektüel tarihine en büyük katkılarından biri. Modern sosyal bilimler için temel referans.',
    keywords: ['ibn haldun', 'mukaddime', 'tarih', 'sosyoloji', 'asabiyet', 'medeniyet', 'felsefe']
  },
  {
    id: 602,
    title: 'Tehâfütü\'l-Felâsife (Filozofların Tutarsızlığı)',
    author: 'İmam Ebû Hâmid el-Gazâlî (1058-1111)',
    category: 'İslam Düşüncesi',
    period: '11. yüzyıl',
    description: 'İslam felsefe tarihinin dönüm noktalarından biridir. Gazâlî, İbn Sînâ ve Fârâbî başta olmak üzere İslam filozoflarının 20 tezini eleştirir ve bunlardan üçünü küfür olarak nitelendirir:\n1) Alemin ezeliliği (başlangıçsız olduğu) iddiası\n2) Allah\'ın cüzileri bilmediği iddiası\n3) Bedenen hâşrin (diriliş) inkarı\n\nEser, felsefe ile kelam arasındaki tartışmayı doruk noktasına taşımıştır. İbn Rüşd, Tehâfütü\'t-Tehâfüt adlı eseriyle Gazâlî\'ye cevap vermiştir.',
    significance: 'İslam dünyasında felsefe-din ilişkisinin en önemli tartışma metnidir. Felsefenin İslam dünyasındaki seyrini derinden etkilemiştir.',
    keywords: ['gazali', 'tehafüt', 'felsefe', 'ibn sina', 'farabi', 'kelam', 'eleştiri']
  },
  {
    id: 603,
    title: 'el-Milel ve\'n-Nihal',
    author: 'Ebü\'l-Feth eş-Şehristânî (1086-1153)',
    category: 'İslam Düşüncesi',
    period: '12. yüzyıl',
    description: 'İslam dünyasının ilk kapsamlı dinler ve mezhepler ansiklopedisidir. Şehristânî, İslam mezheplerini (73 fırka), Yahudi ve Hristiyan mezheplerini, Mecusileri, Sabiileri, Hinduları ve antik Yunan filozoflarını tasnif ederek tanıtır.\n\nEser, karşılaştırmalı dinler tarihi ve İslam mezhepleri tarihinin en önemli kaynaklarından biridir.',
    significance: 'Dinler tarihi ve mezhep tarihinin öncü eseridir. Modern mukayeseli din çalışmalarının İslami kökenidir.',
    keywords: ['şehristani', 'milel', 'nihal', 'mezhep', 'din', 'fırka', 'karşılaştırma']
  },
  {
    id: 604,
    title: 'Kitâbü\'ş-Şifâ',
    author: 'İbn Sînâ (Avicenna) (980-1037)',
    category: 'İslam Düşüncesi',
    period: '11. yüzyıl',
    description: 'İslam felsefe tarihinin en büyük ansiklopedik eseridir. Mantık, fizik, matematik ve metafizik olmak üzere 4 ana bölümden oluşur. İbn Sînâ, Aristoteles\'in felsefesini İslami çerçeveyle sentezleyerek kendi özgün felsefi sistemini kurmuştur.\n\nEser, ortaçağ Avrupa üniversitelerinde (Latince çevirisiyle) yüzyıllarca okutulan temel felsefe kitabı olmuştur. Varlık-mahiyet ayrımı, zorunlu varlık kavramı, nübüvvet felsefesi gibi konularda çığır açmıştır.',
    significance: 'İslam felsefesinin ve ortaçağ Avrupa felsefesinin en etkili esaridir. Thomas Aquinas\'ın Summa Theologica\'sını derinden etkilemiştir.',
    keywords: ['ibn sina', 'avicenna', 'şifa', 'felsefe', 'mantık', 'metafizik', 'varlık']
  },
  {
    id: 605,
    title: 'el-Munkız mine\'d-Dalâl (Dalaletten Kurtuluş)',
    author: 'İmam Ebû Hâmid el-Gazâlî (1058-1111)',
    category: 'İslam Düşüncesi',
    period: '12. yüzyıl',
    description: 'Gazâlî\'nin otobiyografik eseridir. İlim ve şüphe arasındaki ruhani krizini, kelamcıları, filozofları, Batınileri ve sufileri inceleyişini ve sonunda tasavvufta huzur bulmasını anlatır.\n\n"Hakikati arayan bir düşünürün iç yolculuğu" olarak nitelendirilir. Gazâlî, Nişâbur\'daki Nizamiye Medresesi\'nin başında iken büyük bir bunalım geçirmiş, 11 yıl inzivaya çekilmiş ve bu eseri yazmıştır.',
    significance: 'İslam düşünce tarihinin en etkileyici otobiyografi ve epistemoloji (bilgi teorisi) eseridir. "İslam\'ın Descartes\'ı" denilen Gazâlî\'nin şüphe yönteminin belgesi.',
    keywords: ['gazali', 'munkız', 'dalalet', 'şüphe', 'hakikat', 'tasavvuf', 'otobiyografi']
  },
  {
    id: 606,
    title: 'Târîhu\'r-Rusül ve\'l-Mülûk (Taberi Tarihi)',
    author: 'İmam Muhammed ibn Cerîr et-Taberî (839-923)',
    category: 'İslam Düşüncesi',
    period: '10. yüzyıl',
    description: 'İslam tarihyazımının en büyük ve en kapsamlı eseridir. Yaratılıştan başlayarak 915 yılına kadar olan dünya tarihini kronolojik olarak anlatır. 40 ciltten oluşur.\n\nTaberî, olayları farklı kaynaklardan aktarır ve okuyucuya rivayetler arasında seçim yapma imkânı tanır. Hz. Peygamber\'in siyeri, Hulefa-i Raşidin dönemi, Emevi ve Abbasi tarihini detaylı aktarır.',
    significance: 'İslam tarih yazımının temel eseridir. Kendinden sonraki tüm İslam tarihçilerinin ana kaynağıdır.',
    keywords: ['taberi', 'tarih', 'siyer', 'hulefa-i raşidin', 'emevi', 'abbasi']
  },

  // ════════════════════════════════════════════════════════
  // SİYER — Hz. Peygamber'in Hayatı
  // ════════════════════════════════════════════════════════
  {
    id: 701,
    title: 'es-Sîretü\'n-Nebeviyye (İbn Hişâm Siyeri)',
    author: 'İbn Hişâm (ö. 833), aslı İbn İshâk (704-767)',
    category: 'Siyer',
    period: '8-9. yüzyıl',
    description: 'Hz. Peygamber\'in hayatını anlatan en eski ve en güvenilir siyer kitabıdır. İbn İshâk\'ın yazdığı Sîretü Resûlillah eserinin İbn Hişâm tarafından düzenlenmiş halidir.\n\nHz. İbrahim\'den başlayarak Hz. Muhammed\'in doğumu, çocukluğu, gençliği, peygamberlik öncesi, ilk vahiy, Mekke dönemi, hicret, Medine dönemi, gazveler ve vefatını detaylı anlatır.',
    significance: 'Siyer ilminin kurucu eseridir. Hz. Peygamber\'in hayatı hakkındaki en eski ve en güvenilir tarihsel kaynak.',
    keywords: ['ibn hişam', 'ibn ishak', 'siyer', 'peygamber', 'hayat', 'mekke', 'medine']
  },
  {
    id: 702,
    title: 'eş-Şemâilü\'l-Muhammediyye',
    author: 'İmam Muhammed ibn Îsâ et-Tirmizî (824-892)',
    category: 'Siyer',
    period: '9. yüzyıl',
    description: 'Hz. Peygamber\'in fiziksel özellikleri, giyim kuşamı, yeme-içme adabı, uyku düzeni, konuşma tarzı, gülümsemesi, yürüyüşü gibi şahsi özelliklerini anlatan hadis derlemesidir.\n\n55 bölüm ve yaklaşık 400 hadisten oluşur. Hz. Peygamber\'i tanımak ve örnek almak isteyenler için eşsiz bir kaynaktır.',
    significance: '"Şemail" (Peygamber\'in dış ve iç güzellikleri) türünün en meşhur eseridir. Hz. Peygamber\'e duyulan muhabbetin edebiyata yansıması.',
    keywords: ['tirmizi', 'şemail', 'peygamber', 'sıfat', 'ahlak', 'sünnet']
  },
  {
    id: 703,
    title: 'Zâdü\'l-Meâd fî Hedyi Hayri\'l-İbâd',
    author: 'İbn Kayyim el-Cevziyye (1292-1350)',
    category: 'Siyer',
    period: '14. yüzyıl',
    description: 'Hz. Peygamber\'in günlük yaşamını, ibadetlerini, ahlakını, savaş ve barış pratiklerini, hukuki kararlarını ve tıbbi tavsiyelerini anlatan kapsamlı bir eserdir. 5 ciltten oluşur.\n\nSadece tarihsel bir siyer değil, aynı zamanda bir fıkıh ve ahlak kitabıdır. Hz. Peygamber\'in hayatından pratik dersler çıkarır.',
    significance: 'Siyer-fıkıh sentezinin en başarılı eseridir. Hz. Peygamber\'in sünnetini çok boyutlu anlatan nadir eserlerdendir.',
    keywords: ['ibn kayyim', 'zadül mead', 'siyer', 'sünnet', 'peygamber', 'pratik']
  },

  // ════════════════════════════════════════════════════════
  // İLMİHAL — Pratik Din Bilgisi
  // ════════════════════════════════════════════════════════
  {
    id: 801,
    title: 'İslam İlmihali (Diyanet)',
    author: 'Diyanet İşleri Başkanlığı Komisyonu',
    category: 'İlmihal',
    period: '21. yüzyıl',
    description: 'TDV (Türkiye Diyanet Vakfı) tarafından yayınlanan kapsamlı ilmihal kitabıdır. 2 ciltten oluşur: 1. cilt İman ve İbadetler, 2. cilt İslam ve Toplum.\n\nGünümüz Türkçesiyle yazılmış, akademik olarak güvenilir, tüm mezheplerin görüşlerini sunan modern bir ilmihaldir. Üniversite akademisyenleri tarafından hazırlanmıştır.',
    significance: 'Türkiye\'nin resmi dini kurumu tarafından hazırlanan en güncel ve en kapsamlı ilmihaldir.',
    keywords: ['diyanet', 'ilmihal', 'ibadet', 'iman', 'türkçe', 'güncel']
  },
  {
    id: 802,
    title: 'Mültekâ\'l-Ebhur',
    author: 'İbrahim el-Halebî (ö. 1549)',
    category: 'İlmihal',
    period: '16. yüzyıl',
    description: 'Osmanlı\'nın resmi fıkıh/ilmihal el kitabıdır. Hanefi fıkhının temel konularını özlü ve pratik bir şekilde sunar. Osmanlı mahkemelerinde kadıların referans kitabıydı.\n\nÜzerine birçok şerh yazılmıştır; en meşhuru Damad Efendi\'nin Mecmaʿu\'l-Enhur\'udur.',
    significance: 'Osmanlı devletinin resmi fıkıh el kitabıdır. 400 yıl boyunca Osmanlı yargı sisteminin temel referansı olmuştur.',
    keywords: ['mülteka', 'halebi', 'osmanlı', 'hanefi', 'fıkıh', 'ilmihal']
  },

  // ════════════════════════════════════════════════════════
  // TASAVVUF VE AHLAK KLASİKLERİ
  // ════════════════════════════════════════════════════════
  {
    id: 803,
    title: 'Mesnevî-i Ma\'nevî',
    author: 'Mevlana Celaleddin-i Rûmî (ö. 1273)',
    category: 'Tasavvuf',
    period: '13. yüzyıl',
    description: 'Farsça yazılmış 6 ciltlik dev manzum eser. 25.000\'den fazla beyit içerir. İçinde yüzlerce hikaye, mesel ve kıssa vardır — her biri tasavvufi bir hakikati anlatır.\n\nMevlana, Kuran ayetleri ve hadisleri hikayelerle açıklar. İnsan nefsinin terbiyesi, ilahi aşk, tevhid, sabır, şükür gibi temaları işler. "Dinle neyden" diye başlayan ilk beyit, insanın aslından (Allah\'tan) ayrılışının feryadını anlatır.',
    significance: 'Dünya edebiyatının en büyük eserlerinden biri. İslam tasavvufunun zirvesi kabul edilir. 50\'den fazla dile çevrilmiştir.',
    keywords: ['mevlana', 'mesnevi', 'tasavvuf', 'ney', 'aşk', 'hikaye', 'farsça']
  },
  {
    id: 804,
    title: 'el-Hikemü\'l-Atâiyye',
    author: 'İbn Atâullah el-İskenderî (ö. 1309)',
    category: 'Tasavvuf',
    period: '13. yüzyıl',
    description: 'Kısa ve özdeyiş formunda yazılmış tasavvufi hikmetler kitabı. Yaklaşık 264 hikmet (vecize) içerir. Tevekkül, teslimiyet, ihlâs, riya, nefs terbiyesi gibi konuları işler.\n\nÖrnek hikmetler: "Senin için en hayırlı vakit, nefsinde bir varlık görmediğin ve yokluğunu hissettiğin vakittir." "Amelin semerelerini acele istemen, ahmaklığın alametidir."',
    significance: 'Tasavvufi ahlak edebiyatının en çok okunan eserlerinden biri. Şâzeliyye tarikatının temel metni.',
    keywords: ['ibn ataullah', 'hikem', 'hikmet', 'tasavvuf', 'özdeyiş', 'ahlak']
  },
  {
    id: 805,
    title: 'Fütûhât-ı Mekkiyye',
    author: 'Muhyiddin İbnü\'l-Arabî (ö. 1240)',
    category: 'Tasavvuf',
    period: '13. yüzyıl',
    description: 'İslam tasavvuf literatürünün en hacimli ve en derin eseri. 37 cilt, 560 bölümden oluşur. Mekke\'de başladığı "manevi fetihler"i konu alır.\n\nVahdet-i vücud (varlığın birliği) felsefesinin en kapsamlı açıklamasıdır. Kozmoloji, marifet, velâyet, nübüvvet, ilahi isimler, insân-ı kâmil gibi konuları işler.',
    significance: 'İslam mistisizminin en derin ve en tartışmalı eseri. "Şeyhü\'l-Ekber" (en büyük şeyh) unvanıyla anılan İbnü\'l-Arabî\'nin başyapıtıdır.',
    keywords: ['ibnül arabi', 'fütuhat', 'mekkiye', 'tasavvuf', 'vahdet', 'vücud']
  },

  // ════════════════════════════════════════════════════════
  // MODERN DÖNEM ESERLERİ
  // ════════════════════════════════════════════════════════
  {
    id: 806,
    title: 'Risale-i Nur Külliyatı',
    author: 'Bediüzzaman Said Nursi (ö. 1960)',
    category: 'Kelam',
    period: '20. yüzyıl',
    description: 'Modern çağda imanın akli ve kalbi temellerini savunan 130 parçalık külliyat. Asıl adı "Sözler"dir. Materyalizm, ateizm ve pozitivizme karşı iman hakikatlerini akli delillerle ispat eder.\n\nÖnemli bölümler: Sözler (33 Söz), Mektubat (33 Mektup), Lem\'alar (33 Lem\'a), Şualar (15 Şua). Haşir (diriliş), kader, tevhid, nübüvvet, Kuran\'ın mucizeliği gibi konuları modern bir dille işler.',
    significance: '20. yüzyılın en etkili İslami eserlerinden biri. Milyonlarca okuyucuya ulaşmış, 50+ dile çevrilmiştir.',
    keywords: ['said nursi', 'risale', 'nur', 'iman', 'akıl', 'kelam', 'modern']
  },
  {
    id: 807,
    title: 'Fıkhu\'s-Sünne',
    author: 'Seyyid Sabık (ö. 2000)',
    category: 'Fıkıh',
    period: '20. yüzyıl',
    description: 'Modern dönemin en yaygın kullanılan fıkıh kitabı. 3 ciltten oluşur. Dört mezhebin görüşlerini karşılaştırmalı olarak sunar ve en kuvvetli delilli görüşü tercih eder.\n\nKonular: Taharet, namaz, oruç, zekat, hac, nikah, talak, hudud, cihad, yemek-içmek adabı. Sade Arapçayla yazılmış, hadis kaynaklarını açıkça belirtir.',
    significance: 'Modern karşılaştırmalı fıkhın en popüler eseri. Dünya genelinde İslami eğitim kurumlarında ders kitabı olarak okutulur.',
    keywords: ['seyyid sabık', 'fıkhüs sünne', 'fıkıh', 'karşılaştırma', 'mezhep', 'modern']
  },
  {
    id: 808,
    title: 'el-Müstedrek ale\'s-Sahîhayn',
    author: 'Hakim en-Nîsâbûrî (ö. 1014)',
    category: 'Hadis',
    period: '11. yüzyıl',
    description: 'Buhari ve Müslim\'in şartlarına uyduğu halde Sahihayn\'a almadıkları hadisleri toplamak amacıyla derlenmiştir. 8.803 hadis içerir.\n\nHakim\'in tashih (sahih sayma) kriteri bazen gevşek bulunmuş, bu nedenle Zehebi "Telhîs" adlı eserinde her hadisi değerlendirmiştir. Yine de hadis ilminde önemli bir tamamlayıcı kaynaktır.',
    significance: 'Sahihayn\'ı tamamlayan en önemli hadis koleksiyonudur. Hadis araştırmacıları için vazgeçilmez bir kaynak.',
    keywords: ['hakim', 'müstedrek', 'hadis', 'sahihayn', 'buhari', 'müslim', 'tamamlayıcı']
  },
];
