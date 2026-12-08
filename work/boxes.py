import pymupdf

doc = pymupdf.open(r"C:\Users\kbdar\Downloads\Weltorque cat (1).pdf")
for i, page in enumerate(doc):
    imgs = page.get_images(full=True)
    irects = [d["bbox"] for d in page.get_text("dict")["blocks"] if d["type"] == 1]
    texts = [b for b in page.get_text("dict")["blocks"] if b["type"] == 0]
    first_y = None
    for b in texts:
        ys = [l["bbox"][1] for l in b["lines"] if "".join(s["text"] for s in l["spans"]).strip()]
        if ys:
            first_y = min(ys)
            break
    for r in irects:
        print(f"p{i+1:02d} img {r[0]:6.1f},{r[1]:6.1f} {r[2]-r[0]:6.1f}x{r[3]-r[1]:6.1f} "
              f"firsttext={first_y}")
