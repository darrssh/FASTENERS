import pymupdf
import numpy as np

src = pymupdf.open(r"C:\Users\kbdar\Downloads\Weltorque cat (1).pdf")
out = pymupdf.open(r"C:\Users\kbdar\Downloads\Weltorque cat (updated).pdf")

mapping = {}
for i in range(1, 11):
    mapping[i] = i
for i, n in zip(range(11, 18), range(19, 26)):
    mapping[i] = n
for i, n in zip(range(18, 25), range(34, 41)):
    mapping[i] = n
for i, n in zip(range(25, 37), range(46, 58)):
    mapping[i] = n
mapping[37] = 58
mapping[38] = 60
mapping[39] = 63
mapping[40] = 70
mapping[41] = 77

worst = []
for s, n in mapping.items():
    a = np.frombuffer(src[s - 1].get_pixmap(matrix=pymupdf.Matrix(1, 1), alpha=False).samples,
                      dtype=np.uint8).astype(int)
    b = np.frombuffer(out[n - 1].get_pixmap(matrix=pymupdf.Matrix(1, 1), alpha=False).samples,
                      dtype=np.uint8).astype(int)
    d = np.abs(a - b)
    worst.append((d.max(), round(d.mean(), 4), s, n))
worst.sort(reverse=True)
for w in worst[:10]:
    print(w)
print("pages", len(out), "checked", len(worst))
