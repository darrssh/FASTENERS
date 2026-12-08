# -*- coding: utf-8 -*-
"""Builds the updated 89-page WELTORQUE catalogue.

Original 41 pages are copied verbatim; 48 generated pages are inserted next to
their product families. Body typography replicates the source pages:
Aptos 11.04 pt, 14.52 pt leading, table rows 17.52 pt, bullets 14.88 pt.
"""
import os
import sys

import pymupdf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data
import banner

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = r"C:\Users\kbdar\Downloads\Weltorque cat (1).pdf"
OUT = r"C:\Users\kbdar\Downloads\Weltorque cat (updated).pdf"
REG = os.path.join(ROOT, "work", "fonts", "Aptos.ttf")
BOLD = os.path.join(ROOT, "work", "fonts", "Aptos-Bold.ttf")

W, H = 595.32, 841.92
X = 49.68
RIGHT = 545.64
SIZE = 11.04
ASC = 0.93896484375
LINE = 14.52
ROW = 17.52
BULLET = 14.88
IMG = pymupdf.Rect(49.7, 72.0, 504.3, 375.0)
BODY_TOP = 376.08

_fr = pymupdf.Font(fontfile=REG)
_fb = pymupdf.Font(fontfile=BOLD)


def wrap(text, width, bold=False):
    f = _fb if bold else _fr
    words, lines, cur = text.split(), [], ""
    for wd in words:
        t = (cur + " " + wd).strip()
        if f.text_length(t, SIZE) <= width or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = wd
    if cur:
        lines.append(cur)
    return lines


def put(page, x, top, s, bold=False):
    page.insert_text((x, top + ASC * SIZE), s, fontsize=SIZE,
                     fontname="aptos-b" if bold else "aptos", color=(0, 0, 0))


def build_banner(p, path):
    p = dict(p)
    p["note"] = data.NOTE_TEXT
    return banner.render(p, path)


def add_product_page(doc, p, banner_path):
    page = doc.new_page(width=W, height=H)
    page.insert_font(fontname="aptos", fontfile=REG)
    page.insert_font(fontname="aptos-b", fontfile=BOLD)
    page.insert_image(IMG, filename=banner_path)

    value_x = 120.26 if p["family"] in ("nut", "lhnut", "nyloc", "washer", "rivet",
                                        "floating", "fixed") else 132.62

    y = BODY_TOP
    put(page, X, y, "Technical description", bold=True)
    y += LINE

    for para in p["body"]:
        for ln in wrap(para, RIGHT - X):
            put(page, X, y, ln)
            y += LINE

    y += LINE  # spacer before specifications
    put(page, X, y, "Technical specifications", bold=True)
    y += 16.74
    put(page, 51.84, y, "Parameter", bold=True)
    put(page, value_x, y, "Specification", bold=True)
    y += ROW
    for label, value in p["specs"]:
        put(page, 51.84, y, label)
        # Word's tab layout collapses to a space when the label runs past the stop
        lw = _fr.text_length(label, SIZE)
        vx = value_x if 51.84 + lw + 3.0 <= value_x else 51.84 + lw + 3.2
        put(page, vx, y, value)
        y += ROW

    y += 16.74
    put(page, X, y, "Common applications", bold=True)
    y += 14.40
    for item in p["uses"]:
        put(page, 67.70, y, "\u2022")
        put(page, 85.70, y, item)
        y += BULLET

    return page


def main():
    pages = data.build_pages()
    groups = {}
    for anchor, p in pages:
        groups.setdefault(anchor if anchor is not None else 41, []).append(p)

    bdir = os.path.join(ROOT, "work", "out", "banners")
    os.makedirs(bdir, exist_ok=True)
    print("rendering", len(pages), "banners ...")
    for _, p in pages:
        build_banner(p, os.path.join(bdir, p["key"] + ".jpg"))
    print("banners done")

    src = pymupdf.open(SRC)
    out = pymupdf.open()
    order = []
    for i in range(src.page_count):
        out.insert_pdf(src, from_page=i, to_page=i)
        order.append(src[i].get_text().split("\n")[0][:40])
        for p in groups.get(i + 1, []):
            bpath = os.path.join(bdir, p["key"] + ".jpg")
            add_product_page(out, p, bpath)
            order.append("NEW: " + p["title"])

    meta = src.metadata or {}
    meta["title"] = "WELTORQUE Product Catalogue"
    # Font subsetting in PyMuPDF 2.1 drops ToUnicode entries for non-ASCII
    # glyphs (e.g. x, bullet), so keep the full embedded fonts for clean
    # text extraction and search.
    try:
        out.set_metadata(meta)
    except Exception:
        pass
    out.save(OUT, garbage=3, deflate=True)
    print("saved", OUT, "pages:", out.page_count)

    with open(os.path.join(ROOT, "work", "page_order.txt"), "w", encoding="utf-8") as fh:
        for n, title in enumerate(order, 1):
            fh.write(f"{n:03d}  {title}\n")


if __name__ == "__main__":
    main()
