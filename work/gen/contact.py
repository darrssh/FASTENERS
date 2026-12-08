import os, sys
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data

pages = data.build_pages()
keys = [p["key"] for _, p in pages]
bdir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "out", "banners")

cols, cw = 3, 500
ch = int(cw * 1024 / 1536) + 16
half = (len(keys) + 1) // 2
for part, chunk in enumerate((keys[:half], keys[half:])):
    rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cw, rows * ch), "white")
    d = ImageDraw.Draw(sheet)
    for i, k in enumerate(chunk):
        im = Image.open(os.path.join(bdir, k + ".jpg")).convert("RGB").resize((cw, cw * 2 // 3), Image.LANCZOS)
        x = (i % cols) * cw
        y = (i // cols) * ch
        sheet.paste(im, (x, y))
        d.text((x + 4, y + ch - 14), k, fill=(180, 0, 0))
    p = os.path.join(os.path.dirname(bdir), f"sheet{part}.png")
    sheet.save(p)
    print(p, sheet.size)
