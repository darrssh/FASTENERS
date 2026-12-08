from PIL import Image, ImageDraw
import os, sys
sys.path.insert(0, 'work')
from build_new_media import MAPPING

cell_w, cell_h = 320, 230
cols = 6
rows = (len(MAPPING) + cols - 1) // cols
sheet = Image.new('RGB', (cols * cell_w, rows * cell_h), (12, 14, 17))
d = ImageDraw.Draw(sheet)
for i, (pid, key) in enumerate(MAPPING):
    path = f'public/products/renders/{pid}-threequarter.webp'
    im = Image.open(path).convert('RGB')
    im.thumbnail((cell_w - 12, cell_h - 30))
    x = (i % cols) * cell_w
    y = (i // cols) * cell_h
    sheet.paste(im, (x + (cell_w - im.width) // 2, y + 4))
    d.text((x + 8, y + cell_h - 20), f'{pid} {key}', fill=(230, 220, 200))
sheet.save('work/out/render_sheet.jpg', quality=85)
print(sheet.size)
