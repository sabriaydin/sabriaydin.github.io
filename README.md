# Sabri Aydın

Teknoloji ve kodlama üzerine kişisel blog. GitHub Pages üzerinde çalışır; yazı eklemek için tek yapman gereken `posts` klasörüne bir `.html` dosyası yüklemektir. Liste, arama, sitemap ve RSS otomatik güncellenir.

## Yayınlama (bir kez yapılır)
1. GitHub'da yeni depo aç ve bu klasörün **tüm içeriğini** yükle. Gizli klasör `.github` ve `.nojekyll` dosyası da dahil olmalı (web arayüzünde "Upload files" ile klasörü sürükle; `.github` görünmüyorsa Dosya Gezgini'nde gizli dosyaları göster).
2. **Settings > Pages > Build and deployment > Source** bölümünden **GitHub Actions** seç.
3. **Actions** sekmesinde "Siteyi yayınla" çalışmasının yeşil olmasını bekle. Site adresi Settings > Pages'te görünür.

Bundan sonra `main` dalına her dosya yüklediğinde site kendini yeniler (yaklaşık 1 dakika).

## Yeni yazı ekleme
1. `posts/_sablon.html` dosyasını kopyala, adını yazıya uygun yap (küçük harf, rakam ve tire: `yeni-yazi.html`).
2. Dosyanın üstündeki **DÜZENLE** bölümünü doldur:
   - `<title>`: yazının başlığı
   - `description`: ana sayfada ve aramada görünen kısa özet
   - `kategori`: `assets/js/site.js` içindeki kısa ad (şu an `windows`, `windowsos`, `html`, `htmlaraclari`, `linux`, `linuxos`, `linuxgelismis`, `batch`, `batchornek`, `sistemaraclari`, `medya`, `ofis`, `guvenlik`, `gelistirici`, `eklentiler`, `araclar`)
   - `tarih`: `YIL-AY-GÜN` (örn. `2026-10-13`); aynı gün birden fazla yazı varsa sıralama için saat de eklenebilir (örn. `2026-10-13 14:30`)
   - `sabit` (isteğe bağlı): yazıyı listede başa sabitler; `kategori` (kategori/grup sayfasında), `ana` (ana sayfada) veya `hepsi`. Arama sırasında uygulanmaz
3. "İçerik buraya gelecek" satırını sil, yazını `<div class="body">` içine yaz.
4. Dosyayı `posts` klasörüne yükle. **Başka hiçbir yere bir şey eklemen gerekmez.**

Yazı hazır olana kadar dosya adını `_` ile başlat (`_taslak.html`); bu dosyalar listeye girmez ve yayınlanmaz. Yazıyı silmek için dosyayı sil. Eksik veya hatalı bilgi varsa ilgili yazı listeye eklenmez ve Actions sayfasında uyarı olarak nedeni görünür.

Yazılar en yeniden eskiye doğru sıralanır: önce tarihe ve varsa saate, aynı anda yazılanlarda dosya adına göre (büyük numara önce). Saat yazılmamış yazılar o günün en üstünde görünür. Ana sayfada yazılar 7'şerli sayfalara bölünür (Önceki/Sonraki düğmeleri ve sayfa numaraları); ayrıca **Kategoriler** menüsü ve arama ile de ulaşılır. Sayfa başına yazı sayısı `assets/js/app.js` içindeki `PER` değerindedir.

## Araç (etkileşimli) yazısı ekleme
Hesaplayıcı, oluşturucu gibi çalışan araçlar da yazı olarak eklenir. Örnekler `posts/html-arac-*.html` dosyalarındadır:
1. Yazıyı normal şekilde hazırla (şablonu kopyala, bilgileri doldur).
2. Gövdeye `<div class="arac"> ... </div>` içinde araç arayüzünü, hemen ardına kendi `<script>` kodunu yaz. Hazır stiller (`satir`, `kod`, `dugmeler`, `palet`, `onizle`) `style.css` içinde bulunur.
3. Kopyalama ve indirme için yazının sonuna `<script src="../assets/js/arac.js"></script>` ekle; `data-kopyala="kutuId"` özellikli düğmeler o kutunun içeriğini kopyalar, `Arac.indir(metin, 'ad.html')` dosya indirir.

## Yazı içinde kullanabileceklerin
```html
<p>Paragraf, <b>kalın</b>, <i>italik</i>, <code>satır içi kod</code> ve <a href="https://ornek.com">bağlantı</a>.</p>
<h2>Ara başlık</h2>
<h3>Alt başlık</h3>
<ul><li>Madde</li></ul>
<ol><li>Sıralı madde</li></ol>
<blockquote>Alıntı veya not</blockquote>
<pre>Çok satırlı kod bloğu</pre>
<figure><img src="../assets/img/gorsel.jpg" alt="Görselin açıklaması"><figcaption>Görsel altı yazısı</figcaption></figure>
<div class="video"><iframe src="https://www.youtube.com/embed/VIDEO_KODU" title="Video başlığı" allowfullscreen></iframe></div>
<table><thead><tr><th>Başlık</th></tr></thead><tbody><tr><td>Hücre</td></tr></tbody></table>
```
Kod bloğu içinde `<` ve `>` karakterlerini `&lt;` ve `&gt;` olarak yaz. Görselleri `assets/img/` klasörüne yükle.

## Site ayarları
`assets/js/site.js` dosyasından değiştirilir:
- `name`, `description`, `about`: site adı, özet ve footer metni
- `categories`: kategoriler (`kısa-ad: 'Görünen Ad'`). Menü, filtre ve arama bundan beslenir. Yeni kategori eklemek için buraya bir satır ekle, yazılarda `kategori` olarak kısa adı kullan.
- `groups`: menüdeki alt kategori grupları (Kategoriler > Grup > Kategori). Her grup `{ key: 'linux', name: 'Linux', items: ['linux', 'linuxos', 'linuxgelismis'] }` biçimindedir; `items` içine `categories` kısa adları yazılır. Gruplar iç içe yazılabilir: üst grubun `items` listesine kategori yerine başka bir grup nesnesi konur (şu an İşletim Sistemleri > Windows/Linux ve Kodlama > HTML/Batch böyledir). Grup adına tıklayınca gruptaki tüm yazılar listelenir (`?grup=linux`). Hiçbir gruba girmeyen kategori menüde tek başına görünür. Yeni alt kategori için önce `categories`'e satır ekle, sonra ilgili grubun `items` listesine ekle.
- `menus`: ana menüde Kategoriler'in yanında görünen ek menüler. `{ name: 'Araçlar', link: 'araclar' }` biçimi açılır liste olmadan doğrudan o kategoriye giden tek bir bağlantı yapar. Açılır menü örneği: örn. `{ name: 'Programlar', items: ['eklentiler'] }`. Bu menüdeki kategoriler Kategoriler içinde tekrar gösterilmez. Öğe `{ name: 'Proje', url: 'https://...' }` biçiminde yazılırsa kategori değil, doğrudan o adrese giden bir bağlantı olur. Öğe `{ name: 'Oyunlar', items: [{ name, url }] }` biçiminde yazılırsa o başlık altında sağa açılan bir bağlantı listesi olur (Projeler menüsü böyledir). Öğe `{ key: 'ucretsiz', name: 'Ücretsiz Programlar', items: [...] }` biçiminde yazılırsa kendi alt kategorileri olan sağa açılan bir grup olur.
- `colors`: kategori vurgu renkleri (`kısa-ad: ['#koyu', '#açık']`). Ana sayfa listesindeki kategori adının ve başlık altı çizgisinin rengi ile yazı şablonu (`sablon.js`) bunu kullanır. Yeni kategori eklerken buraya da bir satır ekle
- `seri`: ders serisi olan kategoriler. Bu kategorilerde yazı altındaki "Önceki ders / Sonraki ders" bağlantıları dosya adındaki numarayı izler (`egitim-14-...` → `egitim-15-...`)
- `vitrin`: ana sayfanın ilk sayfasında (arama/kategori seçili değilken) görünen karşılama alanı. `baslik` karşılama başlığıdır (`\n` satır kırar); üstünde yazı ve araç sayıları otomatik gösterilir
- `links`: footer bağlantıları (footer sade tek satırdır: logo, `about` metni ve bu bağlantılar; altında telif satırı)
- `analyticsToken`: Cloudflare Web Analytics site token'ı. dash.cloudflare.com > Analytics & Logs > Web Analytics'ten bir site eklenip token kopyalanır, buraya yapıştırılır. Boş bırakılırsa analiz betiği hiç yüklenmez

## Ortak üst/alt bölüm (kalip/)
Her yazıda `<!--kalip:head-->` … `<!--/kalip:head-->`, `<!--kalip:ust-->` … `<!--/kalip:ust-->` ve `<!--kalip:alt-->` … `<!--/kalip:alt-->` blokları bulunur. Bu bloklar `kalip/` klasöründeki ortak parçaların (yazı sayfasının ortak `<head>` satırları, üst çubuk ve alt bilgi) kopyasıdır. Böylece yazılar derleme adımı olmadan da, yani dosya doğrudan açıldığında veya Pages "Deploy from a branch" ile yayınlandığında da stil ve betiklerle birlikte görünür.
- Ortak bir şeyi (stil dosyası, betik, yazı tipi, meta etiketi) değiştirmek için yalnızca `kalip/yazi-ust.html` düzenlenir. Ardından `node scripts/kalip-guncelle.mjs` bir kez çalıştırılır ve tüm yazılardaki bloklar yenilenir. Yayın sırasında `build.mjs` blokları zaten `kalip/` içeriğiyle yeniler; komut çalıştırılmasa bile yayınlanan site güncel olur.
- Blokların içi elle düzenlenmez; değişiklik bir sonraki güncellemede silinir.
- Yeni yazıda blok yerine tek başına `<!--kalip:head-->` gibi bir işaret de yazılabilir; `kalip-guncelle.mjs` ve `build.mjs` bunu da doldurur. `posts/_sablon.html` dolu bloklarla gelir; kopyalamak yeterlidir.
- Yazıya özel ek stil gerekiyorsa (ör. Linux yazılarındaki `linux.css`) o satır yazının `<head>` kısmında, bloğun dışında kalır.
- **Önemli:** Sitemap, RSS, paylaşım etiketleri ve önbellek yenileme yalnızca GitHub Actions ile yayınlanırken üretilir. Bu yüzden Settings > Pages > Source ayarının **GitHub Actions** olması gerekir. Ayar "Deploy from a branch" ise depo olduğu gibi yayınlanır ve bunlar çalışmaz.

## Yayın sırasında otomatik yapılanlar
- **Yazı tipleri sistemden gelir:** tema (A+ "geniş hatlı terminal") Inter / Segoe UI ve JetBrains Mono / Cascadia Code / Consolas yığınlarını kullanır; dışarıdan yazı tipi indirilmez. Eski `assets/fonts/` ve `assets/css/fonts.css` dosyaları yalnızca yedek olarak durur.
- **CSS/JS küçültülür:** `assets/` altındaki dosyalar yayın klasöründe küçültülür; kaynak dosyalar olduğu gibi kalır. İş akışı `esbuild`'i kendisi kurar.
- **Paylaşım görseli:** Her yazı kendi kategorisinin görselini (`assets/img/og/<kategori>.png`) kullanır; yeni kategori eklerseniz bu klasöre aynı adla 1200x630 bir görsel koyun, yoksa `og.png` kullanılır.
- **Görseller ve yapısal veri:** Yazı görselleri gecikmeli yüklenir (`loading="lazy"`). Yazılara BreadcrumbList (konum yolu) yapısal verisi eklenir.

## Kalite denetimi
`node scripts/build.mjs --deploy _site --base https://...` ardından `node scripts/denetle.mjs _site`: kırık bağlantı ve görsel, eksik veya yinelenen başlık/özet, h1 sayısı, kırık içindekiler bağlantısı, alt metni olmayan görsel gibi sorunları listeler. GitHub Actions bunu her yayında çalıştırır; sonuç Actions sayfasında görünür ve yayını durdurmaz.

Node.js kurulu değilse `powershell -ExecutionPolicy Bypass -File scripts\denetle.ps1` derleme yapmadan depodaki HTML dosyalarını tarar. Kırık iç bağlantı ve eksik dosya, kırık çapa, yinelenen id, `noopener` olmadan `target="_blank"`, `http://` bağlantı, alt'sız görsel; yazılarda eksik kalıp/özet/kategori, kapanmayan etiket ve birden fazla h1; `tarih` biçimi, gelecek tarih ve aynı kategoride aynı güne düşen birden fazla yazı; `posts/index.js` ile dosyaların uyumu. Her türden ilk 25 kaydı gösterir, hepsi için `-Tum` eklenir. Sorun yoksa "Sorun bulunmadı." yazar.

## Proje ve program sayfaları (projeler/)
- Her proje kendi klasöründe, kendi tasarımıyla durur (`projeler/programlar/`, `projeler/diger/`). Menüde görünmesi için `assets/js/site.js` içindeki `menus` > `Projeler` bölümüne bir satır eklenir.
- Yeni proje sayfasında bulunması gerekenler: `<title>`, `description`, sayfada tek bir `<h1>`, `favicon` dosyaları ve "Bloga dön" bağlantısı. Eksikler `scripts/denetle.mjs` çıktısında görünür.
- Yeni sayfanın canonical ve paylaşım etiketlerini alması için adresi `scripts/build.mjs` içindeki `EXTRA` listesine ekleyin.
- İndirilecek dosyalar (`.rar` gibi) depoyu büyütür; GitHub Pages sitesi için toplam boyut 1 GB'ı aşmamalıdır. Çok büyüyen dosyalar GitHub Releases'e taşınıp sayfadaki bağlantı oraya verilebilir.

## Klasör yapısı
- `index.html`: ana sayfa
- `araclar/html-editor/`: Online HTML Editörü; blog şablonundan bağımsız, tam sayfa tek başına çalışan araç (`index.html`, `editor.css`, `editor.js`, `templates.js`)
- `kalip/`: yazı sayfalarının ortak üst ve alt parçaları
- `scripts/`: `build.mjs` (yayın paketi), `denetle.mjs` (kalite denetimi), `denetle.ps1` (Node gerektirmeyen kaynak denetimi; bkz. Kalite denetimi), `liste-guncelle.ps1` (Node gerektirmeden `posts/index.js` yazı listesini yeniden üretir), `check-links.mjs` (dış bağlantı kontrolü), `kalip-guncelle.mjs` (kalip/ değişince yazılardaki ortak blokları yeniler), `gorseller.ps1` (favicon ve paylaşım görsellerini yeniden çizer; Node gerekmez, Windows PowerShell ile çalışır: `powershell -ExecutionPolicy Bypass -File scripts\gorseller.ps1`), `sadelestir.mjs` (tek seferlik dönüştürme, yeniden çalıştırmak gerekmez)
- `posts/`: her yazı kendi `.html` dosyasında; `posts/index.js` otomatik üretilir, elle düzenlenmez
- `posts/_sablon.html`: yeni yazı şablonu (yayınlanmaz)
- `404.html`: bulunamadı sayfası
- `yonlendir.html`: harici bağlantı yönlendirme sayfası (uyarılar, açık adres, 10 saniye geri sayım; `assets/js/yonlendir.js`, `assets/css/yonlendir.css`). Sitedeki tüm dış bağlantılar `app.js` ile buraya yönlendirilir; bir bağlantının doğrudan açılması için `data-direct` özelliği eklenir
- `hakkinda.html`: hakkında, iletişim ve gizlilik sayfası (footer'dan bağlanır; sitemap'e eklenir)
- `assets/js/linux-secici.js` ve `assets/css/linux-secici.css`: Linux dağıtım kategorilerinde (veya Linux grubunda) içerik alanını daraltmadan sağda sabit duran "Sana uygun Linux'u bul" filtreleme paneli (geniş ekranda (1760px ve üstü) içeriğin yanında açık, dar ekranda sağ kenardaki "Linux seçici" sekmesiyle açılır). Yeni bir dağıtım yazısı eklenince `linux-secici.js` başındaki `LDB` tablosuna da (zorluk, amaç, masaüstü, yayın modeli, taban) bir satır eklenmelidir; eklenmezse yazı filtre açıkken görünmez
- `assets/js/sablon.js` ve `assets/css/sablon.css`: tüm kategoriler için ortak yazı şablonu. Sitenin teması kullanılır (koyu sayfa, açık kâğıt içerik kartı, sağda "Bu yazıda" paneli, üstte başlık alanı); kategoriler yalnızca vurgu rengi ve rozetle ayrışır. Yazı dosyalarının içeriğine dokunulmaz ve `kategori` değerine göre şablon otomatik uygulanır. Vurgu renkleri `site.js` içindeki `colors` ayarından gelir (`sablon.js` başındaki `PAL` yalnızca yedektir); yazının kendi `--a`/`--b` değeri varsa o kullanılır. Yeni kategori için `colors` ayarına bir satır eklenmesi yeterlidir
- `assets/css/linux.css`: Linux dağıtım yazılarının terminal temalı özel tasarımı (terminal başlığı, özellik kartları, zorluk göstergesi); yazılarda `lx-hero` ve `lx-spec` blokları kullanılır
- `assets/`: stil (`css`), kod (`js`; `arac.js` araç yazılarının ortak yardımcılarıdır), simge ve görseller (`img`)
- `scripts/build.mjs`: yazıları tarar, liste/sitemap/RSS/paylaşım etiketlerini üretir; CSS/JS ve `posts/index.js` bağlantılarına önbellek sürümü (`?v=...`) ekler
- `scripts/check-links.mjs`: sitedeki tüm dış bağlantıları kontrol eder, kırık olanları listeler
- `.github/workflows/yayinla.yml`: her yüklemede build'i çalıştırıp siteyi yayınlar
- `.github/workflows/link-kontrolu.yml`: dış bağlantıları haftalık kontrol eder, kırık bağlantı bulunursa Actions sekmesinde uyarı verir (elle de çalıştırılabilir)

## Bilgisayarında önizleme
`index.html` dosyasını tarayıcıda açabilirsin. Yeni yazıyı listede görmek için bir kez `node scripts/build.mjs` çalıştırman gerekir (Node.js kuruluysa). Node yoksa aynı listeyi `powershell -ExecutionPolicy Bypass -File scripts\liste-guncelle.ps1` üretir. Yazı sayfasının kendisi build'siz de açılır. Online sitede bu işi GitHub otomatik yapar.

## Neler hazır
- Yeni yazı algılama: tek dosya yükle, liste, sitemap, RSS ve arama güncellensin
- Ana sayfada sayfalama: 7'şerli sayfalar, Önceki/Sonraki düğmeleri, sayfa numaraları; kategori ve arama sonuçlarında da çalışır
- Arama motoru ve sosyal medya paylaşımı için canonical, Open Graph, Twitter ve `BlogPosting` verisi; `sitemap.xml` (yazılar, araç, proje ve hakkında sayfası dahil), `feed.xml`, `robots.txt`
- Sitede arama (üst çubuktaki kutu): yazarken "Bunu mu arıyorsunuz?" listesinde en uygun 6 yazı, Enter ile tüm sonuçlar; başlık, özet ve yazı metni; Türkçe karakterlerden bağımsız (zeka = zekâ); birden çok kelime sırası önemli olmadan aranır, sonuçlar uygunluğa göre sıralanır; yayınlanmış sitede yazı metinleri tek dosyadan (`posts/arama.json`) yüklenir; ok tuşlarıyla gezinme; masaüstünde `/` tuşu arama kutusuna odaklanır
- Ana sayfa vitrini: yazı/araç sayılarıyla sade karşılama başlığı, hemen altında son yazılar listesi; son 21 günde yayımlanan yazılarda "Yeni" rozeti
- Klavye ve ekran okuyucu desteği (içeriğe geç bağlantısı, açılır menü, odak göstergesi)
- Yazı sayfalarında okuma çubuğu, önceki/sonraki yazı, benzer yazılar, bağlantıyı kopyalama, yazdırma düzeni
- Telefon, tablet ve masaüstü uyumlu görünüm
- Performans: Steam mağaza önizlemeleri gecikmeli yüklenir (`loading="lazy"`), ortak CSS/JS dosyaları değiştiğinde tarayıcı önbelleği otomatik tazelenir
- İsteğe bağlı Cloudflare Web Analytics desteği (`analyticsToken` boşsa devre dışı)
- Haftalık otomatik kırık bağlantı kontrolü (`.github/workflows/link-kontrolu.yml`)
