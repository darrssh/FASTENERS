import re, json
s = open('src/data/products.ts', encoding='utf-8').read()
start = s.index('"id": "e84"')
chunk = s[start:]
# split records by '"id": "eNN' at 4-space indent
recs = re.split(r'\n  \{\n(?=    "id":)', chunk)
out = []
for r in recs:
    m = re.match(r'\s*"id": "([^"]+)"', r)
    if not m:
        continue
    pid = m.group(1)
    def g(key):
        mm = re.search(r'"%s": (\[[^\]]*\]|"[^"]*"|null|\d+)' % key, r, re.S)
        if not mm:
            return None
        v = mm.group(1)
        try:
            return json.loads(v)
        except Exception:
            return v
    out.append(dict(id=pid, name=g('name'), diameter=g('diameter'), length=g('length'),
                    fastenerType=g('fastenerType'), standard=g('standard'), grade=g('grade'),
                    specs=g('specs'), images=g('images')))
for o in out:
    print(o['id'], '|', o['name'], '|', o['diameter'], '|', o['length'], '|', o['fastenerType'], '|', o['images'])
print('count', len(out))
