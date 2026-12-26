"""Age the covers and spines so they look second-hand: python3 scripts/books.py <pictures folder> public/shelf
Needs numpy, OpenCV and Pillow."""
import sys, zlib
from pathlib import Path
import cv2, numpy as np
from PIL import Image

# A holy man is on this cover, so only its edges get worn
EDGES_ONLY = {"himalayan-yogi-cover"}

source, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

def cloud(rng, h, w, size):
    small = rng.random((max(2, round(h / size)) + 1, max(2, round(w / size)) + 1)).astype(np.float32)
    return cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC)

for path in sorted(source.glob("*-*.png")):
    rng = np.random.default_rng(zlib.crc32(path.stem.encode()))
    sheet = Image.open(path).convert("RGB")
    sheet = sheet.resize((round(sheet.width * 900 / sheet.height), 900), Image.LANCZOS)
    a = np.asarray(sheet).astype(np.float32) / 255
    h, w = a.shape[:2]
    spine = path.stem.endswith("spine")
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    edge = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y))
    corner = np.minimum(np.hypot(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)), 60)
    rough = 0.5 * cloud(rng, h, w, 5) + 0.3 * cloud(rng, h, w, 17) + 0.2 * rng.random((h, w))

    # Print fades and yellows, unevenly
    fade = 0.05 + 0.07 * cloud(rng, h, w, 260)[..., None]
    a = a * (1 - fade) + np.array([0.93, 0.87, 0.74]) * fade
    a *= 0.95 + 0.09 * cloud(rng, h, w, 120)[..., None]

    # Ink rubbed off along the edges, the corners and a few creases, down to the paper
    rub = np.clip((rough - 0.5 - edge / (4 if spine else 6) * 0.16) * 6, 0, 1)
    rub = np.maximum(rub, np.clip((rough + 0.05 - corner / (12 if spine else 22)) * 4, 0, 1))
    for _ in range(3):
        if spine:  # opened too far, too often: lines along the spine
            at = rng.uniform(0.12, 0.88) * w + 2.5 * (cloud(rng, h, 1, 90) - 0.5)
            line = np.abs(x - at) < rng.uniform(0.5, 1.1)
        else:
            a0, b0 = rng.uniform(-0.5, 0.5), rng.choice([rng.uniform(0.02, 0.1), rng.uniform(0.86, 0.97)]) * h
            line = np.abs(y - b0 - a0 * (x - w / 2) - 14 * (cloud(rng, 1, w, 130) - 0.5)) < 0.9
        rub = np.maximum(rub, line * np.clip((rough - 0.36) * 5, 0, 0.75))
    rub = np.maximum(rub, (cloud(rng, h, w, 3) * cloud(rng, h, w, 40) > 0.79) * 0.5)
    if path.stem in EDGES_ONLY:
        rub = rub * np.clip((40 - edge) / 25, 0, 1)
    rub = cv2.GaussianBlur(rub.astype(np.float32), (0, 0), 0.6)[..., None]
    a = a * (1 - rub) + np.array([0.86, 0.81, 0.70]) * rub * (0.9 + 0.1 * rough[..., None])

    if spine:  # rounded back
        a *= (1 - 0.34 * np.abs(2 * x / w - 1) ** 3 + 0.07 * np.exp(-(((x / w) - 0.36) / 0.13) ** 2))[..., None]
    else:  # the hinge beside the spine
        a *= (1 - 0.28 * np.exp(-(((x - 17) / 3.2) ** 2)) + 0.12 * np.exp(-(((x - 24) / 4) ** 2)))[..., None]
    a += (rng.random((h, w, 1)) - 0.5) * 0.045
    Image.fromarray((a.clip(0, 1) * 255).round().astype(np.uint8)).save(out / f"{path.stem}.webp", quality=80, method=6)
