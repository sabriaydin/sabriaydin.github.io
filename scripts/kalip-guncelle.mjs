#!/usr/bin/env node
// kalip/ klasöründeki ortak parçaları posts/*.html dosyalarının içine yazar.
//
//   node scripts/kalip-guncelle.mjs
//
// Yazılardaki <!--kalip:x--> ... <!--/kalip:x--> blokları (veya tek başına <!--kalip:x--> işaretleri)
// kalip/ içeriğiyle doldurulur. Böylece yazılar derleme adımı olmadan da (dosya doğrudan açıldığında
// ya da GitHub Pages "Deploy from a branch" ile yayınlandığında) stil ve betiklerle birlikte görünür.
// kalip/ içindeki bir dosyayı değiştirdikten sonra bu komutu bir kez çalıştırmak yeterlidir.
// Yayın sırasında build.mjs aynı işi kendisi de yapar.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const part = n => fs.readFileSync(path.join(ROOT, 'kalip', n), 'utf8').replace(/\{\{kok\}\}/g, '../').replace(/\s+$/, '');
const KALIP = { head: part('yazi-ust.html'), ust: part('yazi-govde-ust.html'), alt: part('yazi-alt.html') };

const dir = path.join(ROOT, 'posts');
let n = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
  const file = path.join(dir, f);
  const eski = fs.readFileSync(file, 'utf8');
  let yeni = eski;
  for (const [k, v] of Object.entries(KALIP)) {
    yeni = yeni.replace(new RegExp(`<!--kalip:${k}-->(?:[\\s\\S]*?<!--\\/kalip:${k}-->)?`), () => `<!--kalip:${k}-->\n${v}\n<!--/kalip:${k}-->`);
  }
  if (yeni !== eski) { fs.writeFileSync(file, yeni); n++; }
}
console.log(`${n} yazı güncellendi.`);
