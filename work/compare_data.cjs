const fs = require('fs');
const path = 'work/out/pdfdata.json';
const d = JSON.parse(fs.readFileSync(path, 'utf8'));
import('../src/data/products.ts').then(({ products }) => {
  const byKey = Object.fromEntries(d.map((x) => [x.key, x]));
  let bad = 0;
  for (let i = 84; i <= 131; i += 1) {
    const p = products.find((x) => x.id === `e${i}`);
    const img = p.images[0].split('/').pop().replace('.jpg', '');
    const ref = byKey[img];
    if (!ref) { console.log('NO DATA', p.id, img); bad += 1; continue; }
    if (p.catalogIntro !== ref.desc) { console.log('INTRO MISMATCH', p.id, img); bad += 1; }
    if (JSON.stringify(p.applications) !== JSON.stringify(ref.uses)) { console.log('APPS MISMATCH', p.id, img); bad += 1; }
    if (!p.name.includes(ref.title.replace('Standard ', ''))) { console.log('NAME?', p.id, p.name, '|', ref.title); bad += 1; }
  }
  console.log('mismatches', bad);
});
