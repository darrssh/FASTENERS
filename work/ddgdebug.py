import re, urllib.parse, urllib.request
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
def get(url, referer=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9",
        **({"Referer": referer} if referer else {})})
    r = urllib.request.urlopen(req, timeout=30)
    return r.status, r.read()
q = "din 125 washer"
st, html = get("https://duckduckgo.com/?q=" + urllib.parse.quote(q) + "&iax=images&ia=images")
print("html", st, len(html))
s = html.decode("utf-8", "ignore")
print([m for m in re.findall(r'vqd[^,;]{0,40}', s)][:5])
m = re.search(r'vqd=["\']?([\d-]+)', s)
print("vqd", m.group(1) if m else None)
if m:
    u = ("https://duckduckgo.com/i.js?l=us-en&o=json&q=" + urllib.parse.quote(q) + "&vqd=" + m.group(1) + "&f=,,,&p=1")
    try:
        st2, d = get(u, referer="https://duckduckgo.com/")
        print("ijs", st2, len(d), d[:300])
    except Exception as e:
        print("err", e, getattr(e, 'read', lambda: b'')()[:300])
