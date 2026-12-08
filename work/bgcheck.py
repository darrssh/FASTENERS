from PIL import Image
import numpy as np, glob, os

for f in sorted(glob.glob("work/photos/*.jpg")):
    a = np.array(Image.open(f).convert("RGB")).astype(int)
    h, w, _ = a.shape
    corners = np.concatenate([a[:12, :12].reshape(-1, 3), a[:12, -12:].reshape(-1, 3),
                              a[-12:, :12].reshape(-1, 3), a[-12:, -12:].reshape(-1, 3)])
    print(os.path.basename(f), (w, h), "bg", np.median(corners, axis=0).astype(int),
          "p1", np.percentile(a.reshape(-1, 3), 1, axis=0).astype(int))
