"""Turn a picture into a halftone magazine cover: black dots on transparent, 3:4.

    python3 scripts/cover.py in.jpg public/writing/<slug>/cover.webp [left top right bottom]

The optional box is the part of the picture to use. Needs numpy and Pillow.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps

W, H, PITCH = 1080, 1440, 8.5
src, dst, *box = sys.argv[1:]
im = Image.open(src).convert("L")
if box:
    im = im.crop(tuple(map(int, box)))
im = ImageOps.fit(im, (W, H), Image.LANCZOS)
im = ImageOps.autocontrast(im, cutoff=(1, 2)).filter(ImageFilter.UnsharpMask(6, 120, 0))
grey = (np.asarray(im) / 255.0) ** 0.62
y, x = np.mgrid[:H, :W]
k = 2 * np.pi / PITCH / np.sqrt(2)
screen = (np.cos(k * (x + y)) + np.cos(k * (y - x))) / 4 + 0.5
ink = np.clip((screen - grey) * PITCH * 0.9 + 0.5, 0, 1)
out = Image.new("LA", (W, H))
out.putalpha(Image.fromarray((ink * 255).astype("uint8")))
out.save(dst, quality=55, method=6)
