import re
s = open('src/data/products.ts', encoding='utf-8').read()
pat = re.compile(r'\{\s*"id": "([^"]+)"')
matches = list(pat.finditer(s))
for i, m in enumerate(matches):
    chunk = s[m.start(): matches[i+1].start() if i+1 < len(matches) else len(s)]
    pid = m.group(1)
    name = re.search(r'"name": "([^"]*)"', chunk).group(1)
    imgs = re.search(r'"images": \[(.*?)\]', chunk, re.S)
    imglist = re.findall(r'"([^"]+)"', imgs.group(1)) if imgs else []
    page = re.search(r'"catalogPage": (\d+)', chunk)
    print(pid, '|', name, '|', page.group(1) if page else '-', '|', ' ; '.join(imglist))
