/* ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat & Kurul Pusulası — Doç. Dr. Miraç Barış Usta (OMÜ Tıp ÇRS)
   %100 istemci taraflı, sıfır hasta verisi kaydeden (KVKK uyumlu) klinik-hukuki karar destek ve eğitim motoru.
   Lisans: CC BY-NC-SA 4.0 */
(function () {
  'use strict';

  const COZGER_DUZEYLERI_8 = [
    {
      kod: 0,
      id: 'ogy',
      ad: 'Özel gereksinimi yoktur (ÖGY)',
      ek3Oran: '%0–19 (Eşik altı)',
      agirEngelli: false,
      hakOzeti: 'ÇÖZGER özel gereksinim eşiği karşılanmaz; poliklinik izlemi ve okul PDR sınıf içi rehberlik desteği sürdürülür.',
    },
    {
      kod: 1,
      id: 'ogv',
      ad: 'Özel gereksinimi vardır (ÖGV)',
      ek3Oran: '%20–39',
      agirEngelli: false,
      hakOzeti: 'RAM eğitsel değerlendirme ve özel eğitim rehabilitasyon desteği başvurusu yapılabilir (2022 aylığı ve vergi indirimi %40 eşiğinin altındadır).',
    },
    {
      kod: 2,
      id: 'hafif-ogv',
      ad: 'Hafif düzeyde özel gereksinimi vardır',
      ek3Oran: '%40–49',
      agirEngelli: false,
      hakOzeti: 'RAM özel eğitim desteği + gelir şartı sağlanırsa 2022 sayılı Kanun 18 yaş altı engelli yakını aylığı + 3. derece gelir vergisi engellilik indirimi.',
    },
    {
      kod: 3,
      id: 'orta-ogv',
      ad: 'Orta düzeyde özel gereksinimi vardır',
      ek3Oran: '%50–59',
      agirEngelli: false,
      hakOzeti: 'RAM özel eğitim desteği + gelir şartıyla 2022 engelli yakını aylığı + 3. derece gelir vergisi engellilik indirimi.',
    },
    {
      kod: 4,
      id: 'ileri-ogv',
      ad: 'İleri düzeyde özel gereksinimi vardır',
      ek3Oran: '%60–69',
      agirEngelli: false,
      hakOzeti: 'RAM özel eğitim desteği + gelir şartıyla 2022 engelli yakını aylığı + 2. derece gelir vergisi engellilik indirimi.',
    },
    {
      kod: 5,
      id: 'cok-ileri-ogv',
      ad: 'Çok ileri düzeyde özel gereksinimi vardır',
      ek3Oran: '%70–79',
      agirEngelli: true,
      hakOzeti: 'ÇÖZGER Madde 15/1 uyarınca ağır engellilik sayılır: gelir ve bakım heyeti şartıyla Evde Bakım Yardımı + RAM + 2022 aylığı + 2. derece vergi indirimi.',
    },
    {
      kod: 6,
      id: 'bogv',
      ad: 'Belirgin özel gereksinimi vardır (BÖGV)',
      ek3Oran: '%80–89',
      agirEngelli: true,
      hakOzeti: 'ÇÖZGER Madde 15/1 uyarınca ağır engellilik sayılır: Evde Bakım Yardımı (şartlarıyla) + RAM + 2022 aylığı + 1. derece vergi indirimi.',
    },
    {
      kod: 7,
      id: 'okgv',
      ad: 'Özel koşul gereksinimi vardır (ÖKGV)',
      ek3Oran: '%90–99',
      agirEngelli: true,
      hakOzeti: 'ÇÖZGER Madde 15/1 uyarınca ağır engellilik sayılır: Evde Bakım Yardımı + ÖTV İstisnalı Araç Hakkı + RAM + 2022 aylığı + 1. derece vergi indirimi.',
    },
  ];

  const EK1_ONERILER_10 = [
    { id: 'ek1-bilissel', no: 1, ad: '1. Bilişsel işlevlerin desteklenmesi için rehabilitasyon ya da erken destek (müdahale)' },
    { id: 'ek1-fizyo-ergo', no: 2, ad: '2. Fizyoterapi, ergoterapi, rehabilitasyon' },
    { id: 'ek1-cihaz-ortez', no: 3, ad: '3. Cihaz, ortez, protez, tekerlekli sandalye ve benzerleri' },
    { id: 'ek1-dil-konusma', no: 4, ad: '4. Dil ve konuşma terapisi ya da rehabilitasyonu' },
    { id: 'ek1-isitme', no: 5, ad: '5. İşitme' },
    { id: 'ek1-gorme', no: 6, ad: '6. Görme' },
    { id: 'ek1-osb', no: 7, ad: '7. Otizm spektrum bozukluğu için terapi ya da rehabilitasyon' },
    { id: 'ek1-oog', no: 8, ad: '8. Özgül öğrenme güçlüğü için terapi ya da rehabilitasyon' },
    { id: 'ek1-evde-hastanede', no: 9, ad: '9. Evde ya da hastanede rehabilitasyon' },
    { id: 'ek1-diger', no: 10, ad: '10. Diğer' },
  ];

  const COZGER_SABLONLAR_10 = [
    {
      id: 'sinir-mental',
      ad: 'Sınırda Bilişsel İşlevsellik (IQ 70–79 + Uyum Güçlüğü)',
      alanlar: { bilissel: 1, crs: 0, dil: 0, diger: 0 },
      ek1: ['ek1-bilissel'],
      klinikNot: 'Bilişsel Gelişim alanında yalnızca IQ değil klinik uyum işlevselliği (Tassé ve ark. 2016) birlikte değerlendirilir; genellikle süreli izlem planlanır.',
    },
    {
      id: 'zy-hafif',
      ad: 'Hafif Düzeyde Zihinsel Yetersizlik (F70)',
      alanlar: { bilissel: 2, crs: 0, dil: 0, diger: 0 },
      ek1: ['ek1-bilissel'],
      klinikNot: 'Kavramsal, sosyal ve pratik uyum alanları psikometrik testlerle (WISC-R/WISC-IV) birlikte belgelendirilmelidir.',
    },
    {
      id: 'zy-orta',
      ad: 'Orta Düzeyde Zihinsel Yetersizlik (F71)',
      alanlar: { bilissel: 4, crs: 0, dil: 0, diger: 0 },
      ek1: ['ek1-bilissel', 'ek1-dil-konusma'],
      klinikNot: 'İletişim desteği eşlik ediyorsa Dil-Konuşma-İletişim alanı ve Ek-1 #4 kutusu birlikte değerlendirilir.',
    },
    {
      id: 'zy-agir',
      ad: 'Ağır Düzeyde Zihinsel Yetersizlik (F72)',
      alanlar: { bilissel: 6, crs: 0, dil: 0, diger: 0 },
      ek1: ['ek1-bilissel', 'ek1-dil-konusma'],
      klinikNot: 'BÖGV (%80–89) Madde 15/1 kapsamında ağır engellilik sayılır; etiyolojik genetik/nörolojik eşlikçiler ilgili branşça ayrıca işlenir.',
    },
    {
      id: 'zy-cok-agir',
      ad: 'Çok Ağır Düzeyde Zihinsel Yetersizlik (F73)',
      alanlar: { bilissel: 7, crs: 0, dil: 0, diger: 0 },
      ek1: ['ek1-bilissel', 'ek1-dil-konusma', 'ek1-evde-hastanede'],
      klinikNot: 'Tam bakım ve çoklu rehabilitasyon gereksinimi; evde destek eğitimi düşünülüyorsa Ek-1 #9 kutusu önem taşır.',
    },
    {
      id: 'osb',
      ad: 'Otizm Spektrum Bozukluğu (F84.0 / F84.9)',
      alanlar: { bilissel: 0, crs: 7, dil: 0, diger: 0 },
      ek1: ['ek1-osb', 'ek1-dil-konusma'],
      klinikNot: 'Mevcut ÇÖZGER Ek-2 kılavuzunda OSB belirti şiddeti ayrımı olmaksızın ÖKGV olarak tanımlıdır; erken yaş ve silik/hafif bulgularda SPİB ayırıcı tanısı ile süreli kontrol raporu önem taşır (Bozduman Çelebi & Kütük 2025).',
    },
    {
      id: 'oog',
      ad: 'Özgül Öğrenme Güçlüğü (F81 — Disleksi / Disgrafi / Diskalkuli)',
      alanlar: { bilissel: 0, crs: 1, dil: 0, diger: 0 },
      ek1: ['ek1-oog'],
      klinikNot: 'Bilişsel kapasitenin zihinsel yetersizlik sınırının üzerinde olduğu ve akademik işlev kaybının sürdüğü klinik/psikometrik batarya ile doğrulanır.',
    },
    {
      id: 'dil-konusma',
      ad: 'Dil, Konuşma Sesi veya Akıcılık Bozukluğu',
      alanlar: { bilissel: 0, crs: 0, dil: 1, diger: 0 },
      ek1: ['ek1-dil-konusma'],
      klinikNot: 'İşitme kaybının dışlanması için KBB/odyoloji değerlendirmesi kontrol edilmeli; işlevsel iletişim kısıtlılığı derecesine göre düzey seçilmelidir.',
    },
    {
      id: 'spib-dehb-duygudurum',
      ad: 'Tedaviye Kısmi Yanıtlı SPİB / DEHB / Tik / Duygudurum Bozukluğu',
      alanlar: { bilissel: 0, crs: 1, dil: 0, diger: 0 },
      ek1: ['ek1-diger'],
      klinikNot: 'Tanı adı tek başına otomatik rapor doğurmaz; etkin tedaviye karşın süren günlük yaşam ve okul katılım kısıtlılığı düzeyine göre kurul karar verir.',
    },
    {
      id: 'agir-psikoz-duygudurum',
      ad: 'Tedaviye Dirençli Ağır Psikotik / Bipolar Bozukluk',
      alanlar: { bilissel: 0, crs: 6, dil: 0, diger: 0 },
      ek1: ['ek1-diger'],
      klinikNot: 'Tedaviyle işlevselliği düzelmeyen ağır olgularda kılavuz ölçütlerine göre BÖGV/ÖKGV ve süreli kontrol muayenesi değerlendirilir.',
    },
  ];

  const BEP_UYARLAMALARI_10 = [
    { id: 'on-sira', ad: 'Dikkat dağıtıcı uyaranlardan (kapı/pencere) uzak, öğretmene yakın oturma düzeni' },
    { id: 'parcali-yonerge', ad: 'Uzun görev ve yönergelerin kısa, somut, tek adımlı parçalara bölünmesi' },
    { id: 'ek-sure', ad: 'Sınıf içi yazılı/uygulama sınavlarında ek süre ve okuma-anlama kontrolü' },
    { id: 'tek-kisilik-salon', ad: 'Dikkat/duyusal yüklenme veya tik artışında ayrı/sakin sınav ortamı değerlendirmesi' },
    { id: 'okuyucu-kodlayici', ad: 'Ağır okuma-yazma güçlüğünde yüksek sesle okuma veya yazım/imla hatasından puan kırmama' },
    { id: 'hareket-molasi', ad: 'Uzun ders bloklarında yapılandırılmış kısa regülasyon / hareket molası izni' },
    { id: 'gorsel-cizelge', ad: 'Günlük ders akışı ve geçişler için görsel çizelge ve önceden haber verme (OSB/kaygı)' },
    { id: 'duyusal-koruma', ad: 'Zil/kalabalık/gürültü hassasiyetinde sakinleşme köşesi ve duyusal uyarlama' },
    { id: 'destek-egitim-odasi', ad: 'Okul bünyesinde Destek Eğitim Odası ve BEP Geliştirme Birimi toplantısı planlanması' },
    { id: 'kademeli-okula-donus', ad: 'Uzun devamsızlık, okul reddi veya evde eğitim sonrasında kademeli okula dönüş planı' },
  ];

  const CKK_TEDBIRLERI_5 = [
    { id: 'danismanlik', md: 'ÇKK md. 5/1-a', ad: 'Danışmanlık Tedbiri (Aile ve çocuk danışmanlığı — ASH / MEB / Yerel Yönetimler)' },
    { id: 'egitim', md: 'ÇKK md. 5/1-b', ad: 'Eğitim Tedbiri (Örgün/mesleki eğitim, özel eğitim — MEB / ÇSGB)' },
    { id: 'bakim', md: 'ÇKK md. 5/1-c', ad: 'Bakım Tedbiri (Kurum bakımı veya koruyucu aile hizmeti — ASH)' },
    { id: 'saglik', md: 'ÇKK md. 5/1-d', ad: 'Sağlık Tedbiri (Fiziksel ve ruhsal tedavi / izlem — Sağlık Bakanlığı)' },
    { id: 'barinma', md: 'ÇKK md. 5/1-e', ad: 'Barınma Tedbiri (Yaşam yeri olmayan çocuklu kimseler / gebe çocuklar — MEB / ASH)' },
  ];

  const PUSULA_SENARYOLARI_6 = [
    {
      id: 'p-cozger-coklu',
      baslik: 'ÇÖZGER kurulunda birden fazla alanda (ör. Bilişsel + ÇRS + Dil) özel gereksinim var',
      ozet: 'Madde 8/1-g en üst düzey kuralı (Balthazard yapılmaz), Ek-3 oran karşılığı ve Ek-1 10 öneri kutusu.',
      hedef: 'cozger-kurul',
    },
    {
      id: 'p-okul-bep',
      baslik: 'Aile veya öğretmen sınıf içi BEP uyarlaması ve RAM yönlendirme yazısı istiyor',
      ozet: 'Sıfır kişisel veriyle tek sayfa A4 Veli & Okul Rehberlik (PDR/BEP) Yönlendirme Formu yazdır.',
      hedef: 'ram-bep-sinav',
    },
    {
      id: 'p-evde-sinav',
      baslik: 'Ağır tıbbi/psikiyatrik tablo nedeniyle Evde Eğitim veya LGS / ÖSYM-YKS sınav tedbiri soruluyor',
      ozet: 'MEB Madde 14 (≥12 hafta rapor, ≥10/16 saat, meslek lisesi 9. sınıf sınırı) ve ÖSYM resmi rapor takvimi.',
      hedef: 'ram-bep-sinav',
    },
    {
      id: 'p-adli-tck31',
      baslik: 'Mahkemeden 12–15 yaş (veya sağır-dilsiz 15–18 yaş) suça sürüklenen çocuk müzekkeresi geldi',
      ozet: 'Olay tarihi tam yaş hesabı, TCK 31–33 sağır-dilsiz +3 yaş kaydırma ve 691 Yargıtay bozma kontrol listesi.',
      hedef: 'adli-crs',
    },
    {
      id: 'p-gecis-18',
      baslik: 'ÇÖZGER takipli genç 17 yaş 9 ayı geçti, 18 yaş erişkin raporu ve vasi/velayet soruluyor',
      ozet: 'Madde 11/6 (<3 ay başvuru penceresi), erişkin Balthazard simülatörü, Tam Bağımlı ve TMK 405 / 419/3.',
      hedef: 'gecis-18-yas',
    },
    {
      id: 'p-istismar',
      baslik: 'Değerlendirme sırasında çocuğun istismar veya ihmal mağduru olduğundan kuşkulanıldı',
      ozet: 'Adli ÇRS modülündeki güvenlik bayrağı ve doğrudan TCK 280 / ÇİM Çocuk İstismarı Bildirim Akışı bağlantısı.',
      hedef: 'adli-crs',
    },
  ];

  const KAYNAKCA_25 = [
    { id: 'k-bozduman2025', doi: '10.4274/tjcamh.galenos.2024.34966', modul: 'cozger-kurul', atif: 'Bozduman Çelebi S, Kütük MÖ (2025). The Difficulties Faced in Practices in Child and Adolescent Psychiatry After the Acceptance of the Regulation on Assessment of Special Needs for Children (RASNC). Turk J Child Adolesc Ment Health, 32(3), 175–186.' },
    { id: 'k-guller2021', doi: '10.5505/kpd.2020.02438', modul: 'cozger-kurul', atif: 'Güller B, Yaylacı F (2021). Çocuklar için özel gereksinim raporuna geçiş sonrası bir yıllık sağlık kurulu verilerinin değerlendirilmesi. Klinik Psikiyatri Dergisi (J Clin Psychiatry), 24(2), 207–216.' },
    { id: 'k-tasse2016', doi: '10.1352/1934-9556-54.6.381', modul: 'cozger-kurul', atif: 'Tassé MJ, Luckasson R, Schalock RL (2016). The Relation Between Intellectual Functioning and Adaptive Behavior in the Diagnosis of Intellectual Disability. Intellect Dev Disabil, 54(6), 381–390.' },
    { id: 'k-simeonsson2012', doi: '10.3109/07434618.2011.653829', modul: 'cozger-kurul', atif: 'Simeonsson RJ, Björck-Åkesson E, Lollar DJ (2012). Communication, Disability, and the ICF-CY. Augment Altern Commun, 28(1), 3–10.' },
    { id: 'k-ellingsen2024', doi: '10.1080/09638288.2024.2303385', modul: 'cozger-kurul', atif: 'Ellingsen KM, Simeonsson RJ (2024). Defining childhood disability: ICF-CY developmental code sets. Disabil Rehabil, 46(22), 5304–5312.' },
    { id: 'k-simeonsson2014', doi: '10.3109/09638288.2014.892638', modul: 'cozger-kurul', atif: 'Simeonsson RJ, Lollar D, Björck-Åkesson E, et al. (2014). ICF and ICF-CY lessons learned: Pandora’s box of personal factors. Disabil Rehabil, 36(25), 2187–2194.' },
    { id: 'k-karal2022', doi: '10.3109/13668250.2021.2011173', modul: 'ram-bep-sinav', atif: 'Karal MA, Ünlüol Ünal N (2022). The showcase of special education in Turkey: Guidance and research centres. J Intellect Dev Disabil, 47(4), 318–328.' },
    { id: 'k-meral2015', doi: '10.1080/08856257.2014.964579', modul: 'ram-bep-sinav', atif: 'Meral BF (2015). Obstacles to special education for students with intellectual disabilities in Turkey: a brief report. Eur J Spec Needs Educ, 30(1), 93–105.' },
    { id: 'k-sireci2005', doi: '10.3102/00346543075004457', modul: 'ram-bep-sinav', atif: 'Sireci SG, Scarpati SE, Li S (2005). Test Accommodations for Students With Disabilities: An Analysis of the Interaction Hypothesis. Rev Educ Res, 75(4), 457–490.' },
    { id: 'k-lovett2010', doi: '10.3102/0034654310364063', modul: 'ram-bep-sinav', atif: 'Lovett BJ (2010). Extended Time Testing Accommodations for Students With Disabilities. Rev Educ Res, 80(4), 611–638.' },
    { id: 'k-lovett2015', doi: '10.1177/1087054713510560', modul: 'ram-bep-sinav', atif: 'Lovett BJ, Leja AM (2015). ADHD Symptoms and Benefit From Extended Time Testing Accommodations. J Atten Disord, 19(2), 167–172.' },
    { id: 'k-boonen2012', doi: '10.1111/j.1365-2214.2011.01279.x', modul: 'ram-bep-sinav', atif: 'Boonen H, Petry K (2012). How do children with a chronic or long-term illness perceive their school re-entry after a period of homebound instruction? Child Care Health Dev, 38(4), 490–496.' },
    { id: 'k-bertizlioglu2023', doi: '10.17986/blm.1635', modul: 'adli-crs', atif: 'Bertizlioğlu O, Çelik C (2023). Suça Sürüklenen Çocuklarda Yargıtay Bozma Kararlarına Göre Adli Psikiyatrik Raporlarda Dikkat Edilecek Hususlar. Adli Tıp Bülteni (Bull Leg Med), 28(2), 112–120.' },
    { id: 'k-igde2026', doi: '10.17986/blm.1798', modul: 'adli-crs', atif: 'İğde EN, Demiray E, Kurtboğan B, Tümer AR, Evinç ŞG, Balseven Odabaşı A, Foto Özdemir D (2026). Cinsel istismar olgularında suça sürüklenen çocukların ceza sorumluluğu açısından değerlendirilmesi: İki olgu sunumu. Adli Tıp Bülteni, 31(1), 98–104.' },
    { id: 'k-gunduz2026', doi: '10.17986/blm.1770', modul: 'adli-crs', atif: 'Gündüz Çilci Y, Aydoğan HC, Yaşar Teke H (2026). Regular psychiatric follow-up and the resolution of court-mandated health measures in children. Bull Leg Med, 31(1), 1–8.' },
    { id: 'k-yildiz2018', doi: '10.17986/blm.2018345606', modul: 'adli-crs', atif: 'Yıldız A (2018). Çocuk ve Ergenlerde Nöroanatomik Gelişimin Çocuk Ceza Sorumluluğuna Etkisi. Adli Tıp Bülteni, 23(3), 190–200.' },
    { id: 'k-steinberg2003', doi: '10.1037/0003-066x.58.12.1009', modul: 'adli-crs', atif: 'Steinberg L, Scott ES (2003). Less Guilty by Reason of Adolescence: Developmental Immaturity, Diminished Responsibility, and the Juvenile Death Penalty. Am Psychol, 58(12), 1009–1018.' },
    { id: 'k-grisso2003', doi: '10.1023/a:1024065015717', modul: 'adli-crs', atif: 'Grisso T, Steinberg L, Woolard J, et al. (2003). Juveniles’ competence to stand trial: A comparison of adolescents’ and adults’ capacities as trial defendants. Law Hum Behav, 27(4), 333–363.' },
    { id: 'k-cauffman2000', doi: '10.1002/bsl.416', modul: 'adli-crs', atif: 'Cauffman E, Steinberg L (2000). (Im)maturity of judgment in adolescence: why adolescents may be less culpable than adults. Behav Sci Law, 18(6), 741–760.' },
    { id: 'k-white2018', doi: '10.1542/peds.2018-2587', modul: 'gecis-18-yas', atif: 'White PH, Cooley WC; Transitions Clinical Report Authoring Group / AAP / AAFP / ACP (2018). Supporting the Health Care Transition From Adolescence to Adulthood in the Medical Home. Pediatrics, 142(5), e20182587.' },
    { id: 'k-singh2009', doi: '10.1097/yco.0b013e32832c9221', modul: 'gecis-18-yas', atif: 'Singh SP (2009). Transition of care from child to adult mental health services: the great divide. Curr Opin Psychiatry, 22(4), 386–390.' },
    { id: 'k-hill2019', doi: '10.1111/camh.12339', modul: 'gecis-18-yas', atif: 'Hill A, Wilde S, Tickle A (2019). Review: Transition from Child and Adolescent Mental Health Services (CAMHS) to Adult Mental Health Services (AMHS): a meta-synthesis. Child Adolesc Ment Health, 24(4), 295–306.' },
    { id: 'k-pallisera2014', doi: '10.3109/13668250.2014.938032', modul: 'gecis-18-yas', atif: 'Pallisera M, Vilà M, Fullana J (2014). Transition to adulthood for young people with intellectual disability: Exploring transition partnerships. J Intellect Dev Disabil, 39(4), 333–341.' },
    { id: 'k-gauthier2021', doi: '10.3109/13668250.2021.1873753', modul: 'gecis-18-yas', atif: 'Gauthier-Boudreault C, Couture M, Gallagher F (2021). Obstacles to the transition to adulthood of people with severe to profound intellectual disability and potential solutions. J Intellect Dev Disabil, 46(3), 239–249.' },
    { id: 'k-shogren2017', doi: '10.1352/1934-9556-55.6.432', modul: 'gecis-18-yas', atif: 'Shogren KA, Wehmeyer ML, Uyanik H, Heidrich M (2017). Development of the Supported Decision Making Inventory System. Intellect Dev Disabil, 55(6), 432–439.' },
  ];

  // 12 vaka: 4 module 3'er soru; dogru siklar 0, 1, 2, 3 arasinda tam 3-3-3-3 dagilimli.
  const VAKA_SORULARI_12 = [
    {
      id: 'v1',
      modul: 'cozger-kurul',
      soru: '9 yaşında çocuk ÇÖZGER sağlık kurulunda değerlendiriliyor: Bilişsel Gelişim alanında "Hafif düzeyde ÖGV" (Ek-3 karşılığı %40–49), Çocuk ve Genç Psikiyatrisi alanında ÖÖG nedeniyle "ÖGV" (%20–39) ve Dil-Konuşma-İletişim alanında "ÖGV" (%20–39) saptanıyor. Nihai ÇÖZGER rapor düzeyi ve hesaplama kuralı hangisidir?',
      secenekler: [
        'ÇÖZGER Madde 8/1-g uyarınca alanlar arasında toplama veya Balthazard formülü uygulanmaz; en üst düzey olan "Hafif düzeyde özel gereksinimi vardır" esas alınır ve tüm alanların açıklamaları ile Ek-1 önerileri rapora işlenir',
        'Üç alanın oranları aritmetik toplanarak %80–89 Belirgin ÖGV (BÖGV) verilir',
        'Balthazard formülüyle %40 + %20 + %20 birleştirilerek %62 İleri düzeyde ÖGV yazılır',
        'Yalnızca en düşük alan yazılır ve diğer alanların Ek-1 rehabilitasyon kutuları boş bırakılır',
      ],
      dogru: 0,
      aciklama: 'ÇÖZGER Yönetmeliği Madde 8/1-g uyarınca 18 yaş altı çoklu gereksinim alanlarında matematiksel toplama veya Balthazard formülü kesinlikle uygulanmaz; işaretlenen alanlardan en üst düzey nihai rapor düzeyi olarak kabul edilir ve tüm alanların gereksinimleri raporda belirtilir.',
      doi: '10.5505/kpd.2020.02438',
    },
    {
      id: 'v2',
      modul: 'cozger-kurul',
      soru: 'ÇÖZGER Yönetmeliği Madde 15/1 uyarınca aşağıdaki özel gereksinim düzeylerinden hangisi ilgili mevzuatın uygulanmasında (ör. evde bakım yardımı değerlendirmesi) "ağır engellilik" kapsamında kabul edilir?',
      secenekler: [
        'Hafif düzeyde özel gereksinimi vardır (%40–49)',
        'Çok ileri düzeyde özel gereksinimi vardır (%70–79), BÖGV (%80–89) ve ÖKGV (%90–99)',
        'Orta düzeyde özel gereksinimi vardır (%50–59)',
        'İleri düzeyde özel gereksinimi vardır (%60–69)',
      ],
      dogru: 1,
      aciklama: 'ÇÖZGER Madde 15/1 açıkça son üç kademeyi ("Çok ileri düzeyde ÖGV", "Belirgin ÖGV [BÖGV]" ve "Özel koşul gereksinimi var [ÖKGV]") ağır engellilik karşılığı olarak tanımlar; ÖTV istisnası ise 18 yaş altında ÖKGV düzeyini gerektirir.',
      doi: '10.4274/tjcamh.galenos.2024.34966',
    },
    {
      id: 'v3',
      modul: 'cozger-kurul',
      soru: '11 yaşında öğrencinin WISC-IV toplam puanı 72 bulunmuş, ancak günlük öz bakım, sosyal iletişim ve yaşa uygun pratik yaşam becerilerinde belirgin işlevsellik kaybı olmadığı gözlenmiştir. Bilişsel Gelişim alanı değerlendirmesinde en doğru klinik ilke hangisidir?',
      secenekler: [
        'Yalnızca sayısal IQ kesme değerine bakılarak otomatik Orta ZY (İleri ÖGV) verilmesi',
        '6 yaş üstü çocuklarda uyum işlevselliğine hiç bakılmadan yalnızca Denver-II uygulanması',
        'DSM-5 ve ICF-CY ilkeleri doğrultusunda sayısal test puanının tek başına yeterli sayılmayıp kavramsal, sosyal ve pratik uyum işlevselliğiyle birlikte bütüncül değerlendirilmesi',
        'Rapor üzerine çocuğun sayısal yüzde engel oranının büyük puntolarla yazılması',
      ],
      dogru: 2,
      aciklama: 'Hem DSM-5 (Tassé ve ark. 2016) hem ÇÖZGER Madde 5 (ICF-CY) işlevselliği temel alır; ayrıca ÇÖZGER Madde 8/1-f gereğince rapor üzerinde sayısal engel yüzdesi yazılmaz.',
      doi: '10.1352/1934-9556-54.6.381',
    },
    {
      id: 'v4',
      modul: 'ram-bep-sinav',
      soru: 'Ağır psikiyatrik/tıbbi tablo nedeniyle örgün eğitime devam edemeyen 10. sınıf Anadolu Lisesi (genel ortaöğretim) öğrencisi için MEB Özel Eğitim Hizmetleri Yönetmeliği Madde 14 kapsamında Evde Eğitim Hizmeti planlanmaktadır. Gerekli sağlık kurulu rapor süresi ve haftalık asgari ders saati aşağıdakilerden hangisidir?',
      secenekler: [
        'Tek hekim raporuyla en az 4 hafta; haftada en az 6 ders saati',
        'Sağlık kurulu raporuyla en az 8 hafta; haftada en az 8 ders saati',
        'Aile beyanıyla süre sınırsız; haftada en az 10 ders saati',
        'Sağlık kurulu raporuyla en az 12 hafta örgün eğitimden yararlanamayacağının belgelendirilmesi; genel ortaöğretimde haftada en az 16 ders saati',
      ],
      dogru: 3,
      aciklama: 'MEB Özel Eğitim Hizmetleri Yönetmeliği Madde 14 uyarınca evde eğitim için en az 12 haftalık sağlık kurulu raporu gerekir; okul öncesi/ilkokul/ortaokul ve özel eğitim lisesinde en az 10, diğer ortaöğretim kurumlarında en az 16 ders saati planlanır (meslek lisesinde yalnızca 9. sınıf teorik dersleri).',
      doi: '10.1111/j.1365-2214.2011.01279.x',
    },
    {
      id: 'v5',
      modul: 'ram-bep-sinav',
      soru: '17 yaşında DEHB ve Özgül Öğrenme Güçlüğü tanılı 12. sınıf öğrencisi, YKS (ÖSYM) sınavında ek süre ve okuyucu/işaretleyici ya da ayrı salon tedbiri talep etmektedir. Aileye verilecek en doğru mevzuat yönlendirmesi hangisidir?',
      secenekler: [
        'ÖSYM başvuru takvimi içinde geçerli ÇÖZGER / Erişkin Engelli Sağlık Kurulu Raporu ve Engel Durumu Bilgi Formu ile resmî başvuru yapılması gerektiği; tek başına poliklinik reçetesinin veya öğretmen notunun YKS’de sınav tedbiri sağlamayacağı',
        'Sınav sabahı salon başkanına ilaç kutusunu göstermenin ek süre için yeterli olduğu',
        'Okuldaki ortaokul BEP belgesinin ÖSYM sistemine kendiliğinden sınav salonu tanımladığı',
        'DEHB ve ÖÖG tanılı adayların hiçbir koşulda merkezî sınav uyarlamasına başvuramayacağı',
      ],
      dogru: 0,
      aciklama: 'LGS tedbirleri okul BEP/RAM/e-Okul üzerinden yürürken, ÖSYM (YKS/EKPSS) sınav tedbirleri başvuru kılavuzu takviminde geçerli sağlık kurulu raporu (ÇÖZGER veya ESKR) ibrazını zorunlu kılar; bilimsel olarak da uyarlama yapı-dışı engeli kaldırmayı hedefler (Sireci ve ark. 2005; Lovett & Leja 2015).',
      doi: '10.1177/1087054713510560',
    },
    {
      id: 'v6',
      modul: 'ram-bep-sinav',
      soru: 'ÇÖZGER sağlık kurulu raporuna itiraz ile RAM eğitsel değerlendirme/yerleştirme kararına itiraz arasındaki usul farkı hangi seçenekte doğru eşleştirilmiştir?',
      secenekler: [
        'Her ikisine de 7 gün içinde doğrudan Sulh Hukuk Mahkemesinde itiraz edilir',
        'ÇÖZGER raporuna teslimden itibaren 30 takvim günü içinde İl Sağlık Müdürlüğüne (md. 12); RAM eğitsel kararına ise tebliğden itibaren 30 iş günü içinde İl/İlçe Özel Eğitim Hizmetleri Kuruluna (MEB md. 42) itiraz edilir',
        'ÇÖZGER raporuna RAM müdürlüğünde, RAM kararına ise hastane başhekimliğinde itiraz edilir',
        'Süreli ÇÖZGER raporlarına hiçbir biçimde itiraz hakkı bulunmaz',
      ],
      dogru: 1,
      aciklama: 'Tıbbi rapor (ÇÖZGER md. 12: 30 takvim günü, İl Sağlık Müdürlüğü → ikinci hastane → hakem hastane) ile eğitsel karar (MEB md. 42: 30 iş günü, İl/İlçe Özel Eğitim Hizmetleri Kurulu) farklı idari mercilere ve gün hesabına tabidir.',
      doi: '10.3109/13668250.2021.2011173',
    },
    {
      id: 'v7',
      modul: 'adli-crs',
      soru: 'Doğuştan ileri derecede işitme-konuşma engelli (sağır ve dilsiz) bir gencin işlediği iddia edilen fiil tarihinde tam yaşı 14 yıl 4 aydır. 5237 sayılı TCK md. 33 ve md. 31 uyarınca ceza sorumluluğu rejimi nasıldır?',
      secenekler: [
        '12 yaşını geçtiği için TCK md. 31/2 kapsamında algılama ve yönlendirme raporu düzenlenir',
        'TCK md. 31/3 kapsamında doğrudan indirimli ceza verilir',
        'TCK md. 33 sağır ve dilsizlerde yaş sınırlarını +3 yıl kaydırdığından 15 yaşını doldurmamış sayılır; TCK md. 31/1 hükümleri uygulanır, ceza sorumluluğu mutlak olarak yoktur (yalnızca çocuklara özgü güvenlik tedbiri uygulanabilir)',
        'Erişkin ceza mahkemesinde tam sorumlulukla yargılanır',
      ],
      dogru: 2,
      aciklama: '5237 sayılı TCK md. 33 uyarınca 12 yaş altındaki küçüklere ilişkin hükümler (md. 31/1) 15 yaşını doldurmamış sağır ve dilsizler hakkında; 12–15 yaş hükümleri (md. 31/2) 15–18 yaş sağır ve dilsizler hakkında; 15–18 yaş hükümleri (md. 31/3) ise 18–21 yaş sağır ve dilsizler hakkında uygulanır.',
      doi: '10.17986/blm.1635',
    },
    {
      id: 'v8',
      modul: 'adli-crs',
      soru: 'Yargıtay bozma kararlarını inceleyen Bertizlioğlu ve Çelik (2023; n=691 bozma kararı) araştırmasına göre suça sürüklenen çocuklarda (12–15 yaş, TCK md. 31/2) adli psikiyatrik raporların bozulmasına yol açan en kritik usul hatası hangisidir?',
      secenekler: [
        'Raporda çocuğun okuduğu sınıfın belirtilmesi',
        'Hekimin ÇKK md. 5 kapsamında danışmanlık veya sağlık tedbiri önermesi',
        'Raporda eski "farik ve mümeyyiz" terimi yerine TCK md. 31/2 lafzının kullanılması',
        'Sosyal İnceleme Raporu (SİR) ve dava dosyası incelenmeden veya geçmişteki başka bir suç için alınmış eski rapor kopyalanarak somut fiile özgülenmemiş genel kanaat bildirilmesi',
      ],
      dogru: 3,
      aciklama: '691 Yargıtay bozma kararında en sık bozma nedeni (%36,3) SİR/adli rapor eksikliği veya geçmiş başka suçlara ait raporların yeni suça genellenmesi; ikinci en sık neden (%29,5) somut fiilin hukuki anlam-sonuçlarını algılama VE davranışlarını yönlendirme yeteneğinin her iki bileşenini gerekçelendirmeyen yetersiz raporlardır.',
      doi: '10.17986/blm.1635',
    },
    {
      id: 'v9',
      modul: 'adli-crs',
      soru: 'Olay tarihinde 13 yaş 8 aylık olan (normal işitme-konuşmalı) ergenin adli psikiyatrik değerlendirmesinde; işlediği somut fiilin toplumsal/hukuki yanlışlığını bilişsel olarak algılayabildiği, ancak ağır nörogelişimsel dürtü kontrol bozukluğu ve eşlik eden klinik tablo nedeniyle o fiille ilgili davranışlarını yönlendirme yeteneğinin yeterince gelişmemiş olduğu saptanıyor. TCK md. 31/2 ve CMK md. 223/3-a uyarınca doğru hukuki-klinik sonuç nedir?',
      secenekler: [
        'TCK md. 31/2’de algılama VE davranışlarını yönlendirme yeteneğinin her ikisi birlikte arandığından, yönlendirme yeteneği yeterince gelişmemiş çocuğun o fiil açısından ceza sorumluluğu (kusur yeteneği) bulunmaz; çocuklara özgü güvenlik tedbirleri (5395 ÇKK md. 5) önerilir',
        'Algılama yeteneği gelişmiş olduğu için yönlendirme yeteneğine bakılmaksızın tam ceza verilir',
        'Yalnızca para cezası verilip tedbir uygulanmaz',
        'TCK md. 31/2 değerlendirmesi 18 yaşına kadar ertelenir',
      ],
      dogru: 0,
      aciklama: 'TCK md. 31/2 birinci cümlesine göre işlediği fiilin hukuki anlam ve sonuçlarını algılayamayan VEYA davranışlarını yönlendirme yeteneği yeterince gelişmemiş 12–15 yaş grubu çocuklara ceza verilmez (CMK md. 223/3-a); güvenlik tedbirlerine hükmolunur.',
      doi: '10.17986/blm.1798',
    },
    {
      id: 'v10',
      modul: 'gecis-18-yas',
      soru: 'Sürekli ibareli ÇÖZGER raporu bulunan 17 yaş 10 aylık (18 yaşını doldurmasına 2 ay kalmış) gencin ailesi hak ve bakım kesintisi yaşamamak için polikliniğe başvuruyor. ÇÖZGER Madde 11/6 uyarınca en doğru takvim bilgisi hangisidir?',
      secenekler: [
        'Sürekli ibareli ÇÖZGER 25 yaşına kadar geçerli olduğundan 18 yaşında yeni rapora gerek yoktur',
        'Tüm ÇÖZGER raporları ("sürekli" olsa dahi, terör/kaza/yaralanma istisnası hariç) 18 yaşın dolduğu gün geçersiz hale gelir; ancak 18 yaşın dolmasına 3 aydan kısa süre kaldığında Erişkin Yönetmeliğine göre başvuru yapılabilir ve düzenlenen rapor 18 yaş dolduğu tarihten itibaren geçerli sayılır',
        'Erişkin sağlık kuruluna başvurmak için 18 yaş dolduktan sonra en az 6 ay beklemek zorunludur',
        '18 yaş sonrasında da erişkin kurulda Balthazard yerine ÇÖZGER Ek-2 kılavuzu uygulanır',
      ],
      dogru: 1,
      aciklama: 'ÇÖZGER Madde 11/6, 18 yaş geçişinde hizmet boşluğunu önlemek amacıyla 18 yaşa 3 aydan az kala erişkin engelli sağlık kuruluna başvuru penceresi tanımıştır.',
      doi: '10.1542/peds.2018-2587',
    },
    {
      id: 'v11',
      modul: 'gecis-18-yas',
      soru: '18 yaşını dolduran bir gencin Erişkinler İçin Engellilik Değerlendirmesi sağlık kurulunda Psikiyatri alanından %50, Nöroloji alanından %40 engel oranı belirlenmiştir. Balthazard formülüne göre birleşik erişkin engel oranı kaçtır ve Evde Bakım Yardımı için hangi ek rapor koşulu aranır?',
      secenekler: [
        'Birleşik oran %90’dır; bağımlılık düzeyi fark etmeksizin evde bakım bağlanır',
        'Birleşik oran en yüksek oran olan %50’de kalır; ek koşul aranmaz',
        'Balthazard formülüyle 50 + (100 − 50) × 0,40 = %70 birleşik oran hesaplanır; evde bakım yardımı için ayrıca raporda "Tam Bağımlı Birey" ibaresi (ve hane gelir/bakım heyeti koşulu) aranır',
        'İki oran ortalaması alınarak %45 yazılır',
      ],
      dogru: 2,
      aciklama: 'Erişkin engelli raporunda oranlar büyükten küçüğe sıralanıp Balthazard formülüyle birleştirilir: 50 + (50 × 0,40) = %70. Evde bakım yardımı için erişkin raporunda en az %50 engel oranı yanında "Tam Bağımlı" değerlendirmesi zorunludur.',
      doi: '10.1097/yco.0b013e32832c9221',
    },
    {
      id: 'v12',
      modul: 'gecis-18-yas',
      soru: 'Ağır düzeyde zihinsel yetersizlik ve otizm nedeniyle kendi işlerini göremeyen ve sürekli bakıma muhtaç genç 18 yaşına girdiğinde Sulh Hukuk Mahkemesince kısıtlanacaktır (4721 sayılı TMK md. 405). Anne ve babası sağ ve birlikte bakım veren aileye TMK md. 419/3 kapsamında verilecek doğru hukuki bilgi hangisidir?',
      secenekler: [
        '18 yaş üstü kısıtlılarda anne-baba kesinlikle temsilci olamaz, zorunlu olarak yabancı kayyım atanır',
        'Kısıtlama kararı için mahkemeye başvurmadan noter vekâletnamesi almak yeterlidir',
        'Hafif DEHB veya disleksisi olan tüm gençlerin de 18 yaşında otomatik kısıtlanması zorunludur',
        'TMK md. 419/3 uyarınca kısıtlanan ergin çocuklar kural olarak vesayet altına alınmayıp anne ve babanın velayeti altında bırakılır; buna karşılık kendi işlerini destekle yürütebilen hafif tablolu gençlerde kısıtlama yerine özerklik ve destekli karar verme korunur',
      ],
      dogru: 3,
      aciklama: 'TMK md. 419/3 gereğince kısıtlanan ergin çocuklar kural olarak vasi atanmak yerine velayet altında bırakılır; uluslararası çağdaş yaklaşımda ise gereksiz tam kısıtlama yerine kapasiteye uygun destekli karar verme esastır (Shogren ve ark. 2017).',
      doi: '10.1352/1934-9556-55.6.432',
    },
  ];

  function parseKlinikSayi(raw) {
    if (raw === null || raw === undefined) return null;
    const temiz = String(raw).trim();
    if (!temiz) return null;
    const norm = temiz.replace(',', '.');
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(norm)) return null;
    const n = Number(norm);
    return Number.isFinite(n) ? n : null;
  }

  function parseTakvimTarihi(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim();
    if (!s) return null;
    let y;
    let m;
    let d;
    const trMatch = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
    const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (trMatch) {
      d = Number(trMatch[1]);
      m = Number(trMatch[2]);
      y = Number(trMatch[3]);
    } else if (isoMatch) {
      y = Number(isoMatch[1]);
      m = Number(isoMatch[2]);
      d = Number(isoMatch[3]);
    } else {
      return null;
    }
    if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const utc = new Date(Date.UTC(y, m - 1, d));
    if (
      utc.getUTCFullYear() !== y ||
      utc.getUTCMonth() !== m - 1 ||
      utc.getUTCDate() !== d
    ) {
      return null;
    }
    return { y, m, d, ms: utc.getTime() };
  }

  function ayGunSayisi(yil, ay1Tabanli) {
    return new Date(Date.UTC(yil, ay1Tabanli, 0)).getUTCDate();
  }

  function hesaplaOlayYasi(girdi) {
    const g = girdi || {};
    const dtStr = g.dogumTarihi !== undefined && g.dogumTarihi !== null ? String(g.dogumTarihi).trim() : '';
    const otStr = g.olayTarihi !== undefined && g.olayTarihi !== null ? String(g.olayTarihi).trim() : '';
    const yasStr = g.yasMetin !== undefined && g.yasMetin !== null ? String(g.yasMetin).trim() : '';
    const ayStr = g.ayMetin !== undefined && g.ayMetin !== null ? String(g.ayMetin).trim() : '';

    if ((dtStr || otStr) && (yasStr || ayStr)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        tamYil: null,
        tamAy: null,
        tamGun: null,
        ondalikYas: null,
        hata: 'Doğrudan olay yaşı (yıl/ay) ile takvim farkı (GG.AA.YYYY) aynı anda girilemez; lütfen yalnızca bir yöntemi kullanınız.',
      };
    }

    if (dtStr || otStr) {
      if (!dtStr || !otStr) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Takvim farkı için hem doğum tarihi hem olay tarihi geçerli biçimde (GG.AA.YYYY) girilmelidir.',
        };
      }
      const d = parseTakvimTarihi(dtStr);
      const o = parseTakvimTarihi(otStr);
      if (!d || !o) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Geçersiz takvim tarihi saptandı. Lütfen GG.AA.YYYY biçiminde gerçek bir tarih giriniz.',
        };
      }
      if (o.ms < d.ms) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Olay tarihi doğum tarihinden önce olamaz.',
        };
      }
      let yil = o.y - d.y;
      let ay = o.m - d.m;
      let gun = o.d - d.d;
      if (gun < 0) {
        const oncekiAy = o.m === 1 ? 12 : o.m - 1;
        const oncekiYil = o.m === 1 ? o.y - 1 : o.y;
        gun += ayGunSayisi(oncekiYil, oncekiAy);
        ay -= 1;
      }
      if (ay < 0) {
        yil -= 1;
        ay += 12;
      }
      if (yil > 25) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Bu modül çocuk ve genç (0–25 yaş; TCK 33 dahil) değerlendirmesi içindir.',
        };
      }
      const hamOndalik = yil + ay / 12 + gun / 365.25;
      const ondalikYas = Number(Math.min(yil + 0.999, hamOndalik).toFixed(3));
      return {
        gecerli: true,
        durum: 'hesaplandi',
        tamYil: yil,
        tamAy: ay,
        tamGun: gun,
        ondalikYas,
      };
    }

    if (!yasStr && !ayStr) {
      return {
        gecerli: true,
        durum: 'veri-bekleniyor',
        tamYil: null,
        tamAy: null,
        tamGun: null,
        ondalikYas: null,
      };
    }

    if (!yasStr && ayStr) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        tamYil: null,
        tamAy: null,
        tamGun: null,
        ondalikYas: null,
        hata: 'Ay bilgisiyle birlikte yıl alanı da doldurulmalıdır (ör. 0 yıl 8 ay).',
      };
    }

    const y = parseKlinikSayi(yasStr);
    if (y === null || y < 0 || y > 25) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        tamYil: null,
        tamAy: null,
        tamGun: null,
        ondalikYas: null,
        hata: 'Olay tarihindeki yaş 0–25 yıl aralığında sayısal değer olmalıdır (ör. 13,5).',
      };
    }

    if (ayStr) {
      const a = parseKlinikSayi(ayStr);
      if (a === null || a < 0 || a >= 12 || !Number.isInteger(y)) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Ay alanı 0–11 aralığında olmalı ve yıl alanı tam sayı girilmelidir.',
        };
      }
      const ondalik = Number(Math.min(y + 0.999, y + a / 12).toFixed(3));
      if (ondalik > 25) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          tamYil: null,
          tamAy: null,
          tamGun: null,
          ondalikYas: null,
          hata: 'Yaş üst sınırı 25 yıldır.',
        };
      }
      return {
        gecerli: true,
        durum: 'hesaplandi',
        tamYil: y,
        tamAy: Math.floor(a),
        tamGun: 0,
        ondalikYas: ondalik,
      };
    }

    const tamYil = Math.floor(y);
    const tamAy = Math.min(11, Math.round((y - tamYil) * 12));
    return {
      gecerli: true,
      durum: 'hesaplandi',
      tamYil,
      tamAy,
      tamGun: 0,
      ondalikYas: Number(y.toFixed(3)),
    };
  }

  function degerlendirCozgerKurul(girdi) {
    const g = girdi || {};
    const alanGirdi = g.alanlar || {};
    const alanEtiket = {
      bilissel: 'Bilişsel Gelişim Alanı',
      crs: 'Çocuk ve Genç Psikiyatrisi Alanı',
      dil: 'Dil-Konuşma-İletişim Gelişimi Alanı',
      diger: 'Eşlik Eden Diğer Tıbbi Alan (Nöroloji/KBB/Göz/FTR/Genetik)',
    };

    const kodlar = {};
    for (const k of ['bilissel', 'crs', 'dil', 'diger']) {
      const ham = alanGirdi[k] === undefined ? 0 : alanGirdi[k];
      const n = typeof ham === 'number' ? ham : parseKlinikSayi(ham);
      if (n === null || !Number.isInteger(n) || n < 0 || n > 7) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: `${alanEtiket[k]} için geçersiz ÇÖZGER düzeyi (0–7 bekleniyor).`,
          enUstKod: null,
          duzeyBilgisi: null,
          cokluAlan: false,
          aktifAlanlar: [],
          agirEngelli: false,
          fotografZorunlu: false,
          eriskinGecisPenceresi: false,
          ek1Metinleri: [],
          uyarilar: [],
          kurulNotu: '',
        };
      }
      kodlar[k] = n;
    }

    const sureTipi = g.sureTipi || 'sureli';
    if (!['sureli', 'surekli'].includes(sureTipi)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: 'Geçersiz rapor süre tipi.',
        enUstKod: null,
        duzeyBilgisi: null,
        cokluAlan: false,
        aktifAlanlar: [],
        agirEngelli: false,
        fotografZorunlu: false,
        eriskinGecisPenceresi: false,
        ek1Metinleri: [],
        uyarilar: [],
        kurulNotu: '',
      };
    }

    const yasStr = g.yasMetin !== undefined && g.yasMetin !== null ? String(g.yasMetin).trim() : '';
    let yas = null;
    if (yasStr) {
      yas = parseKlinikSayi(yasStr);
      if (yas === null || yas < 0) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: 'Çocuk yaşı 0–17,99 yıl aralığında sayısal değer olmalıdır (ör. 8,5).',
          enUstKod: null,
          duzeyBilgisi: null,
          cokluAlan: false,
          aktifAlanlar: [],
          agirEngelli: false,
          fotografZorunlu: false,
          eriskinGecisPenceresi: false,
          ek1Metinleri: [],
          uyarilar: [],
          kurulNotu: '',
        };
      }
      if (yas >= 18) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: '18 yaşını doldurmuş bireylerde ÇÖZGER düzenlenemez (Madde 4/1-ç ve 11/6). Lütfen 18 Yaş Erişkin Geçiş & Balthazard modülüne geçiniz.',
          enUstKod: null,
          duzeyBilgisi: null,
          cokluAlan: false,
          aktifAlanlar: [],
          agirEngelli: false,
          fotografZorunlu: false,
          eriskinGecisPenceresi: false,
          ek1Metinleri: [],
          uyarilar: [],
          kurulNotu: '',
        };
      }
    }

    let sureYil = null;
    const sureYilStr = g.sureYil !== undefined && g.sureYil !== null ? String(g.sureYil).trim() : '';
    if (sureTipi === 'sureli' && sureYilStr) {
      sureYil = parseKlinikSayi(sureYilStr);
      if (sureYil === null || sureYil <= 0 || sureYil > 18) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: 'Süreli rapor yılı 1–18 yıl aralığında olmalıdır.',
          enUstKod: null,
          duzeyBilgisi: null,
          cokluAlan: false,
          aktifAlanlar: [],
          agirEngelli: false,
          fotografZorunlu: false,
          eriskinGecisPenceresi: false,
          ek1Metinleri: [],
          uyarilar: [],
          kurulNotu: '',
        };
      }
    }

    const ek1Harita = new Map(EK1_ONERILER_10.map((x) => [x.id, x.ad]));
    const ek1Secili = Array.isArray(g.ek1Secili) ? g.ek1Secili : [];
    const ek1Metinleri = [];
    for (const id of ek1Secili) {
      if (!ek1Harita.has(id)) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: `Bilinmeyen Ek-1 özel gereksinim kodu: ${id}`,
          enUstKod: null,
          duzeyBilgisi: null,
          cokluAlan: false,
          aktifAlanlar: [],
          agirEngelli: false,
          fotografZorunlu: false,
          eriskinGecisPenceresi: false,
          ek1Metinleri: [],
          uyarilar: [],
          kurulNotu: '',
        };
      }
      ek1Metinleri.push(ek1Harita.get(id));
    }

    const enUstKod = Math.max(kodlar.bilissel, kodlar.crs, kodlar.dil, kodlar.diger);
    if (yas === null && enUstKod === 0 && ek1Metinleri.length === 0) {
      return {
        gecerli: true,
        durum: 'veri-bekleniyor',
        enUstKod: null,
        duzeyBilgisi: null,
        cokluAlan: false,
        aktifAlanlar: [],
        agirEngelli: false,
        fotografZorunlu: false,
        eriskinGecisPenceresi: false,
        ek1Metinleri: [],
        uyarilar: [],
        kurulNotu:
          '[ÇÖZGER KURUL ÖN HAZIRLIK TASLAĞI — VERİ BEKLENİYOR]\nHenüz klinik şablon veya özel gereksinim alanı düzeyi seçilmedi. Yukarıdan klinik şablon seçiniz veya alan düzeylerini işaretleyiniz.',
      };
    }

    const duzeyBilgisi = COZGER_DUZEYLERI_8[enUstKod];
    const aktifAlanlar = ['bilissel', 'crs', 'dil', 'diger']
      .filter((k) => kodlar[k] > 0)
      .map((k) => ({ alan: alanEtiket[k], kod: kodlar[k], ad: COZGER_DUZEYLERI_8[kodlar[k]].ad }));
    const cokluAlan = aktifAlanlar.length >= 2;
    const agirEngelli = duzeyBilgisi.agirEngelli;
    const fotografZorunlu = yas !== null && yas >= 15;
    const eriskinGecisPenceresi = yas !== null && yas >= 17.75;

    const uyarilar = [];
    if (cokluAlan) {
      uyarilar.push(
        'ÇÖZGER Madde 8/1-g: Birden fazla özel gereksinim alanı işaretlendiğinde alanlar arasında toplama veya Balthazard formülü uygulanmaz; en üst düzey nihai özel gereksinim düzeyi olarak kabul edilir ve tüm alanların nitelik/niceliği raporda ayrı ayrı belirtilir.'
      );
    }
    if (agirEngelli) {
      uyarilar.push(
        'ÇÖZGER Madde 15/1: "Çok ileri düzeyde ÖGV", "Belirgin ÖGV (BÖGV)" ve "Özel koşul gereksinimi var (ÖKGV)" ilgili mevzuat uygulamasında ağır engellilik durumunu ifade eder (rapor üzerine ayrıca "ağır engelli" veya yüzde oranı yazılmaz).'
      );
    }
    if (fotografZorunlu) {
      uyarilar.push('ÇÖZGER Madde 8/1-j: 15 yaşını doldurmuş çocuklar için düzenlenecek ÇÖZGER raporunda fotoğraf bulunması zorunludur.');
    }
    if (eriskinGecisPenceresi) {
      uyarilar.push(
        'ÇÖZGER Madde 11/6: 18 yaşın dolmasına 3 aydan kısa süre kalmıştır (≥17 yaş 9 ay). Tüm ÇÖZGER raporları 18 yaş dolduğunda geçersiz olacağından, kesinti yaşanmaması için Erişkinler İçin Engellilik Değerlendirmesi kapsamında şimdiden başvuru yapılabilir.'
      );
    }
    if (yas !== null && yas < 6 && kodlar.bilissel > 0) {
      uyarilar.push(
        '6 yaş altı erken çocuklukta standart zekâ testi yerine gelişimsel değerlendirme araçları (AGTE, Denver-II, Bayley) ve klinik uyum gözlemiyle "Bilişsel Gelişim Gecikmesi" çerçevesinde süreli izlem önerilir.'
      );
    }

    const sureSayi = sureYil ? parseKlinikSayi(sureYil) : null;
    const sureOnSekizAsiyor = sureTipi === 'sureli' && yas !== null && sureSayi !== null && yas + sureSayi > 18;
    if (sureOnSekizAsiyor && !eriskinGecisPenceresi) {
      uyarilar.push(
        'ÇÖZGER Madde 11/6 (18 Yaş Tavanı): Önerilen süreli rapor süresi 18 yaş sınırını aşmaktadır; ÇÖZGER raporu süreli düzenlense dahi 18 yaş dolduğunda kendiliğinden geçersiz olur (18 yaşa <3 ay kala erişkin engelli sağlık kuruluna başvurulmalıdır).'
      );
    }

    const sureMetni =
      sureTipi === 'surekli'
        ? 'Sürekli (ancak ÇÖZGER Madde 11/6 uyarınca 18 yaş dolduğunda sona erer)'
        : `Süreli (${sureYil ? `${sureYil} yıl` : 'kurulca belirlenecek süre'}; bitime <6 ay kala yenileme başvurusu yapılabilir — Madde 11/7${sureOnSekizAsiyor ? '; ancak 18 yaş sınırını aştığından ÇÖZGER Madde 11/6 uyarınca 18 yaş dolduğunda sona erer' : ''})`;

    const satirlar = [
      '[ÇÖZGER SAĞLIK KURULU ÖN HAZIRLIK NOTU — KİMLİKSİZ TASLAK]',
      'Dayanak: Çocuklar İçin Özel Gereksinim Değerlendirmesi Hakkında Yönetmelik (RG: 20.02.2019 / 30692; ICF-CY Madde 5).',
      yas !== null ? `Değerlendirme Yaşı (yaklaşık): ${yas} yıl${fotografZorunlu ? ' (≥15 yaş fotoğraf zorunlu — md. 8/1-j)' : ''}` : 'Değerlendirme Yaşı: Belirtilmedi (<18 yaş ÇÖZGER kapsamı)',
      aktifAlanlar.length
        ? 'Değerlendirilen Alanlar:\n' + aktifAlanlar.map((a) => `  - ${a.alan}: ${a.ad} (Ek-3: ${COZGER_DUZEYLERI_8[a.kod].ek3Oran})`).join('\n')
        : 'Değerlendirilen Alanlar: Tüm alanlar eşik altı / ÖGY',
      `Nihai ÇÖZGER Özel Gereksinim Düzeyi: ${duzeyBilgisi.ad}`,
      `Ek-3 Mevzuat Uyum Oranı (rapora yüzde yazılmaz — md. 8/1-f): ${duzeyBilgisi.ek3Oran} | Madde 15/1 Ağır Engellilik: ${agirEngelli ? 'EVET' : 'Hayır'}`,
      cokluAlan
        ? 'Çoklu Alan Kuralı (Madde 8/1-g): Alanlar arasında matematiksel işlem / Balthazard toplaması yapılmaz; en üst düzey esas alınır.'
        : 'Alan Kuralı: Tek alan veya eşik altı değerlendirme.',
      `Önerilen Rapor Geçerlilik Süresi: ${sureMetni}`,
      ek1Metinleri.length
        ? 'Ek-1 Önerilen Özel Gereksinimler:\n' + ek1Metinleri.map((m) => `  - ${m}`).join('\n')
        : 'Ek-1 Önerilen Özel Gereksinimler: İşaretlenmedi',
      `Hak ve Kurum Sınırı (Madde 10/1): ${duzeyBilgisi.hakOzeti} Özel eğitim destek modülü ve okul yerleştirmesi RAM tarafından ayrıca belirlenir.`,
      'Usul Hatırlatması: Başvurudan itibaren en geç 30 günde tamamlanır (md. 8/1-k); tebliğden itibaren 30 takvim günü içinde İl Sağlık Müdürlüğüne itiraz edilebilir (md. 12).',
      'Uyarı: Bu çıktı klinik karar destek ve eğitim amaçlı ön hazırlık taslağıdır; bağlayıcı resmî sağlık kurulu raporu yerine geçmez.',
    ];

    return {
      gecerli: true,
      durum: 'hesaplandi',
      enUstKod,
      duzeyBilgisi,
      cokluAlan,
      aktifAlanlar,
      agirEngelli,
      fotografZorunlu,
      eriskinGecisPenceresi,
      ek1Metinleri,
      uyarilar,
      kurulNotu: satirlar.join('\n'),
    };
  }

  function degerlendirRamBepSinav(girdi) {
    const g = girdi || {};
    const kademeEtiket = {
      'okul-oncesi': 'Okul Öncesi (36–72 ay erken çocukluk / anaokulu)',
      ilkokul: 'İlkokul (1–4. sınıf)',
      ortaokul: 'Ortaokul (5–8. sınıf)',
      'lise-genel': 'Genel Ortaöğretim (Anadolu / Fen / Sosyal Bilimler Lisesi)',
      'lise-meslek-9': 'Mesleki ve Teknik Ortaöğretim — 9. Sınıf (teorik dersler)',
      'lise-meslek-10-12': 'Mesleki ve Teknik Ortaöğretim — 10–12. Sınıf (atölye/uygulama ağırlıklı)',
      'ozel-egitim-lise': 'Özel Eğitim Lisesi / Özel Eğitim Uygulama Okulu (III. Kademe)',
    };
    const gereksinimEtiket = {
      'dikkat-yurutucu': 'Dikkat, dürtü kontrolü ve yürütücü işlev desteği (DEHB vb.)',
      'oog-okuma-yazma-mat': 'Okuma, yazma ve matematiksel işlem uyarlaması (ÖÖG)',
      'osb-iletisim-duyusal': 'Sosyal iletişim, geçiş yapılandırması ve duyusal düzenleme (OSB)',
      'bilissel-uyarlama': 'Sadeleştirilmiş müfredat ve somutlaştırılmış öğretim (Bilişsel destek)',
      'tik-kaygi-duygudurum': 'Sınav/performans kaygısı, tik veya duygudurum dalgalanması desteği',
      'kronik-tibbi-evde': 'Süreğen tıbbi/psikiyatrik tedavi nedeniyle evde veya hastanede eğitim değerlendirmesi',
    };

    const kademe = g.kademe === undefined || g.kademe === null ? '' : String(g.kademe).trim();
    if (kademe && !Object.prototype.hasOwnProperty.call(kademeEtiket, kademe)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: `Bilinmeyen eğitim kademesi: ${kademe}`,
        evdeEgitimDurumu: 'istek-yok',
        asgariDersSaati: null,
        yerlestirmeOnerisi: '',
        sinavTedbirleri: [],
        itirazBilgisi: '',
        uyarilar: [],
        poliklinikEgitimNotu: '',
      };
    }

    const cozgerDurumu = g.cozgerDurumu || 'var';
    if (!['var', 'yok-basvuruda', 'gerekmiyor-sinif-ici'].includes(cozgerDurumu)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: 'Geçersiz ÇÖZGER durumu seçimi.',
        evdeEgitimDurumu: 'istek-yok',
        asgariDersSaati: null,
        yerlestirmeOnerisi: '',
        sinavTedbirleri: [],
        itirazBilgisi: '',
        uyarilar: [],
        poliklinikEgitimNotu: '',
      };
    }

    const hedefSinav = g.hedefSinav || 'yok';
    if (!['yok', 'lgs', 'yks-ekpss'].includes(hedefSinav)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: 'Geçersiz merkezî sınav seçimi.',
        evdeEgitimDurumu: 'istek-yok',
        asgariDersSaati: null,
        yerlestirmeOnerisi: '',
        sinavTedbirleri: [],
        itirazBilgisi: '',
        uyarilar: [],
        poliklinikEgitimNotu: '',
      };
    }

    const gereksinimler = Array.isArray(g.gereksinimler) ? g.gereksinimler : [];
    for (const r of gereksinimler) {
      if (!Object.prototype.hasOwnProperty.call(gereksinimEtiket, r)) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: `Bilinmeyen eğitsel gereksinim alanı: ${r}`,
          evdeEgitimDurumu: 'istek-yok',
          asgariDersSaati: null,
          yerlestirmeOnerisi: '',
          sinavTedbirleri: [],
          itirazBilgisi: '',
          uyarilar: [],
          poliklinikEgitimNotu: '',
        };
      }
    }

    const uyarlamaHarita = new Map(BEP_UYARLAMALARI_10.map((u) => [u.id, u.ad]));
    const seciliUyarlamalar = Array.isArray(g.seciliUyarlamalar) ? g.seciliUyarlamalar : [];
    for (const u of seciliUyarlamalar) {
      if (!uyarlamaHarita.has(u)) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: `Bilinmeyen sınıf içi uyarlama kodu: ${u}`,
          evdeEgitimDurumu: 'istek-yok',
          asgariDersSaati: null,
          yerlestirmeOnerisi: '',
          sinavTedbirleri: [],
          itirazBilgisi: '',
          uyarilar: [],
          poliklinikEgitimNotu: '',
        };
      }
    }

    const haftaStr = g.raporHaftaMetin !== undefined && g.raporHaftaMetin !== null ? String(g.raporHaftaMetin).trim() : '';
    let hafta = null;
    if (haftaStr) {
      hafta = parseKlinikSayi(haftaStr);
      if (hafta === null || hafta < 0 || hafta > 104) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: 'Evde eğitim rapor süresi 0–104 hafta aralığında sayısal değer olmalıdır.',
          evdeEgitimDurumu: 'istek-yok',
          asgariDersSaati: null,
          yerlestirmeOnerisi: '',
          sinavTedbirleri: [],
          itirazBilgisi: '',
          uyarilar: [],
          poliklinikEgitimNotu: '',
        };
      }
    }

    const itirazBilgisi =
      'ÇÖZGER sağlık kurulu raporuna itiraz teslimden itibaren 30 takvim günü içinde İl Sağlık Müdürlüğüne (ÇÖZGER md. 12); RAM eğitsel değerlendirme ve yerleştirme kararına itiraz ise tebliğden itibaren 30 iş günü içinde İl/İlçe Özel Eğitim Hizmetleri Kuruluna (MEB Özel Eğitim Hizmetleri Yönetmeliği md. 42) yapılır.';

    if (!kademe && gereksinimler.length === 0 && seciliUyarlamalar.length === 0 && hafta === null && hedefSinav === 'yok') {
      return {
        gecerli: true,
        durum: 'veri-bekleniyor',
        evdeEgitimDurumu: 'istek-yok',
        asgariDersSaati: null,
        yerlestirmeOnerisi: 'Eğitim kademesi ve gereksinim profili seçildiğinde RAM/BEP ve sınav yol haritası oluşturulacaktır.',
        sinavTedbirleri: [],
        itirazBilgisi,
        uyarilar: [],
        poliklinikEgitimNotu:
          '[RAM / BEP & OKUL REHBERLİK YÖNLENDİRME TASLAĞI — VERİ BEKLENİYOR]\nHenüz eğitim kademesi veya sınıf içi uyarlama seçilmedi.',
      };
    }

    const uyarilar = [];
    let evdeEgitimDurumu = 'istek-yok';
    let asgariDersSaati = null;

    if (hafta !== null) {
      if (hafta < 12) {
        evdeEgitimDurumu = 'sure-yetersiz';
        uyarilar.push(
          `MEB Özel Eğitim Hizmetleri Yönetmeliği Madde 14: Evde eğitim hizmeti için en az 12 hafta süreyle örgün eğitim kurumundan doğrudan yararlanamayacağını belirten sağlık kurulu raporu gerekir (girilen: ${hafta} hafta — yasal eşiğin altında; geçici devamsızlık/telafi ve okul BEP desteği planlanmalıdır).`
        );
      } else if (!kademe) {
        evdeEgitimDurumu = 'kademe-bekleniyor';
        uyarilar.push(
          'MEB Madde 14 Evde Eğitim Hesabı İçin Öğretim Kademesi Seçiniz: Haftalık asgari ders saati (okul öncesi/ilkokul/ortaokul ≥10 saat; genel lise ve mesleki lise 9. sınıf ≥16 saat) ile mesleki lise 10–12. sınıf atölye kısıtı öğretim kademesine göre belirlenir.'
        );
      } else if (kademe === 'lise-meslek-10-12') {
        evdeEgitimDurumu = 'meslek-ust-sinif-kisiti';
        uyarilar.push(
          'MEB Madde 14 Mesleki Lise Kısıtı: Mesleki ve teknik ortaöğretim kurumlarında atölye ve laboratuvar uygulama dersleri nedeniyle evde eğitim yalnızca 9. sınıfta verilebilir; 10–12. sınıflarda RAM ve okul idaresiyle program/okul türü geçişi değerlendirilmelidir.'
        );
      } else if (['lise-genel', 'lise-meslek-9'].includes(kademe)) {
        evdeEgitimDurumu = 'uygun';
        asgariDersSaati = 16;
      } else {
        evdeEgitimDurumu = 'uygun';
        asgariDersSaati = 10;
      }
    } else if (gereksinimler.includes('kronik-tibbi-evde')) {
      uyarilar.push(
        'Evde eğitim değerlendirmesi işaretlendi: MEB Madde 14 uygunluk hesabı için sağlık kurulu raporundaki tahmini süreyi (hafta; en az 12 hafta eşiği) giriniz; yatarak tedavide ise Hastane Sınıfı (Hastanede Eğitim) devreye girer.'
      );
    }

    if (cozgerDurumu === 'yok-basvuruda') {
      uyarilar.push(
        'Özel eğitim ve rehabilitasyon merkezinde Bakanlık destekli bireysel/grup destek eğitimi için ÇÖZGER raporuyla RAM başvurusu gereklidir; ancak okul içi PDR rehberlik ve sınıf içi pedagojik kolaylaştırmalar rapor tamamlanana dek geciktirilmemelidir.'
      );
    }

    let yerlestirmeOnerisi =
      'En az kısıtlayıcı eğitim ortamı ilkesi doğrultusunda Tam Zamanlı Kaynaştırma/Bütünleştirme yoluyla eğitim, okul BEP Geliştirme Birimi toplantısı ve gereğinde Destek Eğitim Odası.';
    if (evdeEgitimDurumu === 'uygun') {
      yerlestirmeOnerisi = `MEB Madde 14 Evde Eğitim Hizmeti uygunluk çerçevesi (≥12 hafta sağlık kurulu raporu + RAM/İl-İlçe Özel Eğitim Hizmetleri Kurulu kararı; haftada en az ${asgariDersSaati} ders saati ve tedavi bitiminde kademeli okula dönüş planı).`;
    } else if (evdeEgitimDurumu === 'kademe-bekleniyor') {
      yerlestirmeOnerisi =
        'MEB Madde 14 evde eğitim asgari ders saati (≥10 veya ≥16 saat) ve mesleki lise kademe uygunluğunun belirlenmesi için lütfen öğretim kademesini seçiniz.';
    } else if (gereksinimler.includes('bilissel-uyarlama') && cozgerDurumu === 'var') {
      yerlestirmeOnerisi =
        'RAM Özel Eğitim Değerlendirme Kurulunca uyum işlevselliğine göre Tam Zamanlı Kaynaştırma + BEP + Destek Eğitim Odası veya Özel Eğitim Sınıfı / Uygulama Okulu kademesi değerlendirmesi.';
    }

    const sinavTedbirleri = [];
    if (hedefSinav === 'lgs') {
      sinavTedbirleri.push(
        'MEB LGS Merkezî Sınav Tedbiri: Okul BEP kararı + RAM eğitsel değerlendirme/e-Okul modülü üzerinden sınav takvimi içinde ek süre, tek kişilik salon, okuyucu/kodlayıcı veya büyük punto tedbiri tanımlanmalıdır.'
      );
    } else if (hedefSinav === 'yks-ekpss') {
      sinavTedbirleri.push(
        'ÖSYM (YKS / EKPSS) Sınav Tedbiri: ÖSYM başvuru kılavuzu takviminde geçerli ÇÖZGER (18 yaş altı) veya Erişkin Engelli Sağlık Kurulu Raporu + Engel Durumu Bilgi Formu zorunludur; tek başına poliklinik ilaç raporu/reçetesi ÖSYM sınavlarında salon veya ek süre sağlamaz.'
      );
    }
    if (gereksinimler.includes('dikkat-yurutucu') || gereksinimler.includes('oog-okuma-yazma-mat')) {
      sinavTedbirleri.push(
        'Kanıta Dayalı Ölçme İlkesi (Sireci ve ark. 2005; Lovett & Leja 2015): Ek süre ve okuma/kodlama desteği, ölçülen akademik yapıyı değiştirmeden okuma hızı ve dikkat sürdürme kaynaklı yapı-dışı engeli kaldırmak için planlanır.'
      );
    }

    const seciliMetinler = seciliUyarlamalar.map((id) => uyarlamaHarita.get(id));
    const satirlar = [
      '[RAM / BEP, EVDE EĞİTİM & SINAV TEDBİRİ POLİKLİNİK YÖNLENDİRME NOTU — KİMLİKSİZ]',
      `Eğitim Kademesi: ${kademe ? kademeEtiket[kademe] : 'Belirtilmedi'}`,
      `ÇÖZGER Durumu: ${cozgerDurumu === 'var' ? 'Mevcut' : cozgerDurumu === 'yok-basvuruda' ? 'Başvuru/değerlendirme sürecinde' : 'Yalnızca sınıf içi PDR/rehberlik uyarlaması'}`,
      gereksinimler.length
        ? 'Klinik-Eğitsel Destek Alanları:\n' + gereksinimler.map((r) => `  - ${gereksinimEtiket[r]}`).join('\n')
        : 'Klinik-Eğitsel Destek Alanları: Seçilmedi',
      `Önerilen Eğitsel Yerleştirme / Hizmet Çerçevesi: ${yerlestirmeOnerisi}`,
      seciliMetinler.length
        ? 'Önerilen Sınıf İçi BEP ve Ölçme-Değerlendirme Uyarlamaları:\n' + seciliMetinler.map((m) => `  - ${m}`).join('\n')
        : 'Önerilen Sınıf İçi Uyarlamalar: Henüz kutu işaretlenmedi',
      sinavTedbirleri.length ? 'Merkezî Sınav Tedbir Notu:\n' + sinavTedbirleri.map((s) => `  - ${s}`).join('\n') : 'Merkezî Sınav Tedbir Notu: Seçilmedi',
      `İtiraz Usulü Hatırlatması: ${itirazBilgisi}`,
      'Uyarı: Eğitsel tanılama, yerleştirme ve BEP kararları MEB Özel Eğitim Hizmetleri Yönetmeliği uyarınca RAM ve okul BEP Geliştirme Birimince verilir.',
    ];

    return {
      gecerli: true,
      durum: 'hesaplandi',
      evdeEgitimDurumu,
      asgariDersSaati,
      yerlestirmeOnerisi,
      sinavTedbirleri,
      itirazBilgisi,
      uyarilar,
      poliklinikEgitimNotu: satirlar.join('\n'),
    };
  }

  function degerlendirAdliCrs(girdi) {
    const g = girdi || {};
    const yasSonucu = hesaplaOlayYasi(g.yasGirdi || {});
    if (!yasSonucu.gecerli) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: yasSonucu.hata,
        yasSonucu,
        rejimKodu: null,
        tckMaddesi: '',
        raporSorusuGerekli: false,
        kusurYetenegi: '',
        yargitayUyarilari: [],
        istismarYonlendirmeUrl: null,
        adliKanaatTaslagi: '',
      };
    }

    const algilama = g.algilamaGelismis || 'belirsiz';
    const yonlendirme = g.yonlendirmeGelismis || 'belirsiz';
    if (!['belirsiz', 'evet', 'hayir'].includes(algilama) || !['belirsiz', 'evet', 'hayir'].includes(yonlendirme)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: 'Algılama veya yönlendirme seçeneği geçersiz.',
        yasSonucu,
        rejimKodu: null,
        tckMaddesi: '',
        raporSorusuGerekli: false,
        kusurYetenegi: '',
        yargitayUyarilari: [],
        istismarYonlendirmeUrl: null,
        adliKanaatTaslagi: '',
      };
    }

    const ckkHarita = new Map(CKK_TEDBIRLERI_5.map((t) => [t.id, `${t.md}: ${t.ad}`]));
    const ckkSecili = Array.isArray(g.ckkTedbirleri) ? g.ckkTedbirleri : [];
    const ckkMetinleri = [];
    for (const id of ckkSecili) {
      if (!ckkHarita.has(id)) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: `Bilinmeyen ÇKK md. 5 tedbir kodu: ${id}`,
          yasSonucu,
          rejimKodu: null,
          tckMaddesi: '',
          raporSorusuGerekli: false,
          kusurYetenegi: '',
          yargitayUyarilari: [],
          istismarYonlendirmeUrl: null,
          adliKanaatTaslagi: '',
        };
      }
      ckkMetinleri.push(ckkHarita.get(id));
    }

    if (yasSonucu.durum === 'veri-bekleniyor') {
      return {
        gecerli: true,
        durum: 'veri-bekleniyor',
        yasSonucu,
        rejimKodu: null,
        tckMaddesi: '',
        raporSorusuGerekli: false,
        kusurYetenegi: '',
        yargitayUyarilari: [],
        istismarYonlendirmeUrl: g.istismarMagduriyetKuskusu ? 'https://hypothermia15.github.io/cocuk-istismari-bildirim/' : null,
        adliKanaatTaslagi:
          '[ADLİ PSİKİYATRİK DEĞERLENDİRME ÖN TASLAĞI — VERİ BEKLENİYOR]\nOlay tarihindeki yaş girilmedi. Yukarıdan olay tarihindeki yaşı (yıl/ay veya uçucu takvim farkı) giriniz.',
      };
    }

    const tamYil = yasSonucu.tamYil;
    const sagirDilsiz = Boolean(g.sagirDilsiz);
    const tck32Kuskusu = Boolean(g.tck32Kuskusu);
    let rejimKodu;
    let tckMaddesi;
    let yasDilimiMetni;
    let raporSorusuGerekli = false;

    if (!sagirDilsiz) {
      if (tamYil < 12) {
        rejimKodu = 'tck31-1';
        tckMaddesi = '5237 sayılı TCK md. 31/1 (Fiili işlediği sırada 12 yaşını doldurmamış çocuk)';
        yasDilimiMetni = 'Olay tarihinde 12 yaşını doldurmamış olduğu (<12 yaş grubu)';
      } else if (tamYil < 15) {
        rejimKodu = 'tck31-2';
        tckMaddesi = '5237 sayılı TCK md. 31/2 (Fiili işlediği sırada 12 yaşını doldurmuş olup 15 yaşını doldurmamış çocuk)';
        yasDilimiMetni = 'Olay tarihinde 12 yaşını doldurmuş olup 15 yaşını doldurmamış olduğu (12–15 yaş grubu)';
        raporSorusuGerekli = true;
      } else if (tamYil < 18) {
        rejimKodu = 'tck31-3';
        tckMaddesi = '5237 sayılı TCK md. 31/3 (Fiili işlediği sırada 15 yaşını doldurmuş olup 18 yaşını doldurmamış çocuk)';
        yasDilimiMetni = 'Olay tarihinde 15 yaşını doldurmuş olup 18 yaşını doldurmamış olduğu (15–18 yaş grubu)';
      } else {
        rejimKodu = 'eriskin';
        tckMaddesi = 'Erişkin Ceza Rejimi (18 yaşını doldurmuş; yalnızca TCK md. 32 akıl hastalığı kapsamı)';
        yasDilimiMetni = 'Olay tarihinde 18 yaşını doldurmuş olduğu (erişkin yaş grubu)';
      }
    } else {
      if (tamYil < 15) {
        rejimKodu = 'tck33-31-1';
        tckMaddesi = '5237 sayılı TCK md. 33 delaletiyle md. 31/1 (Fiili işlediği sırada 15 yaşını doldurmamış sağır ve dilsiz)';
        yasDilimiMetni = 'Olay tarihinde 15 yaşını doldurmamış sağır ve dilsiz olduğu (<15 yaş sağır-dilsiz grubu → TCK 31/1 rejimi)';
      } else if (tamYil < 18) {
        rejimKodu = 'tck33-31-2';
        tckMaddesi = '5237 sayılı TCK md. 33 delaletiyle md. 31/2 (Fiili işlediği sırada 15 yaşını doldurmuş olup 18 yaşını doldurmamış sağır ve dilsiz)';
        yasDilimiMetni = 'Olay tarihinde 15 yaşını doldurmuş olup 18 yaşını doldurmamış sağır ve dilsiz olduğu (15–18 yaş sağır-dilsiz grubu → TCK 31/2 rejimi)';
        raporSorusuGerekli = true;
      } else if (tamYil < 21) {
        rejimKodu = 'tck33-31-3';
        tckMaddesi = '5237 sayılı TCK md. 33 delaletiyle md. 31/3 (Fiili işlediği sırada 18 yaşını doldurmuş olup 21 yaşını doldurmamış sağır ve dilsiz)';
        yasDilimiMetni = 'Olay tarihinde 18 yaşını doldurmuş olup 21 yaşını doldurmamış sağır ve dilsiz olduğu (18–21 yaş sağır-dilsiz grubu → TCK 31/3 rejimi)';
      } else {
        rejimKodu = 'eriskin';
        tckMaddesi = 'Erişkin Ceza Rejimi (21 yaşını doldurmuş sağır ve dilsiz; yalnızca TCK md. 32 akıl hastalığı kapsamı)';
        yasDilimiMetni = 'Olay tarihinde 21 yaşını doldurmuş sağır ve dilsiz olduğu (erişkin rejimi)';
      }
    }

    const yargitayUyarilari = [];
    if (g.sirEksik) {
      yargitayUyarilari.push(
        'Yargıtay Bozma Uyarısı (Bertizlioğlu & Çelik 2023; 5395 ÇKK md. 35): Sosyal İnceleme Raporu (SİR) ve dava/soruşturma dosyası (ifade tutanakları, olayın işleniş biçimi, önceki okul/ÇRS kayıtları) incelenmeden kesin adli psikiyatrik kanaat bildirilmemeli; önce eksik belgelerin celbi istenmelidir.'
      );
    }
    if (g.oncekiSuclarRaporuVar) {
      yargitayUyarilari.push(
        'Yargıtay Bozma Uyarısı (Somut Fiil İlkesi): Geçmiş tarihli veya başka bir suça ilişkin adli rapor yeni dosyaya kopyalanamaz; algılama ve davranışlarını yönlendirme yeteneği her bir somut fiil ve olay tarihi için ayrı ayrı değerlendirilmelidir.'
      );
    }
    if (g.erginKilinmaEvlenme) {
      yargitayUyarilari.push(
        'TMK md. 11–12 & TCK md. 6/1-b Kuralı: Evlenme veya mahkeme kararıyla ergin (reşit) kılınma yalnızca medeni hukuk yönünden sonuç doğurur; TCK md. 6/1-b ve 5395 ÇKK md. 3 uyarınca 18 yaş dolmadan ceza hukukundaki "çocuk" sıfatını ve TCK md. 31 yaş küçüklüğü rejimini ortadan kaldırmaz.'
      );
    }
    if (tck32Kuskusu) {
      yargitayUyarilari.push(
        'TCK md. 32 (Akıl Hastalığı) Kesişimi: Zihinsel yetersizlik, psikotik bozukluk veya ağır nörogelişimsel bozukluk varlığında yaş küçüklüğü (md. 31/33) yanında TCK md. 32/1 (tam kusursuzluk + md. 57 güvenlik tedbiri) veya md. 32/2 (azalmış yönlendirme yeteneği) yönünden ayrı ve açık gerekçe kurulmalıdır.'
      );
    }
    if (sagirDilsiz) {
      yargitayUyarilari.push(
        'TCK md. 33 İletişim Güvencesi: Sağır ve dilsiz olgunun muayenesinde yetkin işaret dili tercümanı bulundurulmalı ve işitme kaybının düzeyi/başlangıç yaşı odyolojik kayıtlarla doğrulanmalıdır.'
      );
    }

    let kusurYetenegi = '';
    if (rejimKodu === 'tck31-1' || rejimKodu === 'tck33-31-1') {
      kusurYetenegi =
        'Ceza sorumluluğu yasaca mutlak olarak bulunmamaktadır (ceza kovuşturması yapılamaz; rutin algılama/yönlendirme raporu düzenlenmez, yalnızca çocuklara özgü güvenlik tedbirleri [5395 ÇKK md. 5] değerlendirilir).';
    } else if (rejimKodu === 'tck31-2' || rejimKodu === 'tck33-31-2') {
      if (algilama === 'hayir' || yonlendirme === 'hayir') {
        kusurYetenegi =
          'İşlediği iddia edilen somut fiilin hukuki anlam ve sonuçlarını algılama veya bu fiille ilgili davranışlarını yönlendirme yeteneğinin yeterince gelişmemiş olduğu (her iki yetenek birlikte arandığından ceza sorumluluğunun bulunmadığı — CMK md. 223/3-a; çocuklara özgü güvenlik tedbiri değerlendirilmesi).';
      } else if (algilama === 'evet' && yonlendirme === 'evet') {
        if (g.sirEksik || g.oncekiSuclarRaporuVar || tck32Kuskusu) {
          const bekleyenler = [
            g.sirEksik ? 'SİR ve dava dosyası celbi' : null,
            g.oncekiSuclarRaporuVar ? 'somut fiile özgü bağımsız muayene' : null,
            tck32Kuskusu ? 'TCK md. 32/1–2 akıl hastalığı/nörogelişimsel bozukluk incelemesi' : null,
          ]
            .filter(Boolean)
            .join(', ');
          kusurYetenegi = `Ön klinik izlenimde yaşa bağlı algılama ve yönlendirme gelişmiş görünmekle birlikte (${bekleyenler}) tamamlanmadan kesin kusur yeteneği kanaati bildirilmemesi önerilir.`;
        } else {
          kusurYetenegi =
            'İstinad edilen somut fiilin hukuki anlam ve sonuçlarını algılama VE bu fiille ilgili davranışlarını yönlendirme yeteneğinin gelişmiş olduğu (TCK md. 31/2 indirimli ceza sorumluluğu rejimi).';
        }
      } else {
        kusurYetenegi =
          'Somut fiile ilişkin hem (1) hukuki anlam ve sonuçları algılama hem de (2) davranışlarını yönlendirme yeteneği birlikte değerlendirilmektedir (henüz seçim yapılmadı).';
      }
    } else if (rejimKodu === 'tck31-3' || rejimKodu === 'tck33-31-3') {
      kusurYetenegi = tck32Kuskusu
        ? 'Yaş grubu itibarıyla indirimli ceza rejimi (md. 31/3) kapsamında olmakla birlikte, eşlik eden ruhsal/nörogelişimsel bozukluk kuşkusu nedeniyle TCK md. 32/1–2 (akıl hastalığı) yönünden değerlendirme gereklidir.'
        : 'Yaş grubu itibarıyla indirimli ceza rejimi (md. 31/3) kapsamındadır; akıl hastalığı/zihinsel yetersizlik kuşkusu yoksa rutin md. 31/2 algılama-yönlendirme raporu istenmez.';
    } else {
      kusurYetenegi =
        'Çocuk ceza adalet sistemi yaş sınırının üzerindedir; yalnızca psikiyatrik hastalık kuşkusu varsa erişkin TCK md. 32 kapsamında değerlendirilir.';
    }

    const istismarYonlendirmeUrl = g.istismarMagduriyetKuskusu
      ? 'https://hypothermia15.github.io/cocuk-istismari-bildirim/'
      : null;

    // KVKK KURALI: Ham dogumTarihi veya olayTarihi metne kesinlikle yazilmaz!
    const satirlar = [
      '[ADLİ ÇRS DEĞERLENDİRME VE MÜZEKKERE ÖN HAZIRLIK TASLAĞI — KİMLİKSİZ]',
      `Yaş Grubu Tespiti (resmî nüfus kaydı esas alınır): ${yasDilimiMetni}`,
      `Yasal Çerçeve: ${tckMaddesi}${tck32Kuskusu ? ' + TCK md. 32 (Akıl Hastalığı değerlendirmesi)' : ''}`,
      `Klinik-Adli Çerçeve (eski "farik ve mümeyyiz" kalıbı kullanılmaz): ${kusurYetenegi}`,
      yargitayUyarilari.length
        ? 'Usul ve Yargıtay Denetim Notları:\n' + yargitayUyarilari.map((u) => `  - ${u}`).join('\n')
        : 'Usul Hatırlatması (Bertizlioğlu & Çelik 2023): Kesin adli kanaat öncesi somut fiil soruşturma/dava dosyası, 5395 ÇKK md. 35 Sosyal İnceleme Raporu (SİR) ve klinik muayene bütünlüğü doğrulanmalıdır.',
      ckkMetinleri.length
        ? '5395 Sayılı ÇKK md. 5 Kapsamında Önerilen Koruyucu ve Destekleyici Tedbirler:\n' + ckkMetinleri.map((m) => `  - ${m}`).join('\n')
        : '5395 Sayılı ÇKK md. 5 Tedbir Önerisi: Henüz seçilmedi.',
      istismarYonlendirmeUrl
        ? `ACİL ÇOCUK KORUMA UYARISI: Değerlendirmede istismar/ihmal mağduriyeti kuşkusu bulunduğundan TCK md. 280 bildirim yükümlülüğü ve ÇİM süreci için kardeş rehbere başvurunuz: ${istismarYonlendirmeUrl}`
        : null,
      'Uyarı: Bu metin adli psikiyatrik eğitim ve ön hazırlık taslağıdır; bağlayıcı bilirkişi/sağlık kurulu raporu veya yargı kararı yerine geçmez.',
    ].filter(Boolean);

    return {
      gecerli: true,
      durum: 'hesaplandi',
      yasSonucu,
      rejimKodu,
      tckMaddesi,
      raporSorusuGerekli,
      kusurYetenegi,
      yargitayUyarilari,
      istismarYonlendirmeUrl,
      adliKanaatTaslagi: satirlar.join('\n'),
    };
  }

  function hesaplaBalthazardVeGecis(girdi) {
    const g = girdi || {};
    const yasStr = g.yasMetin !== undefined && g.yasMetin !== null ? String(g.yasMetin).trim() : '';
    const oranStr = g.oranlarMetin !== undefined && g.oranlarMetin !== null ? String(g.oranlarMetin).trim() : '';
    const kapasite = g.ozbakimKararKapasitesi || 'belirsiz';

    if (!['belirsiz', 'bagimsiz-destekli', 'agir-kisitli'].includes(kapasite)) {
      return {
        gecerli: false,
        durum: 'gecersiz',
        hata: 'Geçersiz karar verme kapasitesi seçimi.',
        gecisEvresi: null,
        siraliOranlar: [],
        birlesikOran: null,
        adimlar: [],
        evdeBakimUygun: false,
        otvIstisnasiUygun: false,
        ehliyetOnerisi: '',
        gecisNotu: '',
      };
    }

    if (!yasStr && !oranStr && kapasite === 'belirsiz' && !g.tamBagimli) {
      return {
        gecerli: true,
        durum: 'veri-bekleniyor',
        gecisEvresi: null,
        siraliOranlar: [],
        birlesikOran: null,
        adimlar: [],
        evdeBakimUygun: false,
        otvIstisnasiUygun: false,
        ehliyetOnerisi: '',
        gecisNotu:
          '[18 YAŞ ERİŞKİN GEÇİŞ & BALTHAZARD TASLAĞI — VERİ BEKLENİYOR]\nHenüz yaş veya tahmini erişkin branş engel oranları girilmedi.',
      };
    }

    let yas = null;
    let gecisEvresi = null;
    if (yasStr) {
      yas = parseKlinikSayi(yasStr);
      if (yas === null || yas < 15 || yas > 25) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: 'Geçiş modülü yaşı 15–25 yıl aralığında olmalıdır (ör. 17,8).',
          gecisEvresi: null,
          siraliOranlar: [],
          birlesikOran: null,
          adimlar: [],
          evdeBakimUygun: false,
          otvIstisnasiUygun: false,
          ehliyetOnerisi: '',
          gecisNotu: '',
        };
      }
      if (yas < 17.75) gecisEvresi = 'hazirlik';
      else if (yas < 18) gecisEvresi = 'aktif-pencere-3ay';
      else gecisEvresi = 'eriskin-donem';
    }

    const siraliOranlar = [];
    const adimlar = [];
    let birlesikOran = null;

    if (oranStr) {
      const parcalar = oranStr.split(/[,;+\s]+/).filter(Boolean);
      if (!parcalar.length) {
        return {
          gecerli: false,
          durum: 'gecersiz',
          hata: 'Lütfen 0–100 aralığında tam sayı branş engel oranları giriniz (ör. 50, 40).',
          gecisEvresi,
          siraliOranlar: [],
          birlesikOran: null,
          adimlar: [],
          evdeBakimUygun: false,
          otvIstisnasiUygun: false,
          ehliyetOnerisi: '',
          gecisNotu: '',
        };
      }
      for (const p of parcalar) {
        const temiz = p.replace(/^%|%$/g, '');
        if (!/^\d{1,3}$/.test(temiz)) {
          return {
            gecerli: false,
            durum: 'gecersiz',
            hata: `Erişkin branş engel oranları 0–100 aralığında tam sayı olmalıdır (hatalı değer: "${p}").`,
            gecisEvresi,
            siraliOranlar: [],
            birlesikOran: null,
            adimlar: [],
            evdeBakimUygun: false,
            otvIstisnasiUygun: false,
            ehliyetOnerisi: '',
            gecisNotu: '',
          };
        }
        const val = Number(temiz);
        if (val < 0 || val > 100) {
          return {
            gecerli: false,
            durum: 'gecersiz',
            hata: `Engel oranı %100'ü aşamaz (girilen: %${val}).`,
            gecisEvresi,
            siraliOranlar: [],
            birlesikOran: null,
            adimlar: [],
            evdeBakimUygun: false,
            otvIstisnasiUygun: false,
            ehliyetOnerisi: '',
            gecisNotu: '',
          };
        }
        siraliOranlar.push(val);
      }
      siraliOranlar.sort((a, b) => b - a);
      const pozitifler = siraliOranlar.filter((x) => x > 0);
      if (!pozitifler.length) {
        birlesikOran = 0;
        adimlar.push('Tüm branş oranları %0 olduğundan birleşik oran %0.');
      } else {
        let acc = pozitifler[0];
        if (pozitifler.length === 1) {
          adimlar.push(`Tek branş oranı: %${acc} (Balthazard birleştirmesi gerekmez).`);
        } else {
          for (let i = 1; i < pozitifler.length; i += 1) {
            const p = pozitifler[i];
            const ek = ((100 - acc) * p) / 100;
            const yeni = Math.round(acc + ek);
            adimlar.push(`%${acc} + ((100 − ${acc}) × %${p} / 100) = ${(acc + ek).toFixed(2)} → %${yeni}`);
            acc = yeni;
          }
        }
        birlesikOran = Math.min(100, acc);
      }
    }

    const tamBagimli = Boolean(g.tamBagimli);
    const evdeBakimUygun = birlesikOran !== null && birlesikOran >= 50 && tamBagimli;
    const otvIstisnasiUygun = birlesikOran !== null && birlesikOran >= 90;

    let ehliyetOnerisi =
      'Hukuki ehliyet ve destek gereksinimi seçilmedi: 18 yaş geçişinde gereksiz kısıtlamadan kaçınılarak gencin öz bakım, mali ve tıbbi karar kapasitesi bireysel değerlendirilmelidir.';
    if (kapasite === 'agir-kisitli') {
      ehliyetOnerisi =
        '4721 sayılı TMK md. 405 & md. 419/3 Çerçevesi: Sürekli bakıma/korunmaya muhtaç ve işlerini göremeyecek düzeydeki ağır nörogelişimsel/psikotik tabloda Sulh Hukuk Mahkemesine başvuru değerlendirilir; TMK md. 419/3 uyarınca kısıtlanan ergin çocuklar kural olarak vesayet altına alınmayıp anne ve babanın velayeti altında bırakılır.';
    } else if (kapasite === 'bagimsiz-destekli') {
      ehliyetOnerisi =
        'Tam Hukuki Ehliyet & Destekli Karar Verme (Shogren ve ark. 2017): Günlük yaşam ve karar süreçlerini bağımsız veya aile/uzman danışmanlığıyla yürütebilen gençlerde otomatik vasi/kısıtlama yoluna gidilmeyip özerklik ve destekli karar verme korunur.';
    }

    const evreMetni =
      gecisEvresi === 'aktif-pencere-3ay'
        ? 'AKTİF BAŞVURU PENCERESİ (17 yaş 9 ay – 18 yaş; ÇÖZGER Madde 11/6 uyarınca 18 yaşa <3 ay kala Erişkin Engelli Sağlık Kuruluna başvuru hakkı açıktır)'
        : gecisEvresi === 'eriskin-donem'
          ? '18 yaş dolmuş (ÇÖZGER geçerliliği sona ermiştir; Erişkin Engellilik Yönetmeliği [RG 30692] hükümleri uygulanır)'
          : gecisEvresi === 'hazirlik'
            ? 'Geçiş hazırlık evresi (<17 yaş 9 ay; çocuk psikiyatrisi epikrizi, geçmiş WISC-R/IV ve tedavi yanıt kayıtlarının devir dosyası olarak hazırlanması)'
            : 'Yaş belirtilmedi';

    const satirlar = [
      '[17→18 YAŞ ERİŞKİN GEÇİŞ, BALTHAZARD & VELAYET/VESAYET PLANI — KİMLİKSİZ TASLAK]',
      `Geçiş Takvimi Durumu: ${evreMetni}`,
      birlesikOran !== null
        ? `Tahmini Erişkin Balthazard Birleşik Engel Oranı: %${birlesikOran} (Sıralı oranlar: ${siraliOranlar.map((x) => `%${x}`).join(', ')})\nHesap Adımları:\n` +
          adimlar.map((a) => `  - ${a}`).join('\n')
        : 'Tahmini Erişkin Balthazard Hesabı: Oran girilmedi',
      birlesikOran !== null
        ? `Erişkin Sosyal Hak Eşikleri: Engelli hakları (≥%40): ${birlesikOran >= 40 ? 'Karşılıyor' : 'Eşik altı (<%40 hak daralması riski)'} | Evde Bakım (≥%50 + Tam Bağımlı): ${evdeBakimUygun ? 'Koşulu karşılıyor (gelir/heyet şartıyla)' : 'Karşılamıyor'} | ÖTV İstisnası (≥%90): ${otvIstisnasiUygun ? 'Karşılıyor' : 'Karşılamıyor'}`
        : null,
      '2022 Sayılı Kanun Dönüşümü: 18 yaş altı bakımverene ödenen "Engelli Yakını Aylığı" 18 yaşında sona erer; genç adına (%40–69 veya ≥%70 kademesinde) SYDV üzerinden "18 Yaş Üstü Engelli Aylığı" başvurusu yenilenmelidir.',
      `Hukuki Temsil ve Özerklik: ${ehliyetOnerisi}`,
      'Klinik Devir (ÇRS → Erişkin Psikiyatrisi): Gelişimsel öykü, psikometrik test sonuçları, geçmiş ilaç yanıt/yan etkileri ve devam eden eğitim/rehabilitasyon hedeflerini içeren yapılandırılmış devir epikrizi düzenlenmelidir.',
      'Uyarı: Bu çıktı klinik-sosyal geçiş planlama ve eğitim taslağıdır; bağlayıcı erişkin sağlık kurulu raporu veya mahkeme kararı yerine geçmez.',
    ].filter(Boolean);

    return {
      gecerli: true,
      durum: 'hesaplandi',
      gecisEvresi,
      siraliOranlar,
      birlesikOran,
      adimlar,
      evdeBakimUygun,
      otvIstisnasiUygun,
      ehliyetOnerisi,
      gecisNotu: satirlar.join('\n'),
    };
  }

  function escHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normTr(str) {
    return String(str || '')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c');
  }

  function initDom() {
    if (!document || !document.getElementById('icerik')) return;

    const $ = (s) => document.querySelector(s);
    const all = (s) => Array.from(document.querySelectorAll(s));
    const STORAGE_KEY = 'crs_mevzuat_ui';
    const FONT_SIRASI = ['small', 'normal', 'large', 'xlarge'];
    const TEMALAR = ['light', 'sepia', 'dark'];

    let uiTercih = { tema: 'light', yaziBoyutu: 'normal' };
    try {
      const ham = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (ham) {
        const parsed = JSON.parse(ham);
        if (parsed && TEMALAR.includes(parsed.tema)) uiTercih.tema = parsed.tema;
        if (parsed && FONT_SIRASI.includes(parsed.yaziBoyutu)) uiTercih.yaziBoyutu = parsed.yaziBoyutu;
      }
    } catch (_) {
      // Çevrimdışı / gizli sekme erişim kısıtında varsayılan tema korunur.
    }

    function uygulaUiTercih(kaydet) {
      document.documentElement.dataset.theme = uiTercih.tema;
      document.documentElement.dataset.font = uiTercih.yaziBoyutu;
      for (const btn of all('[data-set-theme]')) {
        const aktif = btn.getAttribute('data-set-theme') === uiTercih.tema;
        btn.setAttribute('aria-pressed', aktif ? 'true' : 'false');
      }
      if (kaydet && typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ tema: uiTercih.tema, yaziBoyutu: uiTercih.yaziBoyutu })
          );
        } catch (_) {
          // Depolama engelliyse sessizce geç.
        }
      }
    }
    uygulaUiTercih(false);

    for (const btn of all('[data-set-theme]')) {
      btn.addEventListener('click', () => {
        const yeni = btn.getAttribute('data-set-theme');
        if (TEMALAR.includes(yeni)) {
          uiTercih.tema = yeni;
          uygulaUiTercih(true);
        }
      });
    }

    const btnKucult = $('#yazi-kucult');
    const btnBuyut = $('#yazi-buyut');
    if (btnKucult) {
      btnKucult.addEventListener('click', () => {
        const idx = FONT_SIRASI.indexOf(uiTercih.yaziBoyutu);
        uiTercih.yaziBoyutu = FONT_SIRASI[Math.max(0, idx - 1)];
        uygulaUiTercih(true);
      });
    }
    if (btnBuyut) {
      btnBuyut.addEventListener('click', () => {
        const idx = FONT_SIRASI.indexOf(uiTercih.yaziBoyutu);
        uiTercih.yaziBoyutu = FONT_SIRASI[Math.min(FONT_SIRASI.length - 1, idx + 1)];
        uygulaUiTercih(true);
      });
    }

    const menuDugme = $('#menu-dugme');
    const yanNav = $('#yan');
    if (menuDugme && yanNav) {
      menuDugme.addEventListener('click', () => {
        const acik = yanNav.classList.toggle('acik');
        menuDugme.setAttribute('aria-expanded', acik ? 'true' : 'false');
      });
    }

    // Yönlendirme (8 görünüm)
    const ROTALAR = new Set([
      'giris',
      'cozger-kurul',
      'ram-bep-sinav',
      'adli-crs',
      'gecis-18-yas',
      'pusula',
      'test',
      'kaynakca',
    ]);

    function uygulaRota() {
      const ham = typeof location !== 'undefined' && location.hash ? location.hash : '#/';
      const temiz = ham.replace(/^#\/?/, '').trim();
      const anahtar = ROTALAR.has(temiz) ? temiz : 'giris';
      for (const v of all('.view')) {
        v.classList.toggle('aktif', v.id === `v-${anahtar}`);
      }
      for (const b of all('.yan-bag')) {
        b.classList.toggle('aktif', b.getAttribute('data-nav') === anahtar);
      }
      if (yanNav && menuDugme && yanNav.classList.contains('acik')) {
        yanNav.classList.remove('acik');
        menuDugme.setAttribute('aria-expanded', 'false');
      }
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    }

    function git(hedef) {
      const h = hedef === 'giris' ? '#/' : `#/${hedef}`;
      if (typeof location !== 'undefined') location.hash = h;
      uygulaRota();
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', uygulaRota);
    }

    // Arama dizini
    const ARAMA_DIZINI = [
      {
        hedef: 'cozger-kurul',
        baslik: 'Modül 01 · ÇÖZGER Sağlık Kurulu & Çoklu Alan Masası',
        anahtar: 'cozger okgv bogv ogv ogy ek-1 ek-2 ek-3 madde 8/1-g madde 15/1 agir engellilik otizm osb zihinsel yetersizlik oog dil konusma icf-cy 30692 itiraz hakem hastane',
      },
      {
        hedef: 'ram-bep-sinav',
        baslik: 'Modül 02 · RAM, BEP, Evde Eğitim & Tek Sayfa A4 Okul Formu',
        anahtar: 'ram bep kaynastirma destek egitim odasi evde egitim madde 14 12 hafta 10 ders 16 ders meslek lisesi lgs yks ekpss osym ek sure tek kisilik salon okuyucu a4 okul veli pdr',
      },
      {
        hedef: 'adli-crs',
        baslik: 'Modül 03 · Adli ÇRS: TCK md. 31–33 & 5395 ÇKK Tedbirleri',
        anahtar: 'adli suca suruklenen cocuk tck 31 tck 32 tck 33 sagir ve dilsiz +3 yas farik mumeyyiz algilama yonlendirme cmk 223/3-a 5395 ckk sir sosyal inceleme yargitay bozma tmk 11 12 istismar',
      },
      {
        hedef: 'gecis-18-yas',
        baslik: 'Modül 04 · 17→18 Yaş Erişkin Geçiş, Balthazard & TMK 419/3',
        anahtar: '18 yas gecis eriskin engelli raporu balthazard tam bagimli madde 11/6 3 ay vasi vesayet velayet tmk 405 tmk 419/3 destekli karar verme 2022 ayligi evde bakim otv',
      },
      {
        hedef: 'pusula',
        baslik: '30 Saniyelik Mevzuat & Kurul Pusulası',
        anahtar: 'pusula hizli yonlendirme karar agaci senaryo',
      },
      {
        hedef: 'test',
        baslik: '12 Kurul, RAM & Adli ÇRS Vaka Sınavı',
        anahtar: 'vaka sinavi test asistan uzmanlik sorulari',
      },
      {
        hedef: 'kaynakca',
        baslik: '25 Hakemli Crossref DOI & Resmî Mevzuat Kaynakçası',
        anahtar: 'kaynakca doi resmi gazete bozduman guller bertizlioglu steinberg grisso lovett sireci shogren white',
      },
    ];

    const araInput = $('#ara');
    const araSonuc = $('#arama-sonuclari');
    if (araInput && araSonuc) {
      const kapatArama = () => {
        araSonuc.innerHTML = '';
        araSonuc.hidden = true;
      };
      araInput.addEventListener('input', () => {
        const q = normTr(araInput.value.trim());
        if (!q) {
          kapatArama();
          return;
        }
        const eslesen = ARAMA_DIZINI.filter(
          (item) => normTr(item.baslik).includes(q) || normTr(item.anahtar).includes(q)
        );
        if (!eslesen.length) {
          araSonuc.innerHTML = '<div class="yardim">Eşleşen mevzuat modülü bulunamadı.</div>';
          araSonuc.hidden = false;
          return;
        }
        araSonuc.innerHTML = eslesen
          .map(
            (item) =>
              `<button type="button" class="ara-oge" data-go="${escHtml(item.hedef)}">${escHtml(item.baslik)}</button>`
          )
          .join('');
        araSonuc.hidden = false;
        for (const b of Array.from(araSonuc.querySelectorAll('[data-go]'))) {
          b.addEventListener('click', () => {
            const h = b.getAttribute('data-go');
            araInput.value = '';
            kapatArama();
            git(h);
          });
        }
      });
      const escDinleyici = (e) => {
        if (e.key === 'Escape' && !araSonuc.hidden) {
          if (typeof e.preventDefault === 'function') e.preventDefault();
          araInput.value = '';
          kapatArama();
          if (typeof araInput.focus === 'function') araInput.focus();
        }
      };
      araInput.addEventListener('keydown', escDinleyici);
      araSonuc.addEventListener('keydown', escDinleyici);
      document.addEventListener('click', (e) => {
        if (araSonuc.hidden) return;
        const hedef = e.target;
        const iceride =
          hedef === araInput ||
          hedef === araSonuc ||
          (hedef && typeof hedef.closest === 'function' && Boolean(hedef.closest('.ara')));
        if (!iceride) kapatArama();
      });
    }

    async function panoyaKopyala(preEl, durumEl) {
      if (!preEl) return;
      const metin = preEl.textContent || '';
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(metin);
          if (durumEl) durumEl.textContent = 'Kimliksiz taslak panoya kopyalandı.';
          return;
        }
        throw new Error('clipboard_unavailable');
      } catch (_) {
        try {
          if (typeof window !== 'undefined' && window.getSelection) {
            window.getSelection()?.selectAllChildren(preEl);
          }
        } catch (__) {
          // Seçim desteklenmiyorsa sessiz geç.
        }
        if (durumEl) durumEl.textContent = 'Metin seçildi; Ctrl+C / Cmd+C ile kopyalayabilirsiniz.';
      }
    }

    // MODÜL 1: ÇÖZGER KURULU DOM BAĞLAMASI
    const alanSeciciler = [
      '#cozger-alan-bilissel',
      '#cozger-alan-crs',
      '#cozger-alan-dil',
      '#cozger-alan-diger',
    ];
    const duzeySecenekHtml = COZGER_DUZEYLERI_8.map(
      (d) => `<option value="${d.kod}"${d.kod === 0 ? ' selected' : ''}>${d.kod} — ${escHtml(d.ad)} (${escHtml(d.ek3Oran)})</option>`
    ).join('');
    for (const sel of alanSeciciler) {
      const el = $(sel);
      if (el) el.innerHTML = duzeySecenekHtml;
    }

    const ek1ListeEl = $('#cozger-ek1-listesi');
    if (ek1ListeEl) {
      ek1ListeEl.innerHTML = EK1_ONERILER_10.map(
        (x) =>
          `<div class="onay-satir"><input type="checkbox" id="cb-${escHtml(x.id)}" data-ek1-kutu="${escHtml(x.id)}"><label for="cb-${escHtml(x.id)}">${escHtml(x.ad)}</label></div>`
      ).join('');
    }

    const ek3TabloEl = $('#cozger-ek3-tablo');
    if (ek3TabloEl) {
      ek3TabloEl.innerHTML = COZGER_DUZEYLERI_8.map(
        (d) =>
          `<tr><td><code>${d.kod}</code></td><td>${escHtml(d.ad)}</td><td><strong>${escHtml(d.ek3Oran)}</strong></td><td>${d.agirEngelli ? '<strong>Evet (md. 15/1)</strong>' : 'Hayır'}</td><td>${escHtml(d.hakOzeti)}</td></tr>`
      ).join('');
    }

    const sablonCiplerEl = $('#cozger-sablon-cipler');
    const sablonNotEl = $('#cozger-sablon-not');
    if (sablonCiplerEl) {
      sablonCiplerEl.innerHTML = COZGER_SABLONLAR_10.map(
        (s) =>
          `<button type="button" class="cip" aria-pressed="false" data-cozger-sablon="${escHtml(s.id)}">${escHtml(s.ad)}</button>`
      ).join('');
    }

    function temizleSablonSecimi() {
      for (const b of all('#cozger-sablon-cipler .cip')) {
        b.classList.remove('aktif');
        b.setAttribute('aria-pressed', 'false');
      }
      if (sablonNotEl) sablonNotEl.textContent = '';
    }

    function guncelleCozger() {
      const ek1Secili = all('[data-ek1-kutu]')
        .filter((c) => c.checked)
        .map((c) => c.getAttribute('data-ek1-kutu'));
      const res = degerlendirCozgerKurul({
        yasMetin: $('#cozger-yas')?.value || '',
        alanlar: {
          bilissel: Number($('#cozger-alan-bilissel')?.value || 0),
          crs: Number($('#cozger-alan-crs')?.value || 0),
          dil: Number($('#cozger-alan-dil')?.value || 0),
          diger: Number($('#cozger-alan-diger')?.value || 0),
        },
        ek1Secili,
        sureTipi: $('#cozger-sure-tipi')?.value || 'sureli',
        sureYil: $('#cozger-sure-yil')?.value || '',
      });

      const kart = $('#cozger-sonuc-kart');
      const notEl = $('#cozger-not-cikti');
      if (!kart || !notEl) return;

      if (!res.gecerli) {
        kart.innerHTML = `<div class="sonuc-kutu seviye-sari"><strong>Girdi Kontrol Uyarısı:</strong> ${escHtml(res.hata)}</div>`;
        notEl.textContent = `[GİRDİ KONTROL UYARISI]\n${res.hata}`;
        return;
      }
      if (res.durum === 'veri-bekleniyor') {
        kart.innerHTML =
          '<div class="sonuc-kutu"><strong>Veri Bekleniyor:</strong> Yukarıdan sık kullanılan bir ÇRS klinik şablonu seçiniz veya 4 özel gereksinim alanından en az birinde düzey belirleyiniz.</div>';
        notEl.textContent = res.kurulNotu;
        return;
      }

      const seviyeSinif = res.agirEngelli ? 'seviye-kirmizi' : res.enUstKod >= 1 ? 'seviye-yesil' : '';
      const uyariHtml = res.uyarilar.length
        ? '<ul>' + res.uyarilar.map((u) => `<li>${escHtml(u)}</li>`).join('') + '</ul>'
        : '';
      kart.innerHTML = `<div class="sonuc-kutu ${seviyeSinif}">
        <p><strong>Nihai ÇÖZGER Düzeyi:</strong> ${escHtml(res.duzeyBilgisi.ad)} · <strong>Ek-3 Uyum Karşılığı:</strong> ${escHtml(res.duzeyBilgisi.ek3Oran)}</p>
        <p><strong>Madde 15/1 Ağır Engellilik:</strong> ${res.agirEngelli ? 'EVET (Ağır Engelli kapsamında değerlendirilir)' : 'Hayır'} · <strong>Çoklu Alan (md. 8/1-g):</strong> ${res.cokluAlan ? 'Evet (Toplanmaz / en üst düzey esas alındı)' : 'Hayır'}</p>
        <p>${escHtml(res.duzeyBilgisi.hakOzeti)}</p>
        ${uyariHtml}
      </div>`;
      notEl.textContent = res.kurulNotu;
    }

    if (sablonCiplerEl) {
      for (const btn of Array.from(sablonCiplerEl.querySelectorAll('[data-cozger-sablon]'))) {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cozger-sablon');
          const sablon = COZGER_SABLONLAR_10.find((s) => s.id === id);
          if (!sablon) return;
          for (const b of Array.from(sablonCiplerEl.querySelectorAll('.cip'))) {
            const aktifMi = b === btn;
            b.classList.toggle('aktif', aktifMi);
            b.setAttribute('aria-pressed', aktifMi ? 'true' : 'false');
          }
          $('#cozger-alan-bilissel').value = String(sablon.alanlar.bilissel);
          $('#cozger-alan-crs').value = String(sablon.alanlar.crs);
          $('#cozger-alan-dil').value = String(sablon.alanlar.dil);
          $('#cozger-alan-diger').value = String(sablon.alanlar.diger);
          const ek1Set = new Set(sablon.ek1);
          for (const cb of all('[data-ek1-kutu]')) {
            cb.checked = ek1Set.has(cb.getAttribute('data-ek1-kutu'));
          }
          if (sablonNotEl) sablonNotEl.textContent = sablon.klinikNot;
          guncelleCozger();
        });
      }
    }

    for (const sel of ['#cozger-yas', '#cozger-sure-yil']) {
      $(sel)?.addEventListener('input', guncelleCozger);
    }
    $('#cozger-sure-tipi')?.addEventListener('change', guncelleCozger);
    for (const sel of alanSeciciler) {
      $(sel)?.addEventListener('change', () => {
        temizleSablonSecimi();
        guncelleCozger();
      });
    }
    for (const cb of all('[data-ek1-kutu]')) {
      cb.addEventListener('change', () => {
        temizleSablonSecimi();
        guncelleCozger();
      });
    }
    $('#cozger-kopyala')?.addEventListener('click', () =>
      panoyaKopyala($('#cozger-not-cikti'), $('#cozger-kopya-durum'))
    );
    $('#cozger-sifirla')?.addEventListener('click', () => {
      if ($('#cozger-yas')) $('#cozger-yas').value = '';
      if ($('#cozger-sure-tipi')) $('#cozger-sure-tipi').value = 'sureli';
      if ($('#cozger-sure-yil')) $('#cozger-sure-yil').value = '';
      for (const sel of alanSeciciler) {
        if ($(sel)) $(sel).value = '0';
      }
      for (const cb of all('[data-ek1-kutu]')) cb.checked = false;
      temizleSablonSecimi();
      if ($('#cozger-kopya-durum')) $('#cozger-kopya-durum').textContent = '';
      guncelleCozger();
    });
    guncelleCozger();

    // MODÜL 2: RAM, BEP, EVDE EĞİTİM & TEK SAYFA A4 VELİ/OKUL REHBERLİK FORMU
    const ramBepListeEl = $('#ram-bep-listesi');
    if (ramBepListeEl) {
      ramBepListeEl.innerHTML = BEP_UYARLAMALARI_10.map(
        (u) =>
          `<div class="onay-satir"><input type="checkbox" id="cb-bep-${escHtml(u.id)}" data-bep-uyarlama="${escHtml(u.id)}"><label for="cb-bep-${escHtml(u.id)}">${escHtml(u.ad)}</label></div>`
      ).join('');
    }

    const KADEME_GORUNUR = {
      '': 'Öğretim kademesi seçilmedi',
      'okul-oncesi': 'Okul Öncesi (36–72 ay erken çocukluk / anaokulu)',
      ilkokul: 'İlkokul (1–4. sınıf)',
      ortaokul: 'Ortaokul (5–8. sınıf)',
      'lise-genel': 'Genel Ortaöğretim (Anadolu / Fen / Sosyal Bilimler Lisesi)',
      'lise-meslek-9': 'Mesleki ve Teknik Ortaöğretim — 9. Sınıf',
      'lise-meslek-10-12': 'Mesleki ve Teknik Ortaöğretim — 10–12. Sınıf',
      'ozel-egitim-lise': 'Özel Eğitim Lisesi / Özel Eğitim Uygulama Okulu',
    };
    const GEREKSINIM_GORUNUR = {
      'dikkat-yurutucu': 'Dikkat, dürtü kontrolü ve yürütücü işlev desteği',
      'oog-okuma-yazma-mat': 'Okuma, yazma ve matematiksel işlem uyarlaması',
      'osb-iletisim-duyusal': 'Sosyal iletişim, geçiş yapılandırması ve duyusal düzenleme',
      'bilissel-uyarlama': 'Sadeleştirilmiş müfredat ve somutlaştırılmış öğretim',
      'tik-kaygi-duygudurum': 'Sınav/performans kaygısı, tik veya duygudurum dalgalanması desteği',
      'kronik-tibbi-evde': 'Süreğen tıbbi/psikiyatrik tedavi nedeniyle evde/hastanede eğitim değerlendirmesi',
    };

    function guncelleRam() {
      const kademe = $('#ram-kademe')?.value || '';
      const cozgerDurumu = $('#ram-cozger-durumu')?.value || 'var';
      const raporHaftaMetin = $('#ram-hafta')?.value || '';
      const hedefSinav = $('#ram-sinav')?.value || 'yok';
      const gereksinimler = all('[data-ram-gereksinim]')
        .filter((c) => c.checked)
        .map((c) => c.getAttribute('data-ram-gereksinim'));
      const seciliUyarlamalar = all('[data-bep-uyarlama]')
        .filter((c) => c.checked)
        .map((c) => c.getAttribute('data-bep-uyarlama'));

      const res = degerlendirRamBepSinav({
        kademe,
        gereksinimler,
        cozgerDurumu,
        raporHaftaMetin,
        hedefSinav,
        seciliUyarlamalar,
      });

      const kart = $('#ram-sonuc-kart');
      const notEl = $('#ram-not-cikti');
      if (!kart || !notEl) return res;

      if (!res.gecerli) {
        kart.innerHTML = `<div class="sonuc-kutu seviye-sari"><strong>Girdi Kontrol Uyarısı:</strong> ${escHtml(res.hata)}</div>`;
        notEl.textContent = `[GİRDİ KONTROL UYARISI]\n${res.hata}`;
        if ($('#a4-yerlestirme-ozet')) {
          $('#a4-yerlestirme-ozet').textContent = `Girdi Kontrol Uyarısı: ${res.hata}`;
        }
        if ($('#a4-sinav-evde-ozet')) {
          $('#a4-sinav-evde-ozet').textContent = `Lütfen yazdırmadan önce geçersiz alanı düzeltiniz: ${res.hata}`;
        }
        return res;
      }

      const sariDurum =
        res.evdeEgitimDurumu === 'sure-yetersiz' ||
        res.evdeEgitimDurumu === 'kademe-bekleniyor' ||
        res.evdeEgitimDurumu === 'meslek-ust-sinif-kisiti';
      const seviye = res.durum === 'veri-bekleniyor' ? '' : sariDurum ? 'seviye-sari' : 'seviye-yesil';
      const evdeMetin =
        res.evdeEgitimDurumu === 'uygun'
          ? `<p><strong>MEB Madde 14 Evde Eğitim:</strong> Uygun (≥12 hafta rapor koşulu sağlandı · Haftalık en az <strong>${res.asgariDersSaati} ders saati</strong>).</p>`
          : '';
      const uyariHtml = res.uyarilar.length
        ? '<ul>' + res.uyarilar.map((u) => `<li>${escHtml(u)}</li>`).join('') + '</ul>'
        : '';
      const sinavHtml = res.sinavTedbirleri.length
        ? '<ul>' + res.sinavTedbirleri.map((s) => `<li>${escHtml(s)}</li>`).join('') + '</ul>'
        : '';

      kart.innerHTML = `<div class="sonuc-kutu ${seviye}">
        <p><strong>Eğitsel Yerleştirme &amp; BEP Çerçevesi:</strong> ${escHtml(res.yerlestirmeOnerisi)}</p>
        ${evdeMetin}
        ${sinavHtml}
        ${uyariHtml}
        <p class="yardim">${escHtml(res.itirazBilgisi)}</p>
      </div>`;
      notEl.textContent = res.poliklinikEgitimNotu;

      // Tek Sayfa A4 Veli & Okul Rehberlik Yönlendirme Formu senkronizasyonu (☑ / ☐)
      if ($('#a4-kademe-ozet')) {
        $('#a4-kademe-ozet').textContent = `Öğretim Kademesi: ${KADEME_GORUNUR[kademe] || 'Belirtilmedi'}`;
      }
      if ($('#a4-yerlestirme-ozet')) {
        $('#a4-yerlestirme-ozet').textContent = `Önerilen Eğitsel Çerçeve: ${res.yerlestirmeOnerisi}`;
      }
      if ($('#a4-gereksinim-ozet')) {
        $('#a4-gereksinim-ozet').textContent = gereksinimler.length
          ? gereksinimler.map((r) => GEREKSINIM_GORUNUR[r]).join(' · ')
          : 'Klinik izlem doğrultusunda sınıf içi bireyselleştirilmiş rehberlik ve pedagojik destek.';
      }
      const seciliSet = new Set(seciliUyarlamalar);
      if ($('#a4-uyarlama-listesi')) {
        $('#a4-uyarlama-listesi').innerHTML = BEP_UYARLAMALARI_10.map(
          (u) => `<li>${seciliSet.has(u.id) ? '☑' : '☐'} ${escHtml(u.ad)}</li>`
        ).join('');
      }
      if ($('#a4-sinav-evde-ozet')) {
        const ekBilgi = [...res.sinavTedbirleri, ...res.uyarilar];
        $('#a4-sinav-evde-ozet').textContent = ekBilgi.length
          ? ekBilgi.join(' ')
          : 'Okul PDR servisi ve sınıf/branş öğretmenleriyle BEP Geliştirme Birimi toplantısı planlanması önerilir.';
      }
      return res;
    }

    for (const sel of ['#ram-kademe', '#ram-cozger-durumu', '#ram-sinav']) {
      $(sel)?.addEventListener('change', guncelleRam);
    }
    $('#ram-hafta')?.addEventListener('input', guncelleRam);
    for (const cb of [...all('[data-ram-gereksinim]'), ...all('[data-bep-uyarlama]')]) {
      cb.addEventListener('change', guncelleRam);
    }
    $('#ram-kopyala')?.addEventListener('click', () =>
      panoyaKopyala($('#ram-not-cikti'), $('#ram-kopya-durum'))
    );
    $('#ram-yazdir')?.addEventListener('click', () => {
      const son = guncelleRam();
      if (!son || !son.gecerli) {
        $('#ram-hafta')?.focus();
        return;
      }
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print();
      }
    });
    $('#ram-sifirla')?.addEventListener('click', () => {
      if ($('#ram-kademe')) $('#ram-kademe').value = '';
      if ($('#ram-cozger-durumu')) $('#ram-cozger-durumu').value = 'var';
      if ($('#ram-hafta')) $('#ram-hafta').value = '';
      if ($('#ram-sinav')) $('#ram-sinav').value = 'yok';
      for (const cb of [...all('[data-ram-gereksinim]'), ...all('[data-bep-uyarlama]')]) cb.checked = false;
      if ($('#ram-kopya-durum')) $('#ram-kopya-durum').textContent = '';
      guncelleRam();
    });
    guncelleRam();

    // MODÜL 3: ADLİ ÇRS DOM BAĞLAMASI
    const ckkListeEl = $('#adli-ckk-listesi');
    if (ckkListeEl) {
      ckkListeEl.innerHTML = CKK_TEDBIRLERI_5.map(
        (t) =>
          `<div class="onay-satir"><input type="checkbox" id="cb-ckk-${escHtml(t.id)}" data-ckk-tedbir="${escHtml(t.id)}"><label for="cb-ckk-${escHtml(t.id)}"><strong>${escHtml(t.md)}:</strong> ${escHtml(t.ad)}</label></div>`
      ).join('');
    }

    function guncelleAdli() {
      const istismarChecked = Boolean($('#adli-istismar-kuskusu')?.checked);
      const istismarKutu = $('#adli-istismar-kutu');
      if (istismarKutu) istismarKutu.hidden = !istismarChecked;

      const ckkTedbirleri = all('[data-ckk-tedbir]')
        .filter((c) => c.checked)
        .map((c) => c.getAttribute('data-ckk-tedbir'));

      const res = degerlendirAdliCrs({
        yasGirdi: {
          yasMetin: $('#adli-yas')?.value || '',
          ayMetin: $('#adli-ay')?.value || '',
          dogumTarihi: $('#adli-dogum-tarihi')?.value || '',
          olayTarihi: $('#adli-olay-tarihi')?.value || '',
        },
        sagirDilsiz: Boolean($('#adli-sagir-dilsiz')?.checked),
        tck32Kuskusu: Boolean($('#adli-tck32')?.checked),
        erginKilinmaEvlenme: Boolean($('#adli-ergin-evlenme')?.checked),
        sirEksik: Boolean($('#adli-sir-eksik')?.checked),
        oncekiSuclarRaporuVar: Boolean($('#adli-eski-rapor')?.checked),
        istismarMagduriyetKuskusu: istismarChecked,
        algilamaGelismis: $('#adli-algilama')?.value || 'belirsiz',
        yonlendirmeGelismis: $('#adli-yonlendirme')?.value || 'belirsiz',
        ckkTedbirleri,
      });

      const kart = $('#adli-sonuc-kart');
      const notEl = $('#adli-not-cikti');
      if (!kart || !notEl) return;

      if (!res.gecerli) {
        kart.innerHTML = `<div class="sonuc-kutu seviye-sari"><strong>Yaş / Tarih Kontrol Uyarısı:</strong> ${escHtml(res.hata)}</div>`;
        notEl.textContent = `[YAŞ / TARİH KONTROL UYARISI]\n${res.hata}`;
        return;
      }
      if (res.durum === 'veri-bekleniyor') {
        kart.innerHTML =
          '<div class="sonuc-kutu"><strong>Veri Bekleniyor:</strong> Olay tarihindeki yaşı (ör. <code>13,5</code>) veya geçici takvim farkını (<code>GG.AA.YYYY</code>) giriniz.</div>';
        notEl.textContent = res.adliKanaatTaslagi;
        return;
      }

      const kirmiziBayrak = Boolean($('#adli-sir-eksik')?.checked || $('#adli-eski-rapor')?.checked);
      const seviye = kirmiziBayrak ? 'seviye-kirmizi' : res.raporSorusuGerekli ? 'seviye-sari' : 'seviye-yesil';
      const yasBilgi = `${res.yasSonucu.tamYil} yıl ${res.yasSonucu.tamAy} ay${res.yasSonucu.tamGun ? ` ${res.yasSonucu.tamGun} gün` : ''}`;
      const uyarilarHtml = res.yargitayUyarilari.length
        ? '<ul>' + res.yargitayUyarilari.map((u) => `<li>${escHtml(u)}</li>`).join('') + '</ul>'
        : '';

      kart.innerHTML = `<div class="sonuc-kutu ${seviye}">
        <p><strong>Hesaplanan Olay Yaşı (yalnızca RAM'de):</strong> ${escHtml(yasBilgi)} · <strong>Uygulanacak Yasal Madde:</strong> ${escHtml(res.tckMaddesi)}</p>
        <p><strong>Klinik-Adli Değerlendirme Çerçevesi:</strong> ${escHtml(res.kusurYetenegi)}</p>
        ${uyarilarHtml}
      </div>`;
      notEl.textContent = res.adliKanaatTaslagi;
    }

    for (const sel of ['#adli-yas', '#adli-ay']) {
      $(sel)?.addEventListener('input', () => {
        if (($(sel)?.value || '').trim()) {
          if ($('#adli-dogum-tarihi')) $('#adli-dogum-tarihi').value = '';
          if ($('#adli-olay-tarihi')) $('#adli-olay-tarihi').value = '';
        }
        guncelleAdli();
      });
    }
    for (const sel of ['#adli-dogum-tarihi', '#adli-olay-tarihi']) {
      $(sel)?.addEventListener('input', () => {
        if (($(sel)?.value || '').trim()) {
          if ($('#adli-yas')) $('#adli-yas').value = '';
          if ($('#adli-ay')) $('#adli-ay').value = '';
        }
        guncelleAdli();
      });
    }
    for (const sel of ['#adli-algilama', '#adli-yonlendirme']) {
      $(sel)?.addEventListener('change', guncelleAdli);
    }
    for (const cb of [
      $('#adli-sagir-dilsiz'),
      $('#adli-tck32'),
      $('#adli-ergin-evlenme'),
      $('#adli-sir-eksik'),
      $('#adli-eski-rapor'),
      $('#adli-istismar-kuskusu'),
      ...all('[data-ckk-tedbir]'),
    ]) {
      cb?.addEventListener('change', guncelleAdli);
    }
    $('#adli-kopyala')?.addEventListener('click', () =>
      panoyaKopyala($('#adli-not-cikti'), $('#adli-kopya-durum'))
    );
    $('#adli-sifirla')?.addEventListener('click', () => {
      for (const sel of ['#adli-yas', '#adli-ay', '#adli-dogum-tarihi', '#adli-olay-tarihi']) {
        if ($(sel)) $(sel).value = '';
      }
      for (const sel of ['#adli-algilama', '#adli-yonlendirme']) {
        if ($(sel)) $(sel).value = 'belirsiz';
      }
      for (const cb of [
        $('#adli-sagir-dilsiz'),
        $('#adli-tck32'),
        $('#adli-ergin-evlenme'),
        $('#adli-sir-eksik'),
        $('#adli-eski-rapor'),
        $('#adli-istismar-kuskusu'),
        ...all('[data-ckk-tedbir]'),
      ]) {
        if (cb) cb.checked = false;
      }
      if ($('#adli-kopya-durum')) $('#adli-kopya-durum').textContent = '';
      guncelleAdli();
    });
    guncelleAdli();

    // MODÜL 4: 18 YAŞ ERİŞKİN GEÇİŞ & BALTHAZARD DOM BAĞLAMASI
    function guncelleGecis() {
      const res = hesaplaBalthazardVeGecis({
        yasMetin: $('#gecis-yas')?.value || '',
        oranlarMetin: $('#gecis-oranlar')?.value || '',
        tamBagimli: Boolean($('#gecis-tam-bagimli')?.checked),
        ozbakimKararKapasitesi: $('#gecis-ehliyet')?.value || 'belirsiz',
      });

      const kart = $('#gecis-sonuc-kart');
      const notEl = $('#gecis-not-cikti');
      if (!kart || !notEl) return;

      if (!res.gecerli) {
        kart.innerHTML = `<div class="sonuc-kutu seviye-sari"><strong>Girdi Kontrol Uyarısı:</strong> ${escHtml(res.hata)}</div>`;
        notEl.textContent = `[GİRDİ KONTROL UYARISI]\n${res.hata}`;
        return;
      }
      if (res.durum === 'veri-bekleniyor') {
        kart.innerHTML =
          '<div class="sonuc-kutu"><strong>Veri Bekleniyor:</strong> Gencin yaşını (ör. <code>17,8</code>) ve/veya tahmini erişkin branş engel oranlarını (ör. <code>50, 40</code>) giriniz.</div>';
        notEl.textContent = res.gecisNotu;
        return;
      }

      const seviye =
        res.gecisEvresi === 'aktif-pencere-3ay'
          ? 'seviye-sari'
          : res.birlesikOran !== null && res.birlesikOran < 40
            ? 'seviye-sari'
            : 'seviye-yesil';
      const oranSatiri =
        res.birlesikOran !== null
          ? `<p><strong>Erişkin Balthazard Birleşik Engel Oranı:</strong> <strong>%${res.birlesikOran}</strong> · Evde Bakım (≥%50 + Tam Bağımlı): <strong>${res.evdeBakimUygun ? 'Uygun' : 'Koşul sağlanmadı'}</strong> · ÖTV İstisnası (≥%90): <strong>${res.otvIstisnasiUygun ? 'Uygun' : 'Eşik altı'}</strong></p>`
          : '';
      const adimHtml = res.adimlar.length
        ? '<ul>' + res.adimlar.map((a) => `<li>${escHtml(a)}</li>`).join('') + '</ul>'
        : '';

      kart.innerHTML = `<div class="sonuc-kutu ${seviye}">
        <p><strong>Geçiş Takvimi:</strong> ${
          res.gecisEvresi === 'aktif-pencere-3ay'
            ? 'AKTİF BAŞVURU PENCERESİ (18 yaşa &lt;3 ay kaldı — ÇÖZGER Madde 11/6 uyarınca erişkin kurula şimdiden başvurulabilir!)'
            : res.gecisEvresi === 'eriskin-donem'
              ? '18 yaş dolmuş (Erişkin Engellilik Yönetmeliği rejimi)'
              : res.gecisEvresi === 'hazirlik'
                ? 'Hazırlık evresi (&lt;17 yaş 9 ay; devir epikrizi ve psikometrik arşiv hazırlığı)'
                : 'Yaş girilmedi'
        }</p>
        ${oranSatiri}
        ${adimHtml}
        <p>${escHtml(res.ehliyetOnerisi)}</p>
      </div>`;
      notEl.textContent = res.gecisNotu;
    }

    for (const sel of ['#gecis-yas', '#gecis-oranlar']) {
      $(sel)?.addEventListener('input', guncelleGecis);
    }
    $('#gecis-tam-bagimli')?.addEventListener('change', guncelleGecis);
    $('#gecis-ehliyet')?.addEventListener('change', guncelleGecis);
    $('#gecis-kopyala')?.addEventListener('click', () =>
      panoyaKopyala($('#gecis-not-cikti'), $('#gecis-kopya-durum'))
    );
    $('#gecis-sifirla')?.addEventListener('click', () => {
      if ($('#gecis-yas')) $('#gecis-yas').value = '';
      if ($('#gecis-oranlar')) $('#gecis-oranlar').value = '';
      if ($('#gecis-tam-bagimli')) $('#gecis-tam-bagimli').checked = false;
      if ($('#gecis-ehliyet')) $('#gecis-ehliyet').value = 'belirsiz';
      if ($('#gecis-kopya-durum')) $('#gecis-kopya-durum').textContent = '';
      guncelleGecis();
    });
    guncelleGecis();

    // PUSULA (6 SENARYO)
    const pusulaEl = $('#pusula-listesi');
    if (pusulaEl) {
      pusulaEl.innerHTML = PUSULA_SENARYOLARI_6.map(
        (p, idx) =>
          `<button type="button" class="kart" data-go="${escHtml(p.hedef)}">
            <span class="kart-no">0${idx + 1}</span>
            <span class="kart-govde">
              <span class="kart-baslik">${escHtml(p.baslik)}</span>
              <span class="kart-slogan">${escHtml(p.ozet)}</span>
            </span>
          </button>`
      ).join('');
      for (const b of Array.from(pusulaEl.querySelectorAll('[data-go]'))) {
        b.addEventListener('click', () => git(b.getAttribute('data-go')));
      }
    }

    // 12 VAKA SINAVI (Sıfır localStorage kaydı)
    const vakaEl = $('#vaka-listesi');
    const skorEl = $('#test-skor');
    const yanitlar = new Map();

    function cizVakalar(odakVakaId = null, odakSecenekIdx = null) {
      if (!vakaEl) return;
      const HARF = ['A', 'B', 'C', 'D'];
      vakaEl.innerHTML = VAKA_SORULARI_12.map((v, idx) => {
        const secilen = yanitlar.has(v.id) ? yanitlar.get(v.id) : null;
        const seceneklerHtml = v.secenekler
          .map((s, sIdx) => {
            let sinif = 'vaka-secenek';
            if (secilen !== null) {
              if (sIdx === v.dogru) sinif += ' dogru';
              else if (sIdx === secilen) sinif += ' yanlis';
            }
            const basili = secilen === sIdx ? 'true' : 'false';
            return `<button type="button" class="${sinif}" aria-pressed="${basili}" data-vaka="${escHtml(v.id)}" data-secenek="${sIdx}"><strong>${HARF[sIdx]})</strong> ${escHtml(s)}</button>`;
          })
          .join('');
        const aciklamaHtml =
          secilen !== null
            ? `<div class="vaka-aciklama"><strong>${secilen === v.dogru ? 'Doğru.' : 'Yanlış.'}</strong> ${escHtml(v.aciklama)} · <a href="https://doi.org/${escHtml(v.doi)}" target="_blank" rel="noopener noreferrer">DOI: ${escHtml(v.doi)}</a></div>`
            : '';
        return `<article class="vaka-kart">
          <p class="ust-etiket">Vaka ${idx + 1} / 12 · ${escHtml(v.modul)}</p>
          <p><strong>${escHtml(v.soru)}</strong></p>
          <div class="vaka-secenekler">${seceneklerHtml}</div>
          ${aciklamaHtml}
        </article>`;
      }).join('');

      let dogruSayisi = 0;
      for (const v of VAKA_SORULARI_12) {
        if (yanitlar.get(v.id) === v.dogru) dogruSayisi += 1;
      }
      if (skorEl) skorEl.textContent = `Skor: ${dogruSayisi} / ${VAKA_SORULARI_12.length}`;

      for (const btn of Array.from(vakaEl.querySelectorAll('[data-secenek]'))) {
        btn.addEventListener('click', () => {
          const vId = btn.getAttribute('data-vaka');
          const sIdx = Number(btn.getAttribute('data-secenek'));
          yanitlar.set(vId, sIdx);
          cizVakalar(vId, sIdx);
        });
      }

      if (odakVakaId !== null && odakSecenekIdx !== null) {
        const hedefBtn = Array.from(vakaEl.querySelectorAll('[data-secenek]')).find(
          (b) => b.getAttribute('data-vaka') === String(odakVakaId) && b.getAttribute('data-secenek') === String(odakSecenekIdx)
        );
        if (hedefBtn && typeof hedefBtn.focus === 'function') {
          hedefBtn.focus();
        }
      }
    }
    cizVakalar();
    $('#test-sifirla')?.addEventListener('click', () => {
      yanitlar.clear();
      cizVakalar();
    });

    // 25 DOI KAYNAKÇA
    const kaynakcaEl = $('#kaynakca-listesi');
    if (kaynakcaEl) {
      kaynakcaEl.innerHTML = KAYNAKCA_25.map(
        (k) =>
          `<li>${escHtml(k.atif)} <a href="https://doi.org/${escHtml(k.doi)}" target="_blank" rel="noopener noreferrer">https://doi.org/${escHtml(k.doi)}</a></li>`
      ).join('');
    }

    uygulaRota();

    // Çevrimdışı PWA Service Worker kaydı
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof location !== 'undefined' && /^https?:$/i.test(location.protocol || '')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  globalThis.CRSMevzuat = {
    COZGER_DUZEYLERI_8,
    EK1_ONERILER_10,
    COZGER_SABLONLAR_10,
    BEP_UYARLAMALARI_10,
    CKK_TEDBIRLERI_5,
    PUSULA_SENARYOLARI_6,
    KAYNAKCA_25,
    VAKA_SORULARI_12,
    parseKlinikSayi,
    parseTakvimTarihi,
    hesaplaOlayYasi,
    degerlendirCozgerKurul,
    degerlendirRamBepSinav,
    degerlendirAdliCrs,
    hesaplaBalthazardVeGecis,
    initDom,
  };

  if (typeof document !== 'undefined') {
    initDom();
  }
})();
