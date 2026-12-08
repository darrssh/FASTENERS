import re

s = open('src/data/products.ts', encoding='utf-8').read()
pat = re.compile(r'\{\s*"id": "([^"]+)",\s*"sku": "([^"]*)",\s*"name": "([^"]+)",\s*"slug": "([^"]+)"')
for m in pat.finditer(s):
    print(m.group(1), m.group(2), '|', m.group(3), '|', m.group(4))
print('count', len(pat.findall(s)))
