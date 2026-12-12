# GaleriX sitesi

Site tamamen bağımsızdır: dış kütüphane, yazı tipi, çerez veya izleyici kullanmaz. Tüm yollar görelidir.

## Program dosyasını ekleme (ilk yayın)
1. Yayınlanmış `GaleriX` klasörünü (içinde `GaleriX.exe` ve `Lisanslar` klasörü olan) sağ tıklayıp **Gönder > Sıkıştırılmış (zip) klasör** ile ziple.
2. Zip dosyasının adını `GaleriX-1.0.0.zip` yap. Dosya adında Türkçe harf ve boşluk olmasın.
3. Dosyanın boyutuna bak:
   - **100 MB'tan küçükse:** dosyayı bu sitenin `indir` klasörüne koy. `veri.js` içindeki `indir` satırı zaten `indir/GaleriX-1.0.0.zip` yazıyor.
   - **100 MB'tan büyükse:** GitHub tek dosyada 100 MB'tan büyüğünü kabul etmez. Depo sayfasında sağdaki **Releases > Create a new release** ile yeni sürüm aç, etiket olarak `v1.0.0` yaz, zip dosyasını **Attach binaries** alanına sürükle, **Publish release** de. Sonra yüklenen dosyaya sağ tıklayıp bağlantıyı kopyala ve `veri.js` içindeki `indir` satırına yapıştır.
4. PowerShell'de dosyanın kodunu bul ve `veri.js` içindeki `sha256` satırına yapıştır:
   ```powershell
   (Get-FileHash .\GaleriX-1.0.0.zip).Hash.ToLower()
   ```
5. `veri.js` içindeki `boyut` satırına dosya boyutunu yaz (örn. `92 MB`).
6. Dosyayı virustotal.com'a yükle. VirusTotal düğmesi bu rapora gider.

## Yeni sürüm yayınlarken
1. Programdaki sürüm numarasını artır (GaleriX.csproj içindeki `Version`).
2. Yukarıdaki 1-6. adımları yeni dosya adıyla (`GaleriX-1.1.0.zip` gibi) tekrarla. Eski dosyayı `indir` klasöründen silebilirsin.
3. `posts` klasörüne sıradaki numarayla yeni bir yazı ekle (aşağıya bak). İndir düğmesindeki sürüm numarası en yeni yazıdan kendiliğinden alınır.

## Güncelleme yazısı ekleme
Her güncelleme `posts` klasöründe ayrı bir metin dosyasıdır: `1.txt`, `2.txt`, `3.txt`... Numaralar atlanmamalı.

```
surum: 1.1.0
tarih: 2027-01-15
baslik: Yeni özellikler

Kısa bir giriş cümlesi (isteğe bağlı).

- İlk değişiklik
- İkinci değişiklik
- **Kalın yazı** ve [bağlantı](https://ornek.com) kullanabilirsiniz
```

- En büyük numaralı yazı en üstte görünür.
- Dosyayı Not Defteri ile kaydederken kodlamayı UTF-8 seç.
- Yerel önizlemede (dosyayı çift tıklayarak açınca) yazılar görünmez; site yayınlanınca görünür.
