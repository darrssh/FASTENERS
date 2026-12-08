import re, html, urllib.parse, urllib.request
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"})
    r = urllib.request.urlopen(req, timeout=30)
    return r.status, r.read().decode("utf-8", "ignore")
q = "din 125 washer"
u = ("https://www.bing.com/images/async?q=" + urllib.parse.quote(q) +
     "&first=1&count=35&mkt=en-US&adlt=off&qft=")
st, s = get(u)
print("status", st, len(s))
urls = re.findall(r'murl&quot;:&quot;(.*?)&quot;', s) or re.findall(r'"murl":"(.*?)"', s)
print("n", len(urls))
for x in urls[:10]:
    print(html.unescape(x)[:150])
