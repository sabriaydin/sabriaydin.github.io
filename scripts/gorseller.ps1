# Favicon (ICO + apple-touch-icon) ve paylaşım (OG) görsellerini sitenin temasıyla yeniden çizer.
# Kategori adlarını ve renklerini assets/js/site.js içinden okur; yeni kategori eklenince bir kez çalıştırın.
# Kullanım (proje klasöründe, Windows PowerShell):  powershell -ExecutionPolicy Bypass -File scripts\gorseller.ps1
# Gereken yazı tipleri: Segoe UI ve Cascadia Code (Windows Terminal ile gelir); yoksa GDI+ başka yazı tipine geçer.
param([string]$Root = (Split-Path -Parent $PSScriptRoot))
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
function C($h, $a = 255) { $h = $h.TrimStart('#'); [System.Drawing.Color]::FromArgb($a, [Convert]::ToInt32($h.Substring(0,2),16), [Convert]::ToInt32($h.Substring(2,2),16), [Convert]::ToInt32($h.Substring(4,2),16)) }
$BG = C '0a0c0f'; $AC = C '3ddc97'; $TX = C 'e8edf2'; $MU = C 'a9b4bf'; $MU2 = C '93a0ad'; $LN = C '2a323d'; $DOT = C '1a2028'

function RoundRect($x, $y, $w, $h, $r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = 2 * $r
  $p.AddArc($x, $y, $d, $d, 180, 90); $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90); $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure(); $p
}
function G($bmp) {
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'; $g.PixelOffsetMode = 'HighQuality'; $g.InterpolationMode = 'HighQualityBicubic'
  $g
}
# 32 birimlik favicon çizimini s ölçeğinde çizer (rounded: köşe yuvarlatma)
function DrawIcon($g, $s, [bool]$rounded) {
  $k = $s / 32.0
  if ($rounded) {
    $g.FillPath((New-Object System.Drawing.SolidBrush $BG), (RoundRect 0 0 $s $s (8 * $k)))
    $pen = New-Object System.Drawing.Pen $LN, (1.5 * $k)
    $g.DrawPath($pen, (RoundRect (0.75 * $k) (0.75 * $k) (30.5 * $k) (30.5 * $k) (7.25 * $k)))
  } else { $g.Clear($BG) }
  $p1 = New-Object System.Drawing.Pen $AC, (3 * $k); $p1.StartCap = 'Round'; $p1.EndCap = 'Round'; $p1.LineJoin = 'Round'
  $g.DrawLines($p1, [System.Drawing.PointF[]]@((New-Object System.Drawing.PointF (8.5*$k), (10.5*$k)), (New-Object System.Drawing.PointF (14*$k), (16*$k)), (New-Object System.Drawing.PointF (8.5*$k), (21.5*$k))))
  $p2 = New-Object System.Drawing.Pen $TX, (3 * $k); $p2.StartCap = 'Round'; $p2.EndCap = 'Round'
  $g.DrawLine($p2, (16.5*$k), (22*$k), (23.5*$k), (22*$k))
}
function PngBytes($bmp) { $ms = New-Object System.IO.MemoryStream; $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png); ,$ms.ToArray() }

$img = Join-Path $Root 'assets\img'

# apple-touch-icon: iOS köşeleri kendisi yuvarlar, bu yüzden tam kare
$b = New-Object System.Drawing.Bitmap 180, 180; $g = G $b; DrawIcon $g 180 $false
# iOS için biraz daha küçük ve ortalı çizim: zemini koru, simgeyi yeniden çiz
$g.Clear($BG); $g.TranslateTransform(22, 22); DrawIcon $g 136 $false; $g.ResetTransform()
$g.Dispose(); $b.Save((Join-Path $img 'apple-touch-icon.png'), [System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose()

# favicon.ico: 16, 32 ve 48 piksellik PNG katmanları
$sizes = 16, 32, 48; $pngs = @()
foreach ($s in $sizes) { $b = New-Object System.Drawing.Bitmap $s, $s; $g = G $b; $g.Clear([System.Drawing.Color]::Transparent); DrawIcon $g $s $true; $g.Dispose(); $pngs += ,(PngBytes $b); $b.Dispose() }
$ms = New-Object System.IO.MemoryStream; $w = New-Object System.IO.BinaryWriter $ms
$w.Write([UInt16]0); $w.Write([UInt16]1); $w.Write([UInt16]$sizes.Count)
$off = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) { $s = $sizes[$i]; $w.Write([byte]$s); $w.Write([byte]$s); $w.Write([byte]0); $w.Write([byte]0); $w.Write([UInt16]1); $w.Write([UInt16]32); $w.Write([UInt32]$pngs[$i].Length); $w.Write([UInt32]$off); $off += $pngs[$i].Length }
foreach ($p in $pngs) { $w.Write($p) }
$w.Flush(); [IO.File]::WriteAllBytes((Join-Path $img 'favicon.ico'), $ms.ToArray())

# OG görselleri (1200x630)
function Og($path, $title, $kicker, $col) {
  $b = New-Object System.Drawing.Bitmap 1200, 630; $g = G $b; $g.Clear($BG)
  $db = New-Object System.Drawing.SolidBrush $DOT
  for ($x = 14; $x -lt 1200; $x += 28) { for ($y = 14; $y -lt 630; $y += 28) { $g.FillEllipse($db, $x - 1.2, $y - 1.2, 2.4, 2.4) } }
  # sol üst: simge + adres
  $g.TranslateTransform(90, 84); DrawIcon $g 56 $true; $g.ResetTransform()
  $mono = New-Object System.Drawing.Font 'Cascadia Code', 24, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
  $monoB = New-Object System.Drawing.Font 'Cascadia Code', 26, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('~/', $monoB, (New-Object System.Drawing.SolidBrush $AC), 166, 97)
  $g.DrawString('sabri.aydın', $monoB, (New-Object System.Drawing.SolidBrush $TX), 200, 97)
  # kategori etiketi
  $g.DrawString($kicker, $mono, (New-Object System.Drawing.SolidBrush $col), 86, 232)
  # büyük başlık (sığmazsa küçült)
  $sz = 96
  do { $tf = New-Object System.Drawing.Font 'Segoe UI', $sz, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel); $m = $g.MeasureString($title, $tf, 1040); $sz -= 4 } while ($m.Height -gt 250 -and $sz -gt 48)
  $g.DrawString($title, $tf, (New-Object System.Drawing.SolidBrush $TX), (New-Object System.Drawing.RectangleF 82, 272, 1040, 260))
  # alt çizgi ve slogan
  $g.FillRectangle((New-Object System.Drawing.SolidBrush $LN), 90, 528, 1020, 1)
  $g.FillRectangle((New-Object System.Drawing.SolidBrush $col), 90, 527, 120, 3)
  $small = New-Object System.Drawing.Font 'Cascadia Code', 22, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('Windows, Linux ve kodlama üzerine Türkçe rehberler', $small, (New-Object System.Drawing.SolidBrush $MU), 86, 552)
  $g.Dispose(); $b.Save($path, [System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
}

$site = [IO.File]::ReadAllText((Join-Path $Root 'assets\js\site.js'), (New-Object Text.UTF8Encoding($false)))
$cats = [ordered]@{}; [regex]::Matches([regex]::Match($site, 'categories:\s*\{([\s\S]*?)\}').Groups[1].Value, "(\w+):\s*'([^']+)'") | % { $cats[$_.Groups[1].Value] = $_.Groups[2].Value }
$cols = @{}; [regex]::Matches([regex]::Match($site, 'colors:\s*\{([\s\S]*?)\}').Groups[1].Value, "(\w+):\s*\['#[0-9a-fA-F]{6}',\s*'#([0-9a-fA-F]{6})'\]") | % { $cols[$_.Groups[1].Value] = $_.Groups[2].Value }

Og (Join-Path $img 'og.png') "Bilgisayarın için`nnet cevaplar." '$ rehberler · araçlar · ücretsiz programlar' $AC
$n = 1
foreach ($k in $cats.Keys) {
  $col = if ($cols[$k]) { C $cols[$k] } else { $AC }
  Og (Join-Path $img "og\$k.png") $cats[$k] ('$ kategori / ' + $k) $col; $n++
}
"$n görsel + favicon.ico + apple-touch-icon.png yazıldı."
