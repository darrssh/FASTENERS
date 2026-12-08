import re
s = open('src/data/products.ts', encoding='utf-8').read()
i = s.index('"id": "e84"')
j = s.index('"id": "e85"')
print(s[i-4:j-4])
