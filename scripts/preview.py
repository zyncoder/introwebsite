"""Make each essay's link preview, a wide version of its magazine cover, at public/writing/<slug>/preview.jpg

    python3 scripts/preview.py

Titles, fonts and colours come from content/essays/index.ts. Needs numpy and Pillow.
"""
import re
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

W, H, SCALE = 1200, 630, 2
FONTS = {
    "title-gothic": ("public/assets/fonts/grenze-gotisch/grenze-gotisch-latin-600-normal.woff2", 0.86),
    "title-fell": ("public/assets/fonts/im-fell-double-pica/im-fell-double-pica-latin-400-normal.woff2", 0.95),
}
# Essays whose picture should fill the preview: file and the box to use. The rest get their cover art on the right.
WIDE = {"virtue-of-a-coward": ("green-knight.jpg", (0, 30, 1924, 1040))}


def halftone(im, w, h, pitch=13):
    im = ImageOps.fit(im.convert("L"), (w, h), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=(1, 2)).filter(ImageFilter.UnsharpMask(6, 120, 0))
    grey = (np.asarray(im) / 255.0) ** 0.5
    y, x = np.mgrid[:h, :w]
    grey += 0.55 * np.clip(1 - y / (h * 0.62), 0, 1)  # clear the sky for the title
    k = 2 * np.pi / pitch / np.sqrt(2)
    screen = (np.cos(k * (x + y)) + np.cos(k * (y - x))) / 4 + 0.5
    return Image.fromarray((np.clip((screen - grey) * pitch * 0.9 + 0.5, 0, 1) * 255).astype("uint8"))


def preview(number, slug, title, face, stock, ink):
    w, h = W * SCALE, H * SCALE
    folder = Path("public/writing") / slug
    im = Image.new("RGB", (w, h), stock)
    if slug in WIDE:
        name, box = WIDE[slug]
        im.paste("#010101", mask=halftone(Image.open(folder / name).crop(box), w, h))
    else:
        art = Image.open(folder / "cover.webp").getchannel("A")
        # Keep the drawing and drop the paper's faint dots around it
        drawn = art.filter(ImageFilter.GaussianBlur(9)).point(lambda v: 255 if v > 46 else 0).filter(ImageFilter.GaussianBlur(3))
        art = ImageChops.multiply(art, drawn).crop(drawn.getbbox())
        tall = int(h * 0.97)
        art = art.resize((art.width * tall // art.height, tall), Image.LANCZOS)
        im.paste("#010101", (w - art.width - 90 * SCALE, h - tall), art)
    # The fold
    x = np.arange(w) / SCALE
    dark = Image.fromarray(np.tile((np.clip(1 - x / 16, 0, 1) * 115).astype("uint8"), (h, 1)))
    light = Image.fromarray(np.tile((np.exp(-((x - 21) / 7) ** 2) * 75).astype("uint8"), (h, 1)))
    im.paste("#1d1a12", mask=dark)
    im.paste("#f6eed6", mask=light)
    file, leading = FONTS[face]
    words = f"{number}. {title}".split()
    # Two lines, split where they come out most even
    font = ImageFont.truetype(file, 100)
    lines = min(([" ".join(words[:i]), " ".join(words[i:])] for i in range(2, len(words))), key=lambda ls: max(map(font.getlength, ls)))
    size = min(100 * 640 * SCALE / max(map(font.getlength, lines)), 168 * SCALE)
    font = ImageFont.truetype(file, int(size))
    d = ImageDraw.Draw(im)
    for i, line in enumerate(lines):
        d.text((64 * SCALE, 48 * SCALE + (0.78 + i * leading) * size), line, font=font, fill=ink, anchor="ls")
    im.resize((W, H), Image.LANCZOS).save(folder / "preview.jpg", quality=80, optimize=True, progressive=True)


source = Path("content/essays/index.ts").read_text()
fields = re.findall(r'slug: "(.+?)",\s*title: "(.+?)",.*?titleFont: "(.+?)",\s*stock: "(.+?)",\s*ink: "(.+?)"', source, re.S)
for n, essay in enumerate(fields, 1):
    preview(n, *essay)
    print(essay[0])
