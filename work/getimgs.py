import os, re, html, sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")

def get(url, referer=None, timeout=25):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA, "Accept": "image/avif,image/webp,image/*,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        **({"Referer": referer} if referer else {}),
    })
    return urllib.request.urlopen(req, timeout=timeout).read()

def bing(q, n=40):
    u = ("https://www.bing.com/images/async?q=" + urllib.parse.quote(q) +
         "&first=1&count=%d&mkt=en-US&adlt=off&qft=" % n)
    s = get(u).decode("utf-8", "ignore")
    pairs = re.findall(r'murl&quot;:&quot;(.*?)&quot;.*?(?:turl&quot;:&quot;(.*?)&quot;)?', s)
    urls, seen = [], set()
    for m in re.findall(r'murl&quot;:&quot;(.*?)&quot;', s):
        m = html.unescape(m)
        if m not in seen:
            seen.add(m); urls.append(m)
    return urls

def slug(q):
    return re.sub(r"\W+", "_", q).strip("_")[:60]

def fetch(query, n=40, outroot="work/cand"):
    d = os.path.join(outroot, slug(query))
    os.makedirs(d, exist_ok=True)
    urls = bing(query, n)
    meta = []
    idx = 0
    for u in urls:
        if len(meta) >= 12:
            break
        try:
            b = get(u, referer="https://www.bing.com/")
            im = Image.open(io.BytesIO(b))
            if im.width < 350 or im.height < 250:
                continue
            im = im.convert("RGB")
            p = os.path.join(d, f"{idx:02d}.jpg")
            im.save(p, quality=92)
            meta.append({"file": p, "url": u, "w": im.width, "h": im.height})
            idx += 1
        except Exception as e:
            continue
    with open(os.path.join(d, "meta.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=1)
    sheet(d, meta)
    print(d, len(meta), "images")

def sheet(d, meta, cols=4, cell=300):
    rows = (len(meta) + cols - 1) // cols
    W, H = cols * cell, rows * (cell + 24)
    sh = Image.new("RGB", (W, H), "white")
    dr = ImageDraw.Draw(sh)
    for i, m in enumerate(meta):
        im = Image.open(m["file"]).convert("RGB")
        im.thumbnail((cell - 8, cell - 8))
        x = (i % cols) * cell + (cell - im.width) // 2
        y = (i // cols) * (cell + 24) + (cell - im.height) // 2
        sh.paste(im, (x, y))
        dr.rectangle([(i % cols) * cell, (i // cols) * (cell + 24), (i % cols) * cell + cell - 1,
                      (i // cols) * (cell + 24) + cell - 1], outline=(220, 220, 220))
        dr.text(((i % cols) * cell + 4, (i // cols) * (cell + 24) + cell + 4), f"{i}", fill=(200, 0, 0))
    sh.save(os.path.join(d, "sheet.png"))

if __name__ == "__main__":
    fetch(" ".join(sys.argv[1:]))
