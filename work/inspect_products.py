import re
s = open('src/data/products.ts', encoding='utf-8').read()
for pid in ['e104','e108','e114','e125','e105','e126','e129']:
    i = s.index('"id": "%s"' % pid)
    j = s.find('"id":', i + 1)
    chunk = s[i:j if j > 0 else len(s)]
    print('====', pid)
    for key in ['name','standard','grade','material','fastenerType','shortDescription','fullDescription','catalogPage','images']:
        m = re.search(r'"%s": (\[[^]]*\]|"[^"]*"|null|\d+)' % key, chunk, re.S)
        print(key, ':', (m.group(1)[:500] if m else '-'))
