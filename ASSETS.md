# ASSET DOCUMENTATION

The 3D scenes and fallback artwork are **procedurally generated in code**. Every product uses a
**JPEG catalogue page** in `public/products/catalog/`, alongside a cropped product overview in
`public/products/catalog/overview/Images/`. The 41 original pages were extracted verbatim from the
supplied `Weltorque cat.pdf`; the 48 added listings use pages from the updated 89-page
`Weltorque cat (updated).pdf`, generated from `Website LIST 04-12-2026.xlsx` and the supplied product
photography. Every image path is checked into the repo, so there are no remote fetches.
Earlier demo renders are no longer referenced by the 89-product catalog.

| Asset | Type | Source / creation | License | Size | Used in |
|---|---|---|---|---|---|
| Hero hex bolt (head + shank + helical thread + tip) | Procedural geometry (`src/lib/geometry.ts` → `buildBolt`) | Hand-built Three.js: beveled 6-seg head, cylinder shank, `TubeGeometry` helix thread, chamfer tip | Original, no attribution | ~0 KB on disk (runtime geometry) | `HeroBolt`, `BoltJourney`, `ProductViewer`, `FinalCTA` |
| Hex nut (extruded hex + bore, beveled) | Procedural (`buildNut`) | `ExtrudeGeometry` with hex shape + circular hole | Original | runtime | Journey scenes 3–6, Final CTA assembly |
| Flat washer (ring extrusion) | Procedural (`buildWasher`) | Ring `Shape` + hole, extruded | Original | runtime | Journey scenes 4–6, Final CTA |
| PBR finishes ×7 (preview presets) | Material configs (`src/lib/materials.ts` + `src/data/categories.ts`) | Calibrated `MeshStandardMaterial` (metalness ≈1, roughness 0.2–0.58, env intensity) + procedural brushed canvas texture. **Visualization presets only** — every product is Standard Material (STD); the preview surface never changes the listed material or grade. | Original | runtime | Hero, Materials visualizer, ProductViewer, journey surface picker |
| Studio lighting + reflections | Local env (`HeroLighting.tsx`) | 1 shadow key + fill + rim + blue accent + 4× `Lightformer` env (no remote HDRI) | Original | runtime | Every 3D scene |
| Catalogue full pages ×89 | JPEG (`public/products/catalog/*.jpg`) | 41 pages extracted verbatim from `Weltorque cat.pdf`; 48 pages from the updated `Weltorque cat (updated).pdf`, built from `Website LIST 04-12-2026.xlsx` and the supplied product photography | Supplied by the user in the PDF/workbook | ~18.9 MB total | Secondary detail view on product page, admin |
| Product overviews ×89 | JPG (`*.jpg`) and WebP (`*.webp`) in `public/products/catalog/overview/Images/` | Cropped from the supplied product photography and used as the primary product media; hex nuts are WebP (converted from ~1.8 MB PNGs), everything else is JPG | Supplied by the user | 89 files | Product cards, cart, cross-sell, primary product media |
| Technical WebP renders ×267 (3 per SKU) | WebP (`public/products/renders/<id>-<view>.webp`) | Captured from the parametric Three.js model; views: `threequarter`, `head`, `side` | Original, generated from supplied specs | Generated | Product detail gallery (`ProductDetailPage`) |
| Parametric per-SKU 3D viewer | Runtime geometry (`src/lib/productGeometry.ts` + `src/components/products/Product3DViewer.tsx`) | Built from diameter/length/thread/head-type specs; illustrative finish only. Additive — does not modify the locked scroll journey. | Original | runtime | Product detail page |
| Industry scenes ×6 | Procedural SVG/CSS | In-brand truss/gradient illustrations (no stock photos) | Original | runtime | Industries section/page |
| Brand logo + favicon | PNG/WebP (`public/brand/weltoq-w.*`, `public/brand/weltoq-word.webp`, `public/favicon.png`) | W mark, wordmark + tagline and a full lockup cut from the supplied `src/WELTOQ_Logo.png`; the W doubles as the favicon and as the navbar mark that the boot loader flies into place | Supplied by the user | 6 files, ~0.5 MB | Boot loader, navbar, favicon, OG card |

**Source mapping:** PDF page → product id → image file is defined in the generated `src/data/products.ts`
(`catalogPage` and `images[]`). Re-extract with PyMuPDF if the PDF changes; keep the filenames stable so
seed data and existing cart lines stay valid. `overviewImage()` in `src/data/productMedia.ts` resolves the
matching file in `public/products/catalog/overview/Images/` with `.webp` for hex nuts and `.jpg` for screws.
The SVG fallback in `ProductRender` only appears if an image path is missing or fails to load.

**Commercial data note:** INR prices, MOQ 100 and stock states are current acting catalogue values.
Every product is listed as Standard Material (STD); the buyer selects a listed grade (A2, A4, A4-80,
AISI 302 or standard), which is recorded on the cart line and order. "WELTORQUE" is referenced only as
the technical catalogue source; the public brand is **WELTOQ**.
