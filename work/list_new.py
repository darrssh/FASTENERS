import re
s = open('src/data/products.ts', encoding='utf-8').read()
pat = re.compile(r'\{\s*"id": "([^"]+)"')
matches = list(pat.finditer(s))
for i, m in enumerate(matches):
    pid = m.group(1)
    if int(pid[1:]) < 84:
        continue
    chunk = s[m.start(): matches[i+1].start() if i+1 < len(matches) else len(s)]
    def f(name, default=''):
        hit = re.search(r'"%s": "([^"]*)"' % name, chunk)
        return hit.group(1) if hit else default
    print(pid, '|', f('name'), '|', f('slug'), '|', f('category'), '|', f('fastenerType'), '|', f('grade'), '|', f('standard'), '|', f('images'), '| page', re.search(r'"catalogPage": (\d+)', chunk).group(1) if re.search(r'"catalogPage": (\d+)', chunk) else '-')
