"""Make the newsstand's materials: python3 scripts/stall.py

wall.webp: yellowed newspaper sheets, set with the site's own essays, pasted over one another.
wood.webp: grey planks, coloured in CSS by background-blend-mode: multiply.
Both are seamless tiles. Needs Pillow and numpy.
"""
import re
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

rng = np.random.default_rng(5)
FELL = next(Path("public/assets/fonts").glob("im-fell*/*.woff2"))


def noise(h, w, sx, sy):
    """Seamless noise with features about w/sx by h/sy pixels, scaled to unit deviation."""
    fy, fx = np.meshgrid(np.fft.fftfreq(h) * h, np.fft.fftfreq(w) * w, indexing="ij")
    field = np.fft.fft2(rng.standard_normal((h, w))) * np.exp(-((fx / sx) ** 2 + (fy / sy) ** 2))
    field = np.fft.ifft2(field).real
    return field / field.std()


def essays():
    for path in sorted(Path("content/essays").glob("*.mdx")):
        text = re.sub(r"<Figure.*?(</Figure>|/>)", " ", path.read_text(), flags=re.S)
        text = re.sub(r"^(import|export).*$|<[^>]+>|\{[^}]*\}|[*_#>]|\]\([^)]*\)|\[", " ", text, flags=re.M)
        yield path.stem.replace("-", " ").title().replace(" Of ", " of ").replace(" A ", " a "), text.split()


def sheet(title, words, w, h):
    """One newspaper page: a headline over justified columns."""
    page = Image.new("L", (w, h), 255)
    d = ImageDraw.Draw(page)
    head = ImageFont.truetype(FELL, 100)
    head = ImageFont.truetype(FELL, int(100 * (w - 60) / head.getlength(title)))
    d.text((w / 2, 24), title, font=head, fill=40, anchor="ma")
    top = 24 + int(head.size * 1.25)
    d.line((30, top, w - 30, top), fill=60, width=2)
    d.line((30, top + 5, w - 30, top + 5), fill=60)
    font = ImageFont.truetype(FELL, 15)
    columns, gutter = 4, 18
    cw = (w - 60 - gutter * (columns - 1)) / columns
    k = int(rng.integers(len(words)))
    for c in range(columns):
        x, y = 30 + c * (cw + gutter), top + 16
        if c:
            d.line((x - gutter / 2, y, x - gutter / 2, h - 24), fill=120)
        while y < h - 36:
            line = []
            while font.getlength(" ".join(line + [words[k % len(words)]])) < cw:
                line.append(words[k % len(words)])
                k += 1
            space = (cw - sum(font.getlength(s) for s in line)) / max(1, len(line) - 1)
            at = x
            for s in line:
                d.text((at, y), s, font=font, fill=50)
                at += font.getlength(s) + space
            y += 18
    return page


def wall(w=1500, h=1100):
    out = Image.new("RGB", (w, h), (196, 164, 108))
    texts = list(essays())
    n = 0
    for gy in range(2):
        for gx in range(3):
            sw, sh = 640, 700
            ink = np.asarray(sheet(*texts[n % len(texts)], sw, sh)) / 255
            n += 1
            tone = np.array([214, 184, 128]) * rng.uniform(0.86, 1.06) * np.array([1, rng.uniform(0.97, 1.01), rng.uniform(0.9, 1.04)])
            worn = np.clip(0.36 + 0.09 * noise(sh, sw, 5, 5), 0.12, 0.6)[..., None]  # faded ink
            y, x = np.mgrid[:sh, :sw]
            edge = np.minimum.reduce([x, y, sw - x, sh - y]) / 60
            rgb = tone * (1 - (1 - ink[..., None]) * worn) * (1 - 0.2 * np.exp(-edge))[..., None]
            page = Image.fromarray(np.clip(rgb, 0, 255).astype("uint8")).convert("RGBA")
            angle = rng.uniform(-5, 5) + (90 if n == 5 else 0)
            page = page.rotate(angle, expand=True, resample=Image.BICUBIC)
            shade = Image.new("RGBA", page.size, (50, 28, 8, 0))
            shade.putalpha(page.getchannel("A").filter(ImageFilter.GaussianBlur(5)).point(lambda v: v * 0.5))
            px, py = int(gx * w / 3 + rng.integers(-60, 60)), int(gy * h / 2 + rng.integers(-60, 60))
            for dx in (-w, 0, w):
                for dy in (-h, 0, h):
                    out.paste(shade, (px + dx + 2, py + dy + 4), shade)
                    out.paste(page, (px + dx, py + dy), page)
    a = np.asarray(out).astype(float)
    a *= (1 + 0.03 * noise(h, w, 260, 260) + 0.05 * noise(h, w, 6, 5))[..., None]
    brown = np.clip(0.16 * noise(h, w, 4, 4), 0, 0.4)[..., None]
    a += (np.array([120, 78, 36]) - a) * brown
    Image.fromarray(np.clip(a, 0, 255).astype("uint8")).save("public/assets/stall/wall.webp", quality=50, method=6)


def wood(w=1024, h=480, planks=4):
    grain = noise(h, w, 5, 150) * 9 + noise(h, w, 14, 230) * 8 + noise(h, w, 3, 14) * 8
    y = np.arange(h)[:, None] % (h // planks)
    seam = np.exp(-((y - 1) / 1.6) ** 2) * 120 - np.exp(-((y - 5) / 1.6) ** 2) * 22
    a = 206 + grain - seam + rng.uniform(-9, 9, planks).repeat(h // planks)[:, None]
    a += 30 * np.clip(noise(h, w, 30, 90) - 2.1, 0, 1)  # chipped paint
    Image.fromarray(np.clip(a, 0, 255).astype("uint8")).save("public/assets/stall/wood.webp", quality=60, method=6)


wall()
wood()
