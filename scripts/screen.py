"""Turn a screenshot into a 1-bit terminal picture: 480 x 300, lit pixels only.

    python3 scripts/screen.py in.png public/tools/<name>.png left top right bottom [--invert]

The box is the part to show, 16:10. Use --invert for a light screenshot.
Needs numpy and Pillow.
"""
import sys
import numpy as np
from PIL import Image, ImageOps

args = [a for a in sys.argv[1:] if a != "--invert"]
src, dst = args[:2]
im = Image.open(src).convert("L").crop(tuple(map(int, args[2:6]))).resize((480, 300), Image.LANCZOS)
if "--invert" in sys.argv:
    im = ImageOps.invert(im)
grey = np.asarray(ImageOps.autocontrast(im, cutoff=1)) / 255.0
bayer = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])
lit = grey > 0.22 + 0.5 * (np.tile(bayer, (75, 120)) + 0.5) / 16
out = Image.fromarray(lit.astype("uint8"), "P")
out.putpalette([0, 0, 0, 0xF4, 0xE5, 0x00])
out.save(dst, transparency=0, optimize=True, bits=1)
