// SİTE AYARLARI: metinleri, kategorileri ve bağlantıları buradan düzenle
window.SITE = {
  name: 'Sabri Aydın',
  description: 'Teknoloji ve kodlama üzerine kişisel blog.',

  // Footer'ın ilk sütunundaki metin
  about: 'Teknoloji ve kodlama üzerine notlar. Beğendiğim şeyleri burada paylaşıyorum.',

  // Kategoriler: 'kısa-ad': 'Menüde görünen ad'
  // Yazıdaki kategori satırında (kategori) soldaki kısa adı kullan. Yeni kategori için buraya bir satır ekle.
  // Listede en yeni yazı üstte görünür (sıralama yazının tarihine ve saatine göre yapılır).
  categories: {
    windows: 'Windows Rehber',
    windowsos: 'Windows Sürümleri',
    html: 'HTML Rehberi',
    htmlaraclari: 'HTML Uygulamaları',
    linux: 'Linux Rehber',
    linuxos: 'Linux Masaüstü Dağıtımları',
    linuxgelismis: 'Gelişmiş ve Özel Amaçlı Dağıtımlar',
    batch: 'Batch Rehberi',
    batchornek: 'Batch Uygulamaları',
    sistemaraclari: 'Sistem ve Bakım Araçları',
    medya: 'Medya Programları',
    ofis: 'Ofis ve Üretkenlik',
    guvenlik: 'Güvenlik ve Gizlilik',
    gelistirici: 'Geliştirici Araçları',
    eklentiler: 'Tarayıcı Eklentileri',
    araclar: 'Araçlar'
  },

  // Menüdeki alt kategori grupları: Kategoriler > Grup > Kategori
  // name: menüde görünen grup adı, key: adres için kısa ad, items: gruba giren kategorilerin kısa adları
  // Hiçbir gruba girmeyen kategoriler (ör. araclar) menüde tek başına görünür. Grupları silersen menü düz liste olur.
  groups: [
    { key: 'isletimsistemleri', name: 'İşletim Sistemleri', items: [
      { key: 'windows', name: 'Windows', items: ['windows', 'windowsos'] },
      { key: 'linux', name: 'Linux', items: ['linux', 'linuxos', 'linuxgelismis'] }
    ] },
    { key: 'kodlama', name: 'Kodlama', items: [
      { key: 'html', name: 'HTML', items: ['html', 'htmlaraclari'] },
      { key: 'batch', name: 'Batch', items: ['batch', 'batchornek'] }
    ] }
  ],

  // Ana menüde Kategoriler'in yanında görünen ek açılır menüler (Kategoriler içinde tekrar gösterilmez)
  // name: menüde görünen ad
  // link: açılır liste yerine doğrudan o kategoriye giden tek bir menü bağlantısı olur (örn. link: 'araclar').
  // items: sırayla gösterilir. Düz yazı ('eklentiler') tek kategoridir; { name, url } doğrudan bir bağlantıdır; { key, name, items } ise kendi alt kategorileri olan bir gruptur.
  // Menüler burada yazıldığı sırayla Kategoriler'in sağına dizilir.
  menus: [
    {
      name: 'Programlar',
      items: [
        { key: 'ucretsiz', name: 'Ücretsiz Programlar', items: ['sistemaraclari', 'medya', 'ofis', 'guvenlik', 'gelistirici'] },
        'eklentiler'
      ]
    },
    { name: 'Araçlar', link: 'araclar' },
    // Projeler: kategori değil, doğrudan bağlantılardan oluşan alt menüler. url alanına her projenin gerçek adresini yaz.
    {
      name: 'Projeler',
      items: [
        { name: 'Oyunlar', items: [
          { name: 'HungerMan', url: 'projeler/oyunlar/hungerman/' }
        ] },
        { name: 'Yazılımlarım', items: [
          { name: 'Parola Defteri', url: 'projeler/programlar/parola-defteri/' },
          { name: 'IPRadar', url: 'projeler/programlar/ip-radar/' }
        ] },
        { name: 'Diğer', items: [
          { name: 'GTA SA: Mod Paketi', url: 'projeler/diger/gtasa-50cleomodpaketi/' }
        ] }
      ]
    }
  ],

  // Kategori vurgu renkleri: [koyu ton, açık ton]. Ana sayfa kartları ve yazı şablonu (sablon.js) bunu kullanır.
  // Yeni kategori eklerken buraya da bir satır eklemek yeterlidir; yoksa sitenin kırmızısı kullanılır.
  colors: {
    windows: ['#0067c0', '#00a4ef'], windowsos: ['#1f4e8c', '#3d8bd9'], html: ['#e44d26', '#f0a04b'], htmlaraclari: ['#c0392b', '#ff7e5f'],
    linux: ['#e95420', '#f39c12'], linuxos: ['#e95420', '#f39c12'], linuxgelismis: ['#8e3a12', '#d9822b'], batch: ['#1e8449', '#58d68d'],
    batchornek: ['#0e6655', '#1abc9c'], sistemaraclari: ['#5b3fa0', '#9b6bd9'], medya: ['#c2185b', '#ff6f91'], ofis: ['#1565c0', '#42a5f5'],
    guvenlik: ['#b71c1c', '#ef5350'], gelistirici: ['#283593', '#7986cb'], eklentiler: ['#00838f', '#4dd0e1'], araclar: ['#c2410c', '#fb923c']
  },

  // Ana sayfa vitrini (yalnızca ilk sayfada, arama/kategori seçili değilken görünür)
  // konular: kutucuklar. grup: site.js > groups/menus içindeki grup kısa adı, cat: tek kategori. ikon: windows, linux, kod, terminal, kutu, eklenti, arac
  // araclar: "Öne çıkan araçlar" satırında gösterilecek yazıların dosya adları (.html olmadan)
  vitrin: {
    baslik: 'Bilgisayarın için\nnet cevaplar.',
    metin: 'Windows, Linux ve kodlama üzerine adım adım, denenmiş rehberler. Tarayıcıda çalışan ücretsiz araçlar ve yalnızca resmî indirme bağlantıları.',
    // aramalar: karşılama alanındaki "Sık arananlar" bağlantıları (sitede arama yapar)
    aramalar: ['format', 'winget', 'mavi ekran', 'chmod'],
    konular: [
      { name: 'Windows', grup: 'windows', ikon: 'windows', desc: 'Kurulum, sorun giderme ve sürümler' },
      { name: 'Linux', grup: 'linux', ikon: 'linux', desc: 'Terminal, komutlar ve dağıtımlar' },
      { name: 'HTML ve CSS', grup: 'html', ikon: 'kod', desc: 'Sıfırdan web sayfası yapımı' },
      { name: 'Batch', grup: 'batch', ikon: 'terminal', desc: 'Komut dosyalarıyla otomasyon' },
      { name: 'Ücretsiz Programlar', grup: 'ucretsiz', ikon: 'kutu', desc: 'Güvenilir, ücretsiz yazılımlar' },
      { name: 'Tarayıcı Eklentileri', cat: 'eklentiler', ikon: 'eklenti', desc: 'Gizlilik ve verimlilik eklentileri' },
      { name: 'Araçlar', cat: 'araclar', ikon: 'arac', desc: 'Tarayıcıda çalışan pratik araçlar' }
    ],
    araclar: ['arac-09-online-html-editoru', 'arac-24-komut-karsiliklari-rehberi', 'arac-20-ip-alt-ag-hesaplayici', 'arac-19-chmod-izin-hesaplayici', 'arac-21-cron-ifadesi-olusturucu', 'arac-01-guclu-parola-uretici', 'arac-07-qr-kod-olusturucu', 'arac-10-json-bicimlendirici-dogrulayici']
  },

  // Footer'ın son sütunundaki bağlantılar (istediğin kadar ekleyebilir veya silebilirsin)
  links: [
    { text: 'Tüm araçlar', url: 'index.html?cat=araclar' },
    { text: 'Online HTML Editörü', url: 'araclar/html-editor/' },
    { text: 'RSS akışı', url: 'feed.xml' },
    { text: 'Hakkında ve Gizlilik', url: 'hakkinda.html' }
  ],

  // Cloudflare Web Analytics: dash.cloudflare.com > Analytics > Web Analytics'ten sitenin
  // "Site token" değerini buraya yapıştır. Boş bırakılırsa hiçbir analiz betiği yüklenmez.
  analyticsToken: ''
};

// Cloudflare Web Analytics betiğini yükler (token boşsa hiçbir şey yapmaz).
// Bu dosya hem tarayıcıda hem de yayın sırasında (scripts/build.mjs) çalıştığı için
// document'in var olup olmadığı önce kontrol edilir.
if (typeof document !== 'undefined' && window.SITE.analyticsToken) {
  var cfScript = document.createElement('script');
  cfScript.defer = true;
  cfScript.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  cfScript.setAttribute('data-cf-beacon', JSON.stringify({ token: window.SITE.analyticsToken }));
  document.head.appendChild(cfScript);
}
