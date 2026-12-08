# -*- coding: utf-8 -*-
"""Copy catalogue banners and build cropped overview photos for the 48 new SKUs."""
from __future__ import annotations

import os
import shutil
import sys

import numpy as np
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "work", "gen"))
import data  # noqa: E402

BANNER_DIR = os.path.join(ROOT, "work", "out", "banners")
PHOTO_DIR = os.path.join(ROOT, "work", "photos")
CATALOG_DIR = os.path.join(ROOT, "public", "products", "catalog")
OVERVIEW_DIR = os.path.join(CATALOG_DIR, "overview", "Images")

# product id -> banner key (matches work/page_order.txt and data.py)
MAPPING = [
    ("e84", "washer-m2"),
    ("e85", "truss-m3x10"), ("e86", "truss-m3x12"), ("e87", "truss-m3x16"), ("e88", "truss-m3x20"),
    ("e89", "slot-m3x10"), ("e90", "slot-m3x12"), ("e91", "slot-m3x16"), ("e92", "slot-m3x20"),
    ("e93", "washer-m3"), ("e94", "rivet-m3"),
    ("e95", "truss-m4x10"), ("e96", "truss-m4x12"), ("e97", "truss-m4x16"), ("e98", "truss-m4x20"),
    ("e99", "slot-m4x10"), ("e100", "slot-m4x12"), ("e101", "slot-m4x16"), ("e102", "slot-m4x20"),
    ("e103", "lhnut-m4"), ("e104", "nyloc-m4"), ("e105", "floating-m4"),
    ("e106", "fixed-m4"), ("e107", "washer-m4"), ("e108", "rivet-m4"),
    ("e109", "lhnut-m6"), ("e110", "nyloc-m6"), ("e111", "floating-m6"),
    ("e112", "fixed-m6"), ("e113", "washer-m6"), ("e114", "rivet-m6"),
    ("e115", "csk-m6x10"), ("e116", "csk-m6x12"), ("e117", "csk-m6x15"),
    ("e118", "csk-m6x20"), ("e119", "csk-m6x25"),
    ("e120", "lhnut-m8"), ("e121", "nyloc-m8"), ("e122", "floating-m8"),
    ("e123", "fixed-m8"), ("e124", "washer-m8"), ("e125", "rivet-m8"),
    ("e126", "spherical-bearing"), ("e127", "rod-eblm"), ("e128", "rod-ebrm"),
    ("e129", "qt-stud"), ("e130", "qt-receptacle"), ("e131", "qt-retainer"),
]

PAGE_BY_KEY = {
    "truss-m3x10": 11, "truss-m3x12": 12, "truss-m3x16": 13, "truss-m3x20": 14,
    "slot-m3x10": 15, "slot-m3x12": 16, "slot-m3x16": 17, "slot-m3x20": 18,
    "truss-m4x10": 26, "truss-m4x12": 27, "truss-m4x16": 28, "truss-m4x20": 29,
    "slot-m4x10": 30, "slot-m4x12": 31, "slot-m4x16": 32, "slot-m4x20": 33,
    "csk-m6x10": 41, "csk-m6x12": 42, "csk-m6x15": 43, "csk-m6x20": 44, "csk-m6x25": 45,
    "washer-m2": 59, "washer-m3": 61, "rivet-m3": 62,
    "lhnut-m4": 64, "nyloc-m4": 65, "floating-m4": 66, "fixed-m4": 67, "washer-m4": 68, "rivet-m4": 69,
    "lhnut-m6": 71, "nyloc-m6": 72, "floating-m6": 73, "fixed-m6": 74, "washer-m6": 75, "rivet-m6": 76,
    "lhnut-m8": 78, "nyloc-m8": 79, "floating-m8": 80, "fixed-m8": 81, "washer-m8": 82, "rivet-m8": 83,
    "spherical-bearing": 84, "rod-eblm": 85, "rod-ebrm": 86,
    "qt-stud": 87, "qt-receptacle": 88, "qt-retainer": 89,
}


def prep_photo(name: str) -> Image.Image:
    """Same normalisation used by work/gen/banner.py."""
    im = Image.open(os.path.join(PHOTO_DIR, name + ".jpg")).convert("RGB")
    im = ImageOps.exif_transpose(im)
    a = np.asarray(im).astype("float32")
    border = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3),
                             a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.maximum(np.median(border, axis=0), 205)
    a = np.clip(a * (255.0 / bg), 0, 255)
    im = Image.fromarray(a.astype("uint8"))
    g = np.asarray(im).min(axis=2)
    ys, xs = np.where(g < 246)
    if len(xs):
        pad = 4
        im = im.crop((max(0, xs.min() - pad), max(0, ys.min() - pad),
                      min(im.width, xs.max() + pad + 1), min(im.height, ys.max() + pad + 1)))
    return im


def overview(name: str, margin_ratio: float = 0.05, min_side: int = 640) -> Image.Image:
    im = prep_photo(name)
    if max(im.size) < min_side:
        scale = min_side / max(im.size)
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    # pad with clean white so the product has breathing room, like the existing crops
    pad = int(round(max(im.width, im.height) * margin_ratio))
    canvas = Image.new("RGB", (im.width + pad * 2, im.height + pad * 2), "white")
    canvas.paste(im, (pad, pad))
    return canvas


def main() -> None:
    os.makedirs(CATALOG_DIR, exist_ok=True)
    os.makedirs(OVERVIEW_DIR, exist_ok=True)

    pages = {p[1]["key"]: p[1] for p in data.build_pages()}
    missing_keys = [k for _, k in MAPPING if k not in pages]
    if missing_keys:
        raise SystemExit(f"missing page data: {missing_keys}")

    for pid, key in MAPPING:
        src = os.path.join(BANNER_DIR, key + ".jpg")
        if not os.path.exists(src):
            raise SystemExit(f"missing banner: {src}")
        shutil.copyfile(src, os.path.join(CATALOG_DIR, key + ".jpg"))

        photo = pages[key]["photo"]
        img = overview(photo)
        dest = os.path.join(OVERVIEW_DIR, key + ".jpg")
        img.save(dest, quality=92, subsampling=1, optimize=True)
        print(f"{pid} -> {key} (p.{PAGE_BY_KEY[key]}) banner {os.path.getsize(src)//1024} KB, overview {img.size}")

    print(f"done: {len(MAPPING)} products")


if __name__ == "__main__":
    main()
