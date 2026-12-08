import pymupdf, sys, os

doc = pymupdf.open(r"C:\Users\kbdar\Downloads\Weltorque cat (updated).pdf")
outdir = r"C:\Darshh\BOLTEXPERIENCE\work\qa"
os.makedirs(outdir, exist_ok=True)
for n in [int(x) for x in sys.argv[1:]]:
    page = doc[n - 1]
    pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
    p = os.path.join(outdir, f"p{n:03d}.png")
    pix.save(p)
    print(p)
