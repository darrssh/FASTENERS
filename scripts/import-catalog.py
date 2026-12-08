"""Rebuild src/data/products.ts from the WELTORQUE catalogue + Website LIST.

Source of truth:
  - existing product objects already in src/data/products.ts (41 items)
  - C:/Users/kbdar/Downloads/Website LIST 04-12-2026.xlsx (yellow rows = new)

Run:
  python scripts/import-catalog.py
  node --experimental-strip-types scripts/export-seed.mjs
"""
from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_TS = ROOT / "src" / "data" / "products.ts"
EXCEL = Path(r"C:\Users\kbdar\Downloads\Website LIST 04-12-2026.xlsx")

DEFAULT_MATERIAL = "Standard Material (STD)"
DEFAULT_FINISH = "Standard (as supplied)"
DEFAULT_MOQ = 100

PITCH = {"M2": "0.4 mm", "M3": "0.5 mm", "M4": "0.7 mm", "M5": "0.8 mm", "M6": "1.0 mm", "M8": "1.25 mm"}

GRADE_BY_EXISTING: dict[str, str] = {}
for _ids, _grade in [
    (["e01", "e02", "e03"], "A4-80"),
    (["e04"], "A4"),
    (["e06", "e07", "e08", "e09", "e10", "e11", "e12"], "A4"),
    (["e21"], "A4"),
    (["e24", "e25", "e26", "e27", "e28", "e29", "e30"], "A4-80"),
    (["e39"], "A4"),
    (["e46", "e47", "e48", "e49", "e50", "e51", "e52"], "A4-80"),
    (["e53"], "A4"),
    (["e65", "e66", "e67", "e68", "e69", "e70", "e71"], "A4-80"),
    (["e72"], "A4"),
    (["e79", "e80", "e81", "e82", "e83"], "Standard"),
]:
    for _id in _ids:
        GRADE_BY_EXISTING[_id] = _grade


def clean(value) -> str:
    if value is None:
        return ""
    return str(value).replace("\u00a0", " ").strip()


def normalize_strength(value: str) -> str:
    v = clean(value)
    if not v or v.upper() in {"N/A", "-", "—"}:
        return "—"
    # Excel has 700N/mm^1..^5 typos; normalise to 700 N/mm².
    m = re.match(r"(\d+)\s*N\s*/\s*mm", v, re.I)
    if m:
        return f"{m.group(1)} N/mm²"
    return v


def normalize_standard(value: str, grade: str = "") -> str:
    v = clean(value)
    if not v or v.upper() in {"N/A", "-", "—"}:
        return "—"
    # Keep the sheet's DIN reference but present the ISO/DIN pair used on site.
    v = re.sub(r"DIN[- ]?912", "ISO 4762 / DIN 912", v, flags=re.I)
    v = v.replace("DIN-125", "DIN 125").replace("DIN-934", "DIN 934")
    v = v.replace("JIS-B1111", "JIS B1111")
    return v


def normalize_grade(value: str) -> str:
    v = clean(value)
    if not v or v.upper() in {"N/A", "-", "—"}:
        return "Standard"
    if v.upper().startswith("AISI 302"):
        return "AISI 302"
    return v


def clean_remark(value: str) -> str:
    v = clean(value)
    if not v or v.upper() in {"N/A", "-", "—"}:
        return "—"
    return v.replace("MASHROOM", "Mushroom")


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = value.encode("ascii", "ignore").decode("ascii")
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return re.sub(r"-{2,}", "-", value)


def extract_existing(source: str) -> tuple[str, list[dict], str]:
    marker = "export const products: Product[] = "
    start = source.index(marker) + len(marker)
    end = source.index("];", start)
    products = json.loads(source[start : end + 1])
    header = source[: source.index(marker)]
    tail = source[end + 2 :]
    return header, products, tail


def read_excel() -> tuple[list[dict], dict[str, dict]]:
    wb = openpyxl.load_workbook(EXCEL, data_only=True)
    ws = wb["Website list"]
    columns = {
        "sl": 1, "assembly": 2, "part": 3, "suk": 4, "type": 5, "material": 6,
        "standard": 7, "strength": 8, "klass": 9, "grade": 10, "thread": 11,
        "fastener": 12, "remark": 13, "image": 14,
    }
    rows: list[dict] = []
    assembly = ""
    part = ""
    for r in range(3, ws.max_row + 1):
        values = {key: ws.cell(r, col).value for key, col in columns.items()}
        if clean(values["assembly"]):
            assembly = clean(values["assembly"])
        if clean(values["part"]):
            part = clean(values["part"])
        if not clean(values["part"]) and not clean(values["thread"]):
            continue
        # The SL.NO column is not filled; the highlight spans PARTNAME..REMARK.
        yellow = False
        for col in range(2, 15):
            fill = ws.cell(r, col).fill
            rgb = fill.fgColor.rgb if fill and fill.patternType else ""
            if str(rgb).upper().endswith("FFFF00"):
                yellow = True
                break
        rows.append({
            "row": r,
            "yellow": yellow,
            "assembly": assembly,
            "part": part,
            **{k: clean(v) for k, v in values.items() if k not in {"assembly", "part"}},
        })
    return rows, {}


def family_category(assembly: str) -> str:
    if assembly.lower().startswith("3d"):
        return "special-joints"
    if "quarter" in assembly.lower():
        return "quarter-turn-fasteners"
    return f"{assembly.lower()}-fasteners"


def family_diameter(assembly: str) -> str:
    return assembly if re.fullmatch(r"M\d+(\.\d+)?", assembly) else "—"


def display_part(record: dict) -> tuple[str, str, str]:
    """Return (display name without length, fastener type, sku prefix)."""
    part = record["part"].upper()
    dia = family_diameter(record["assembly"])
    if "PHILLIPS HEAD (TRUSS)" in part:
        return f"{dia} Phillips Truss Head Screw", "Phillips Head Screw", f"PT-{dia}"
    if "PHILLIPS HEAD (SLOT)" in part:
        return f"{dia} Phillips Slot Head Screw", "Phillips Head Screw", f"PS-{dia}"
    if "WASHER" in part:
        return f"{dia} Plain Washer", "Plain Washer", f"W-{dia}"
    if "THREADED RIVET" in part:
        return f"{dia} Threaded Rivet", "Threaded Rivet", f"TR-{dia}"
    if "LH THREAD" in part:
        return f"{dia} Left-Hand Thread Hex Nut", "Left-Hand Thread Hex Nut", f"LN-{dia}"
    if "NYLOC" in part:
        return f"{dia} Nyloc Lock Nut", "Nyloc Lock Nut", f"NY-{dia}"
    if "FLOATING ANCHOR" in part:
        return f"{dia} Floating Anchor Nut", "Floating Anchor Nut", f"FA-{dia}"
    if "FIXED ANCHOR" in part:
        return f"{dia} Fixed Anchor Nut", "Fixed Anchor Nut", f"FX-{dia}"
    if "CSK" in part:
        return f"{dia} CSK Screw", "Countersunk Head Screw", f"CSK-{dia}"
    if "SPHERICAL" in part:
        return "Spherical Bearing", "Special Joint", "SB"
    if "EBLM" in part:
        return "Articulated Head EBLM", "Special Joint", "AH-EBLM"
    if "EBRM" in part:
        return "Articulated Head EBRM", "Special Joint", "AH-EBRM"
    if part == "BOLTS":
        return "Quarter-Turn Bolt", "Quarter-Turn Fastener", "QT-BOLT"
    if "RECEPTACLE" in part:
        return "Quarter-Turn Receptacle", "Quarter-Turn Fastener", "QT-REC"
    if "RETAINER" in part:
        return "Quarter-Turn Retainer", "Quarter-Turn Fastener", "QT-RET"
    return f"{dia} {record['part'].title()}", record["part"].title(), f"F-{dia}"


def nearest_screw(category: str, length: float | None, existing: list[dict]) -> dict | None:
    candidates = [
        p for p in existing
        if p["category"] == category and p["fastenerType"] == "Socket Head Cap Screw"
    ]
    if not candidates:
        return None

    def distance(p: dict) -> float:
        m = re.search(r"(\d+(?:\.\d+)?)", p.get("length", ""))
        return abs((float(m.group(1)) if m else 0) - (length or 0))

    return min(candidates, key=distance)


def nut_price(category: str, existing: list[dict]) -> float | None:
    for p in existing:
        if p["category"] == category and p["fastenerType"] == "Standard Hex Nut" and p.get("price") is not None:
            return float(p["price"])
    return None


def nearest_image(category: str, fastener_type: str, length: float | None, existing: list[dict]) -> str:
    if category in {"special-joints", "quarter-turn-fasteners"}:
        return "/products/catalog/shcs-m8x20.jpg"
    if fastener_type in {"Plain Washer", "Threaded Rivet"} or "Nut" in fastener_type:
        dia = category.split("-")[0].upper()
        return f"/products/catalog/hex-nut-{dia.lower()}.jpg"
    screw = nearest_screw(category, length, existing)
    if screw and screw.get("images"):
        return screw["images"][0]
    return "/products/catalog/shcs-m4x16.jpg"


def make_specs(name: str, standard: str, diameter: str, length: str, pitch: str,
               grade: str, remark: str, strength: str, klass: str, part_code: str) -> list[dict]:
    specs = [{"label": "Fastener type", "value": name}]
    if standard != "—":
        specs.append({"label": "Standard", "value": standard})
    if diameter.startswith("M"):
        specs.append({"label": "Thread diameter", "value": f"{diameter} ({diameter[1:]} mm)"})
    if length != "—":
        specs.append({"label": "Length", "value": length})
    if pitch != "—":
        specs.append({"label": "Thread pitch", "value": pitch})
    specs += [
        {"label": "Material", "value": DEFAULT_MATERIAL},
        {"label": "Grade", "value": grade},
        {"label": "Finish", "value": DEFAULT_FINISH},
    ]
    if strength != "—":
        specs.append({"label": "Strength", "value": strength})
    if klass not in {"", "—", "N/A", "-"}:
        specs.append({"label": "Property class", "value": klass})
    if part_code:
        specs.append({"label": "Part code", "value": part_code})
    if remark != "—":
        specs.append({"label": "Remark", "value": remark})
    return specs


def build_new(record: dict, category: str, existing: list[dict], new_id: str) -> dict:
    base_name, fastener_type, sku_prefix = display_part(record)
    diameter = family_diameter(record["assembly"])
    thread_raw = clean(record["thread"])
    length_num: float | None = None
    if re.fullmatch(r"\d+(?:\.\d+)?", thread_raw):
        length_num = float(thread_raw)

    length = f"{int(length_num)} mm" if length_num is not None else "—"
    pitch = PITCH.get(diameter, "—") if diameter != "—" else "—"
    grade_raw = clean(record["grade"])
    grade = normalize_grade(grade_raw)
    part_code = ""
    m = re.search(r"8I\d+", grade_raw, re.I)
    if m:
        part_code = m.group(0).upper()
    standard = normalize_standard(record["standard"], grade_raw)
    strength = normalize_strength(record["strength"])
    klass = clean(record["klass"]) or "—"
    remark = clean_remark(record["remark"])
    threaded = diameter != "—" and fastener_type not in {"Plain Washer", "Special Joint", "Quarter-Turn Fastener"}

    name = base_name
    if length_num is not None and fastener_type in {"Phillips Head Screw", "Countersunk Head Screw"}:
        name = f"{base_name} × {int(length_num)} mm"

    sku = sku_prefix if length_num is None else f"{sku_prefix}X{int(length_num)}"
    slug = slugify(name)

    # Price: copy the nearest similar catalogue price (per owner decision).
    price: float | None
    if category in {"special-joints", "quarter-turn-fasteners"}:
        price = None
    elif fastener_type in {"Plain Washer", "Threaded Rivet", "Left-Hand Thread Hex Nut",
                           "Nyloc Lock Nut", "Floating Anchor Nut", "Fixed Anchor Nut"}:
        base = nut_price(category, existing)
        factor = {
            "Plain Washer": 0.6,
            "Threaded Rivet": 1.15,
            "Left-Hand Thread Hex Nut": 1.25,
            "Nyloc Lock Nut": 1.45,
            "Floating Anchor Nut": 1.8,
            "Fixed Anchor Nut": 1.6,
        }[fastener_type]
        price = round(base * factor, 1) if base is not None else None
    else:
        screw = nearest_screw(category, length_num, existing)
        price = float(screw["price"]) if screw and screw.get("price") is not None else None

    if diameter != "—" and fastener_type not in {"Plain Washer", "Threaded Rivet", "Special Joint", "Quarter-Turn Fastener"}:
        sizes = [f"{diameter} × {int(length_num)}"] if length_num is not None else [diameter]
    elif diameter != "—":
        sizes = [diameter]
    else:
        sizes = ["Standard"]

    stock = "in-stock" if price is not None else ("made-to-order" if category == "special-joints" else "quote-only")

    short = f"{name} · {standard}" if standard != "—" else name
    grade_phrase = "" if grade == "Standard" else f" in grade {grade}"
    full = (
        f"{name} is a {fastener_type.lower()} from the WELTORQUE technical reference. "
        f"Manufactured in {DEFAULT_MATERIAL}{grade_phrase}"
        + (f" to standard {standard}" if standard != "—" else "")
        + (f", and a nominal size of {diameter} × {length}" if diameter != "—" and length != "—" else "")
        + ". Supplied in production quantities with exact technical data and a matching material/grade selection."
    )

    related_pool = [p["id"] for p in existing if p["category"] == category]
    related = related_pool[:3]

    keywords = [diameter if diameter != "—" else name, name.lower()]
    if standard != "—":
        keywords.append(standard.lower())
    keywords += [fastener_type, "WELTOQ catalogue"]

    return {
        "id": new_id,
        "sku": sku,
        "name": name,
        "slug": slug,
        "category": category,
        "shortDescription": short,
        "fullDescription": full,
        "material": DEFAULT_MATERIAL,
        "grade": grade,
        "finish": DEFAULT_FINISH,
        "diameter": diameter,
        "length": length,
        "threadType": "Metric coarse" if threaded else "—",
        "threadPitch": pitch if threaded else "—",
        "standard": standard,
        "strength": strength,
        "propertyClass": klass if klass not in {"N/A", "", "-"} else "—",
        "fastenerType": fastener_type,
        "remark": remark if part_code == "" else (f"{remark} · Part {part_code}" if remark != "—" else f"Part {part_code}"),
        "availableSizes": sizes,
        "price": price,
        "currency": "INR",
        "moq": DEFAULT_MOQ,
        "stockStatus": stock,
        "images": [nearest_image(category, fastener_type, length_num, existing)],
        "modelPath": None,
        "specs": make_specs(fastener_type, standard, diameter, length, pitch if threaded else "—", grade, remark, strength, klass, part_code),
        "related": related,
        "seoTitle": f"{name} | WELTOQ",
        "seoDescription": full[:158].rstrip() + ("…" if len(full) > 158 else ""),
        "keywords": keywords,
        "sample": False,
        "featured": False,
        "applications": [
            "Precision mechanical assemblies",
            "Industrial machinery and fixtures",
            "Electronics and electrical enclosures",
            "Robotics and automation equipment",
            "Maintenance, repair and overhaul",
        ],
    }


def normalise_existing(product: dict) -> dict:
    product["material"] = DEFAULT_MATERIAL
    product["finish"] = DEFAULT_FINISH
    product["grade"] = GRADE_BY_EXISTING.get(product["id"], product.get("grade") or "Standard")
    product["moq"] = DEFAULT_MOQ
    if not product.get("stockStatus"):
        product["stockStatus"] = "in-stock"
    had_grade = False
    for spec in product.get("specs", []):
        label = str(spec.get("label", "")).lower()
        if label == "material":
            spec["value"] = DEFAULT_MATERIAL
        elif label in {"finish", "surface finish"}:
            spec["value"] = DEFAULT_FINISH
        elif label == "grade":
            spec["value"] = product["grade"]
            had_grade = True
    if not had_grade:
        product.setdefault("specs", []).append({"label": "Grade", "value": product["grade"]})
    return product


def main() -> None:
    source = PRODUCTS_TS.read_text(encoding="utf-8")
    header, existing, tail = extract_existing(source)
    # The generator only treats the original PDF-sourced rows (they carry a
    # catalogPage) as existing; regenerated rows are rebuilt from the workbook.
    existing = [p for p in existing if p.get("catalogPage") is not None]
    if len(existing) != 41:
        raise SystemExit(f"Expected 41 original products in products.ts, found {len(existing)}")
    existing = [normalise_existing(p) for p in existing]

    rows, _ = read_excel()
    yellow = [r for r in rows if r["yellow"]]
    if len(yellow) != 48:
        raise SystemExit(f"Expected 48 highlighted rows, found {len(yellow)}")

    new_products: list[dict] = []
    used_ids = {p["id"] for p in existing}
    next_num = 84
    used_skus: set[str] = {p["sku"] for p in existing}
    used_slugs: set[str] = {p["slug"] for p in existing}

    for record in yellow:
        category = family_category(record["assembly"])
        while f"e{next_num:02d}" in used_ids:
            next_num += 1
        new_id = f"e{next_num:02d}"
        used_ids.add(new_id)
        product = build_new(record, category, existing, new_id)

        base_sku = product["sku"]
        suffix = 2
        while product["sku"] in used_skus:
            product["sku"] = f"{base_sku}-{suffix}"
            suffix += 1
        used_skus.add(product["sku"])

        base_slug = product["slug"]
        suffix = 2
        while product["slug"] in used_slugs:
            product["slug"] = f"{base_slug}-{suffix}"
            suffix += 1
        used_slugs.add(product["slug"])

        # Keep related IDs pointing at products that exist (existing + already added new).
        pool = [p["id"] for p in existing + new_products if p["category"] == category and p["id"] != new_id]
        product["related"] = pool[:3] or [p["id"] for p in existing[:3]]
        new_products.append(product)
        next_num += 1

    all_products = sorted(existing + new_products, key=lambda p: int(p["id"][1:]))

    header = header.replace(
        " * Exactly 41 products — one per PDF page — with the exact technical description,",
        " * 89 products — the original 41 PDF pages plus the 48 listings from the\n * Website LIST workbook — with exact technical descriptions,",
    )
    header = header.replace(
        " * Catalog source: WELTORQUE technical catalogue (Weltorque cat.pdf, 41 pages).",
        " * Catalog source: WELTORQUE technical catalogue + Website LIST 04-12-2026.",
    )

    tail = """
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productById = (id: string) => products.find((p) => p.id === id);

/** Every product uses the same standard material; grade is the selectable variable. */
export const DEFAULT_MATERIAL_NAME = "Standard Material (STD)";

export function gradeOptionsFor(product: { category: string; grade: string }): string[] {
  const order = ["A4-80", "A4", "A2", "AISI 302", "Standard"];
  const values = new Set<string>();
  if (product.grade && product.grade !== "—") values.add(product.grade);
  for (const p of products) {
    if (p.category === product.category && p.grade && p.grade !== "—" && p.grade !== "N/A") {
      values.add(p.grade);
    }
  }
  if (values.size === 0) values.add("Standard");
  return [...values].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
}

export const filterOptions = {
  materials: [...new Set(products.map((p) => p.material))],
  grades: [...new Set(products.map((p) => p.grade))],
  diameters: [...new Set(products.map((p) => p.diameter))],
  finishes: [...new Set(products.map((p) => p.finish))],
  threads: [...new Set(products.map((p) => p.threadType))],
  availability: ['in-stock', 'low-stock', 'made-to-order', 'quote-only'] as const,
};
"""

    output = header + "export const products: Product[] = " + json.dumps(
        all_products, indent=2, ensure_ascii=False
    ) + ";\n" + tail
    PRODUCTS_TS.write_text(output, encoding="utf-8")

    print(f"Wrote {PRODUCTS_TS}")
    print(f"  existing: {len(existing)}")
    print(f"  new:      {len(new_products)}")
    print(f"  total:    {len(all_products)}")
    for p in new_products:
        print(f"  {p['id']} {p['category']:<20} {p['name']:<34} price={p['price']}")


if __name__ == "__main__":
    main()
