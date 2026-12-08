import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data, banner

pages = data.build_pages()
want = [w.lower() for w in (sys.argv[1:] or ["washer-m2", "truss-m3x10", "nyloc-m4", "rivet-m4"])]
for anchor, p in pages:
    if p["key"] in want:
        p = dict(p)
        p["note"] = data.NOTE_TEXT
        out = os.path.join(banner.OUT_DIR, p["key"] + ".jpg")
        banner.render(p, out)
        print("wrote", out)
