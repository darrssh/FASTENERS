/**
 * Batch-captures product-specific Three.js renders for the catalogue.
 *
 * Prerequisites:
 *  - Vite dev server running (default http://127.0.0.1:5174/FASTENERS)
 *  - Run inside Code Mode (uses tools.browse.*); not plain Node.
 *
 * For every product in src/data/products.ts and each view
 * (threequarter/head/side) this loads /__render/:id/:view?noboot=1,
 * waits for [data-render-ready="true"], and screenshots #render-target
 * to work/renders-new/<id>-<view>.png (relative screenshot paths land
 * under %TEMP%/work/renders-new). Convert/copy afterwards with:
 *
 *   python -c "from PIL import Image; import glob,os; \
 *     [Image.open(f).convert('RGB').save('public/products/renders/'+os.path.basename(f)[:-4]+'.webp','WEBP',quality=90) for f in glob.glob(r'%TEMP%/work/renders-new/*.png')]"
 */
const BASE = process.env.RENDER_BASE_URL || 'http://127.0.0.1:5174/FASTENERS';
const VIEWS = ['threequarter', 'head', 'side'];
const IDS = [
  'e01', 'e02', 'e03', 'e04', 'e06', 'e07', 'e08', 'e09', 'e10', 'e11', 'e12', 'e21',
  'e24', 'e25', 'e26', 'e27', 'e28', 'e29', 'e30', 'e39', 'e46', 'e47', 'e48', 'e49',
  'e50', 'e51', 'e52', 'e53', 'e65', 'e66', 'e67', 'e68', 'e69', 'e70', 'e71', 'e72',
  'e79', 'e80', 'e81', 'e82', 'e83', 'e84', 'e85', 'e86', 'e87', 'e88', 'e89', 'e90',
  'e91', 'e92', 'e93', 'e94', 'e95', 'e96', 'e97', 'e98', 'e99', 'e100', 'e101', 'e102',
  'e103', 'e104', 'e105', 'e106', 'e107', 'e108', 'e109', 'e110', 'e111', 'e112',
  'e113', 'e114', 'e115', 'e116', 'e117', 'e118', 'e119', 'e120', 'e121', 'e122',
  'e123', 'e124', 'e125', 'e126', 'e127', 'e128', 'e129', 'e130', 'e131',
];
const tabId = 231734066; // any open browse tab on the dev origin; replace as needed
const results = [];
for (const id of IDS) {
  for (const view of VIEWS) {
    const url = `${BASE}/__render/${id}/${view}?noboot=1`;
    await tools.browse.navigate({ tab: tabId, url, waitUntil: 'load' }).catch(() => {});
    await tools.browse.navigate({ tab: tabId, action: 'reload', ignoreCache: true, waitUntil: 'load' }).catch(() => {});
    await tools.browse.wait_for({ tab: tabId, selector: '[data-render-ready="true"]', timeout: 20000 });
    await tools.browse.wait_for({ tab: tabId, ms: 400, timeout: 15000 });
    const shot = await tools.browse.screenshot({
      tab: tabId, format: 'png', selector: '#render-target',
      path: `work/renders-new/${id}-${view}.png`,
    });
    results.push(`${id}-${view}: ${shot && shot.width}x${shot && shot.height}`);
  }
}
return results;
