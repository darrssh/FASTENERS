import pymupdf, json, sys

doc = pymupdf.open(r"C:\Users\kbdar\Downloads\Weltorque cat (1).pdf")
for pno in (10, 24, 38):
    page = doc[pno]
    print("=" * 30, "PAGE", pno + 1, "rect", page.rect)
    d = page.get_text("dict")
    for b in d["blocks"]:
        if b["type"] != 0:
            print("IMAGE block", [round(v, 1) for v in b["bbox"]])
            continue
        for l in b["lines"]:
            spans = l["spans"]
            t = "".join(s["text"] for s in spans)
            s0 = spans[0]
            print(f"  y={l['bbox'][1]:7.2f} x={l['bbox'][0]:7.2f} size={s0['size']:5.2f} "
                  f"font={s0['font']:<22} flags={s0['flags']} | {t}")
