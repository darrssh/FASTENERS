import re
s = open('src/data/products.ts', encoding='utf-8').read()
for pid in ['e104','e108','e105','e126','e129','e84']:
    i = s.index('"id": "%s"' % pid)
    j = s.find('"id":', i + 1)
    chunk = s[i:j if j > 0 else len(s)]
    print('====', pid)
    m = re.search(r'"specs": \[(.*?)\n    \],', chunk, re.S)
    print(m.group(1)[:1800] if m else 'no specs')
