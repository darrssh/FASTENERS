import json, re, sys, urllib.parse, urllib.request, os

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")

def get(url, referer=None, timeout=30):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "*/*",
        "Accept-Language": "en-US,en;q=0.9",
        **({"Referer": referer} if referer else {}),
    })
    return urllib.request.urlopen(req, timeout=timeout).read()

def ddg_images(q, n=30):
    html = get("https://duckduckgo.com/?q=" + urllib.parse.quote(q) + "&iax=images&ia=images").decode("utf-8", "ignore")
    m = re.search(r'vqd=["\']?([\d-]+)', html)
    if not m:
        raise RuntimeError("no vqd")
    vqd = m.group(1)
    url = ("https://duckduckgo.com/i.js?l=us-en&o=json&q=" + urllib.parse.quote(q)
           + "&vqd=" + vqd + "&f=,,,&p=1")
    data = json.loads(get(url, referer="https://duckduckgo.com/").decode("utf-8", "ignore"))
    return data.get("results", [])[:n]

if __name__ == "__main__":
    q = " ".join(sys.argv[1:])
    outdir = os.path.join("work", "cand", re.sub(r"\W+", "_", q)[:40])
    os.makedirs(outdir, exist_ok=True)
    res = ddg_images(q)
    print(len(res), "results ->", outdir)
    lines = []
    for i, r in enumerate(res):
        print(i, r.get("width"), r.get("height"), r.get("image"))
        lines.append(f"{i}\t{r.get('image')}\t{r.get('thumbnail')}")
    open(os.path.join(outdir, "urls.tsv"), "w", encoding="utf-8").write("\n".join(lines))
