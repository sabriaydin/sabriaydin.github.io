# posts/index.js (yazı listesi) dosyasını posts/*.html dosyalarından yeniden üretir.
# Node.js gerekmez; scripts/build.mjs'nin yazı listesi bölümüyle aynı çıktıyı verir.
# Yeni yazı ekledikten, bir yazının başlığını/özetini/tarihini değiştirdikten sonra
# yerel önizlemede listeyi güncellemek için çalıştırın:
#   powershell -ExecutionPolicy Bypass -File scripts\liste-guncelle.ps1
# Yayında GitHub Actions bu dosyayı build.mjs ile zaten yeniden üretir.
param([string]$Root = (Split-Path -Parent $PSScriptRoot))
$Root = (Resolve-Path $Root).Path.TrimEnd('\')
$e = New-Object Text.UTF8Encoding($false)

$site = [IO.File]::ReadAllText((Join-Path $Root 'assets\js\site.js'), $e)
$siteAdi = [regex]::Match($site, "name:\s*'([^']*)'").Groups[1].Value
$kategoriler = @{}
[regex]::Matches([regex]::Match($site, 'categories:\s*\{([\s\S]*?)\}').Groups[1].Value, "(\w+):\s*'([^']+)'") | ForEach-Object { $kategoriler[$_.Groups[1].Value] = $true }

function Coz([string]$s) {
  $s.Replace('&quot;', '"') -replace '&#0?39;|&#x27;|&apos;', "'" -replace '&lt;', '<' -replace '&gt;', '>' -replace '&amp;', '&'
}
function MetaOku([string]$html, [string]$ad) {
  $m = [regex]::Match($html, "<meta\s+name=""$ad""\s+content=""([^""]*)""", 'IgnoreCase')
  if ($m.Success) { (Coz $m.Groups[1].Value).Trim() } else { '' }
}
function Q([string]$s) { "'" + $s.Replace('\', '\\').Replace("'", "\'") + "'" }

$yazilar = New-Object System.Collections.Generic.List[object]
$uyari = 0
$dosyalar = Get-ChildItem (Join-Path $Root 'posts') -Filter *.html -File | Where-Object { -not $_.Name.StartsWith('_') } | Sort-Object Name
foreach ($f in $dosyalar) {
  $id = $f.BaseName
  $html = [IO.File]::ReadAllText($f.FullName, $e)
  $t = [regex]::Match($html, '<title>([\s\S]*?)</title>')
  $baslik = if ($t.Success) { (Coz $t.Groups[1].Value).Trim() } else { '' }
  if ($siteAdi) { $baslik = ($baslik -replace ('\s*\|\s*' + [regex]::Escape($siteAdi) + '\s*$'), '').Trim() }
  $ozet = MetaOku $html 'description'
  $kat = MetaOku $html 'kategori'
  $tm = [regex]::Match((MetaOku $html 'tarih'), '^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?$')
  $tarih = if ($tm.Success) { $tm.Groups[1].Value } else { '' }
  $saat = if ($tm.Success) { $tm.Groups[2].Value } else { '' }
  $sabit = MetaOku $html 'sabit'; if (@('kategori', 'ana', 'hepsi') -notcontains $sabit) { $sabit = '' }

  $sorun = @()
  if ($id -cnotmatch '^[a-z0-9-]+$') { $sorun += 'dosya adı yalnızca küçük harf, rakam ve tire içermeli' }
  if (-not $baslik -or $baslik -eq 'Yazının başlığı') { $sorun += 'başlık (title) yazılmamış' }
  if (-not $ozet) { $sorun += 'özet (description) yazılmamış' }
  if (-not $kategoriler.ContainsKey($kat)) { $sorun += "kategori ""$kat"" assets/js/site.js içinde tanımlı değil" }
  $gecerli = $false; if ($tarih) { $d = [datetime]::MinValue; $gecerli = [datetime]::TryParseExact($tarih, 'yyyy-MM-dd', $null, 'None', [ref]$d) }
  if (-not $gecerli) { $sorun += 'tarih YIL-AY-GÜN biçiminde olmalı (örn. 2026-10-13 veya 2026-10-13 14:30)' }
  if ($sorun.Count) { Write-Warning "posts/$($f.Name) listeye eklenmedi: $($sorun -join '; ')"; $uyari++; continue }

  $saatAnahtar = if ($saat) { $saat } else { '23:59' }
  $yazilar.Add([pscustomobject]@{ id = $id; title = $baslik; cat = $kat; date = $tarih; time = $saat; pin = $sabit; excerpt = $ozet; key = "$tarih $saatAnahtar" })
}

# En yeni yazı üstte: önce tarih ve saat, aynı anda yazılanlarda dosya adı (büyük önce)
$sirali = [System.Linq.Enumerable]::ToList([object[]]$yazilar)
$sirali.Sort([Comparison[object]] { param($a, $b)
  $c = [string]::CompareOrdinal($b.key, $a.key); if ($c -ne 0) { return $c }
  return [string]::CompareOrdinal($b.id, $a.id) })

$satirlar = foreach ($p in $sirali) {
  $s = "  { id: $(Q $p.id), title: $(Q $p.title), cat: $(Q $p.cat), date: $(Q $p.date),"
  if ($p.time) { $s += " time: $(Q $p.time)," }
  if ($p.pin) { $s += " pin: $(Q $p.pin)," }
  $s + " excerpt: $(Q $p.excerpt) }"
}
$cikti = "// YAZI LİSTESİ: bu dosya otomatik üretilir, elle düzenlemeyin.`n" +
  "// Yazı eklemek veya silmek için posts klasöründeki .html dosyalarını değiştirmeniz yeterli.`n" +
  "window.POSTS = [`n" + ($satirlar -join ",`n") + "`n];`n"

$yol = Join-Path $Root 'posts\index.js'
$eski = if (Test-Path $yol) { [IO.File]::ReadAllText($yol, $e) } else { '' }
if ($eski -ceq $cikti) { "$($sirali.Count) yazı bulundu, posts/index.js zaten güncel." }
else { [IO.File]::WriteAllText($yol, $cikti, $e); "$($sirali.Count) yazı bulundu, posts/index.js yazıldı." }
if ($uyari) { exit 1 }
