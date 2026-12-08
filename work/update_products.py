# -*- coding: utf-8 -*-
"""Point the 48 new SKUs at their catalogue banner/overview and add PDF metadata."""
from __future__ import annotations

import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "work", "gen"))
import data  # noqa: E402
from build_new_media import MAPPING, PAGE_BY_KEY  # noqa: E402

PRODUCTS_TS = os.path.join(ROOT, "src", "data", "products.ts")

pages = {p[1]["key"]: p[1] for p in data.build_pages()}
key_by_id = dict(MAPPING)

src = open(PRODUCTS_TS, encoding="utf-8").read()

# Split into records from e84 onwards. Each record starts with '  {\n    "id":'.
start = src.index('  {\n    "id": "e84"')
array_end = src.index('\n];', start)
head, tail, suffix = src[:start], src[start:array_end], src[array_end:]
records = re.split(r"(?=\n  \{\n    \"id\": \"e8|\n  \{\n    \"id\": \"e9|\n  \{\n    \"id\": \"e1)", tail)
# normalize split: first element is e84 record start
rebuilt = []
changed = 0
for rec in records:
    m = re.match(r'\s*\{\s*\n    "id": "([^"]+)"', rec)
    if not m:
        rebuilt.append(rec)
        continue
    pid = m.group(1)
    if pid not in key_by_id:
        rebuilt.append(rec)
        continue
    key = key_by_id[pid]
    page = pages[key]
    page_no = PAGE_BY_KEY[key]
    banner = f"/products/catalog/{key}.jpg"

    # 1) images
    rec, n_img = re.subn(r'"images": \[\s*"[^"]*"\s*\]',
                         '"images": [\n      ' + json.dumps(banner, ensure_ascii=False) + '\n    ]',
                         rec, count=1)
    if n_img != 1:
        raise SystemExit(f"{pid}: images block not found")

    # 2) drop existing catalogue metadata / generic applications
    rec = re.sub(r',\n    "catalogPage": \d+', '', rec)
    rec = re.sub(r',\n    "catalogIntro": "(?:[^"\\]|\\.)*"', '', rec)
    rec = re.sub(r',\n    "applications": \[.*?\n    \]', '', rec, flags=re.S)

    # 3) append fresh metadata before the closing brace of the record
    intro = json.dumps(page["desc"], ensure_ascii=False)
    uses = page["uses"]
    block = [f'    "catalogPage": {page_no},',
             f'    "catalogIntro": {intro},',
             '    "applications": [']
    for i, use in enumerate(uses):
        comma = ',' if i < len(uses) - 1 else ''
        block.append(f'      {json.dumps(use, ensure_ascii=False)}{comma}')
    block.append('    ]')

    close = rec.rfind('\n  }')
    if close < 0:
        raise SystemExit(f"{pid}: record close not found")
    rec = rec[:close] + ',\n' + '\n'.join(block) + rec[close:]
    rebuilt.append(rec)
    changed += 1

out = head + ''.join(rebuilt) + suffix
open(PRODUCTS_TS, 'w', encoding='utf-8', newline='\n').write(out)
print(f"updated {changed} records")
