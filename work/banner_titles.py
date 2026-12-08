from PIL import Image, ImageDraw
import os, sys
sys.path.insert(0, 'work')
from build_new_media import MAPPING, PAGE_BY_KEY

cell_w, cell_h = 620, 150
cols = 3
rows = (len(MAPPING) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cell_w, rows * cell_h), 'white')
d = ImageDraw.Draw(sheet)
for i, (pid, key) in enumerate(MAPPING):
    im = Image.open(f'public/products/catalog/{key}.jpg').convert('RGB')
    head = im.crop((0, 0, im.width, int(im.height * 0.13)))
    head.thumbnail((cell_w - 12, cell_h - 26))
    x = (i % cols) * cell_w
    y = (i // cols) * cell_h
    sheet.paste(head, (x + 6, y + 2))
    d.text((x + 6, y + cell_h - 20), f'{pid} p{PAGE_BY_KEY.get(key,"?")} {key}', fill=(0, 0, 0))
sheet.save('work/out/banner_titles.jpg', quality=88)
print(sheet.size)
