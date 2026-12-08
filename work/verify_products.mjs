import { products } from '../src/data/products.ts';
import { overviewImage, fullPageImage, productRenders } from '../src/data/productMedia.ts';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ids = products.filter((p) => Number(p.id.slice(1)) >= 84).map((p) => p.id);
let bad = 0;
const overviewSeen = new Map();
for (const p of products) {
  if (Number(p.id.slice(1)) < 84) continue;
  const check = (label, url) => {
    const file = resolve('public', url.replace(/^\//, ''));
    if (!existsSync(file)) {
      console.log(`MISSING ${p.id} ${label}: ${url}`);
      bad++;
    }
  };
  if (!p.catalogPage) { console.log(`NO PAGE ${p.id}`); bad++; }
  if (!p.catalogIntro) { console.log(`NO INTRO ${p.id}`); bad++; }
  if (!p.applications?.length) { console.log(`NO APPS ${p.id}`); bad++; }
  check('fullPage', fullPageImage(p));
  check('overview', overviewImage(p));
  for (const r of productRenders(p)) check(r.id, r.src);
  const ov = overviewImage(p);
  if (overviewSeen.has(ov)) console.log(`REUSED overview ${p.id} = ${overviewSeen.get(ov)} -> ${ov}`);
  else overviewSeen.set(ov, p.id);
}
console.log(`new products: ${ids.length}, issues: ${bad}`);
console.log('sample:', JSON.stringify({ id: products.find(p=>p.id==='e84').id, images: products.find(p=>p.id==='e84').images, page: products.find(p=>p.id==='e84').catalogPage }));
