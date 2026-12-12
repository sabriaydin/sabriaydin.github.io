# Kaynak dosyalar için statik denetim (Node gerekmez, Windows PowerShell 5.1 ile çalışır).
# Derlenmiş _site yerine depodaki HTML dosyalarını doğrudan tarar:
#   - kırık iç bağlantı ve eksik dosya (href/src), kırık sayfa içi çapa (#...), yinelenen id
#   - target="_blank" olup rel="noopener" olmayan bağlantılar, http:// bağlantılar, alt'sız görseller
#   - yazılarda (posts/): kalıp bloğu, özet, kategori, açılıp kapanmayan etiketler, birden fazla h1, boş başlık/paragraf
#   - yayın tarihi: biçim (YYYY-MM-DD SS:DD), gelecek tarih, aynı kategoride aynı güne birden fazla yazı
#   - posts/index.js listesi ile posts/*.html dosyalarının uyumu
# Kullanım:
#   powershell -ExecutionPolicy Bypass -File scripts\denetle.ps1          (her türden ilk 25 kayıt)
#   powershell -ExecutionPolicy Bypass -File scripts\denetle.ps1 -Tum     (tüm kayıtlar)
# Sorun bulunursa çıkış kodu 1, bulunmazsa 0 olur.
param(
  [string]$Root = (Split-Path -Parent $PSScriptRoot),
  [switch]$Tum
)
$Root = (Resolve-Path $Root).Path.TrimEnd('\')
$e = New-Object Text.UTF8Encoding($false)
$R = [ordered]@{}
$Gunler = @{}
function Add-Kayit($k, $m) { if (-not $R.Contains($k)) { $R[$k] = New-Object System.Collections.Generic.List[string] }; $R[$k].Add($m) }

$files = Get-ChildItem $Root -Recurse -Include *.html -File | Where-Object { $_.FullName -notmatch '\\(node_modules|_site|\.git|kalip)\\' }
foreach ($f in $files) {
  $rel = $f.FullName.Substring($Root.Length + 1)
  $t = [IO.File]::ReadAllText($f.FullName, $e)
  # betik, stil ve yorumlar taranmaz (kod örneklerindeki etiketler yanlış alarm vermesin)
  $body = [regex]::Replace($t, '(?s)<(script|style)\b.*?</\1>', '')
  $body = [regex]::Replace($body, '(?s)<!--.*?-->', '')

  # iç bağlantılar ve dosyalar
  foreach ($m in [regex]::Matches($body, '<[a-zA-Z][^<>]*?\s(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"')) {
    $u = $m.Groups[1].Value
    if ($u -match '^(https?:|mailto:|tel:|data:|javascript:|//)' -or $u -eq '' -or $u -match '\$\{|\{\{') { continue }
    $p = [IO.Path]::GetFullPath((Join-Path $f.DirectoryName ([Uri]::UnescapeDataString($u))))
    if (-not (Test-Path -LiteralPath $p)) { Add-Kayit 'KIRIK-İÇ-BAĞLANTI' "$rel -> $u" }
  }

  # id ve çapalar (#b1, #b2 gibi dipnot çapaları sayfada sonradan üretilir, atlanır)
  $ids = @([regex]::Matches($body, '<[a-zA-Z][^<>]*?\sid="([^"]+)"') | ForEach-Object { $_.Groups[1].Value })
  $ids | Group-Object | Where-Object Count -gt 1 | ForEach-Object { Add-Kayit 'YİNELENEN-ID' "$rel #$($_.Name)" }
  foreach ($m in [regex]::Matches($body, '<a\b[^<>]*?href="#([^"]+)"')) {
    $a = $m.Groups[1].Value
    if ($a -notmatch '^b\d+$' -and $ids -notcontains $a) { Add-Kayit 'KIRIK-ÇAPA' "$rel #$a" }
  }

  # dış bağlantılar
  foreach ($m in [regex]::Matches($body, '<a\b[^>]*target="_blank"[^>]*>')) {
    if ($m.Value -notmatch 'rel="[^"]*noopener') { Add-Kayit 'NOOPENER-YOK' "$rel $($m.Value.Substring(0,[Math]::Min(90,$m.Value.Length)))" }
  }
  foreach ($m in [regex]::Matches($body, '<[a-zA-Z][^<>]*?\s(?:href|src)="(http://[^"]+)"')) {
    if ($m.Groups[1].Value -notmatch 'localhost|127\.0\.0\.1|192\.168') { Add-Kayit 'HTTP-BAĞLANTI' "$rel $($m.Groups[1].Value)" }
  }

  # görseller
  foreach ($m in [regex]::Matches($body, '<img\b[^>]*>')) {
    if ($m.Value -notmatch '\salt=') { Add-Kayit 'ALT-YOK' "$rel $($m.Value.Substring(0,[Math]::Min(80,$m.Value.Length)))" }
  }

  # yazı yapısı
  if ($rel -like 'posts\*') {
    if ($t -notmatch '<!--kalip:head-->') { Add-Kayit 'KALIP-YOK' $rel }
    if ($t -notmatch '<meta name="description" content="[^"]{20,}') { Add-Kayit 'ÖZET-YOK/KISA' $rel }
    if ($t -notmatch '<meta name="kategori" content="[^"]+"') { Add-Kayit 'KATEGORİ-YOK' $rel }
    foreach ($tg in 'section','div','article','ul','ol','table','blockquote','pre','details') {
      $a1 = ([regex]::Matches($body, "<$tg\b")).Count; $a2 = ([regex]::Matches($body, "</$tg>")).Count
      if ($a1 -ne $a2) { Add-Kayit 'ETİKET-DENGESİZ' "$rel <$tg> $a1/$a2" }
    }
    $n = ([regex]::Matches($body, '<h1[\s>]')).Count
    if ($n -gt 1) { Add-Kayit 'ÇOK-H1' "$rel $n" }
    foreach ($m in [regex]::Matches($body, '<(h[1-6])\b[^>]*>\s*</\1>')) { Add-Kayit 'BOŞ-BAŞLIK' "$rel $($m.Value)" }
    if ($body -match '<p>\s*</p>') { Add-Kayit 'BOŞ-P' $rel }
    $tm = [regex]::Match($t, '<meta name="tarih" content="(\d{4}-\d{2}-\d{2}) \d{2}:\d{2}"')
    if ($f.Name -like '_*') { }
    elseif (-not $tm.Success) { Add-Kayit 'TARİH-YOK/BİÇİM' $rel }
    else {
      if ($tm.Groups[1].Value -gt (Get-Date).ToString('yyyy-MM-dd')) { Add-Kayit 'TARİH-GELECEKTE' "$rel $($tm.Groups[1].Value)" }
      $kat = [regex]::Match($t, '<meta name="kategori" content="([^"]+)"').Groups[1].Value
      $gun = "$kat|$($tm.Groups[1].Value)"
      if (-not $Gunler.ContainsKey($gun)) { $Gunler[$gun] = New-Object System.Collections.Generic.List[string] }
      $Gunler[$gun].Add($f.BaseName)
    }
  }
}

# kural: aynı kategoride aynı güne birden fazla yazı düşmemeli
foreach ($k in $Gunler.Keys) {
  if ($Gunler[$k].Count -gt 1) { Add-Kayit 'AYNI-KATEGORİ-AYNI-GÜN' "$($k.Replace('|',' ')): $($Gunler[$k] -join ', ')" }
}

# posts/index.js listesi ile dosyalar
$idxYol = Join-Path $Root 'posts\index.js'
$liste = @()
if (Test-Path $idxYol) {
  $idx = [IO.File]::ReadAllText($idxYol, $e)
  $liste = @([regex]::Matches($idx, 'id:\s*"([^"]+)"|"id":\s*"([^"]+)"|id:\s*''([^'']+)''') | ForEach-Object { $_.Groups[1].Value + $_.Groups[2].Value + $_.Groups[3].Value })
  foreach ($i in $liste) { if (-not (Test-Path (Join-Path $Root "posts\$i.html"))) { Add-Kayit 'LİSTEDE-VAR-DOSYA-YOK' $i } }
  Get-ChildItem (Join-Path $Root 'posts') -Filter *.html | Where-Object { $_.Name -notlike '_*' -and $liste -notcontains $_.BaseName } | ForEach-Object { Add-Kayit 'DOSYA-VAR-LİSTEDE-YOK' $_.Name }
} else { Add-Kayit 'INDEX-JS-YOK' 'posts\index.js bulunamadı' }

"Taranan HTML dosyası: $($files.Count) | index.js yazı sayısı: $($liste.Count)"
if ($R.Count -eq 0) { 'Sorun bulunmadı.'; exit 0 }
foreach ($k in $R.Keys) {
  "== $k ($($R[$k].Count))"
  if ($Tum) { $R[$k] } else { $R[$k] | Select-Object -First 25; if ($R[$k].Count -gt 25) { "   ... ve $($R[$k].Count - 25) kayıt daha (-Tum ile hepsi)" } }
}
exit 1
