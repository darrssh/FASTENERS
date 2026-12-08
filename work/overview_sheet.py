from PIL import Image, ImageDraw
import os, sys
sys.path.insert(0, 'work')
from build_new_media import MAPPING

ROOT = os.getcwd()
cell_w, cell_h = 320, 240
cols = 6
rows = (len(MAPPING) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cell_w, rows * cell_h), 'white')
d = ImageDraw.Draw(sheet)
for i, (pid, key) in enumerate(MAPPING):
    im = Image.open(os.path.join(ROOT, 'public/products/catalog/overview/Images', key + '.jpg')).convert('RGB')
    im.thumbnail((cell_w - 20, cell_h - 40))
    x = (i % cols) * cell_w
    y = (i // cols) * cell_h
    sheet.paste(im, (x + (cell_w - im.width) // 2, y + 8 + (cell_h - 40 - im.height) // 2))
    d.text((x + 8, y + cell_h - 26), f'{pid}  {key}', fill=(20, 20, 20))
sheet.save('work/out/overview_sheet.jpg', quality=88)
print(sheet.size)
