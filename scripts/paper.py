"""Make the old paper behind the magazine covers: python3 scripts/paper.py

paper.webp is a seamless tile of aged laid paper; stain.webp is a water stain laid over it.
Needs Pillow and numpy.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

rng = np.random.default_rng(11)


def noise(n, sx, sy=None):
    """Seamless n x n noise with features about n/sx by n/sy pixels, scaled to unit deviation."""
    f = np.fft.fftfreq(n) * n
    fy, fx = np.meshgrid(f, f, indexing="ij")
    field = np.fft.fft2(rng.standard_normal((n, n))) * np.exp(-((fx / sx) ** 2 + (fy / (sy or sx)) ** 2))
    field = np.fft.ifft2(field).real
    return field / field.std()


def smooth(x, low, high):
    x = np.clip((x - low) / (high - low), 0, 1)
    return x * x * (3 - 2 * x)


def fibres(n, count):
    """Short curved hairs that wrap around the tile's edges."""
    im = Image.new("L", (n, n), 0)
    d = ImageDraw.Draw(im)
    for _ in range(count):
        x, y = rng.uniform(0, n, 2)
        angle, bend = rng.uniform(0, 2 * np.pi), rng.normal(0, 0.09)
        points = []
        for _ in range(int(rng.integers(6, 22))):
            points.append((x, y))
            x, y, angle = x + 3 * np.cos(angle), y + 3 * np.sin(angle), angle + bend
        for dx in (-n, 0, n):
            for dy in (-n, 0, n):
                d.line([(a + dx, b + dy) for a, b in points], fill=int(rng.integers(70, 255)))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(0.6))) / 255


def paper(n=1024):
    y, x = np.mgrid[:n, :n]
    light = 0.018 * noise(n, 5) + 0.014 * noise(n, 40) + 0.045 * noise(n, 330)
    light += 0.026 * np.sin(2 * np.pi * y * (n // 5) / n)  # laid lines
    light -= 0.05 * np.exp(-(((x % 128) - 64) / 1.6) ** 2)  # chain lines
    light += 0.10 * fibres(n, 700) - 0.20 * fibres(n, 220)
    rgb = np.array([226, 205, 160]) * (1 + light[..., None])
    # Browning: broad patches, then foxing in clusters
    age = 0.30 * smooth(noise(n, 4), 0.2, 2.6)
    clusters = smooth(noise(n, 5), 0.3, 1.8)
    age += 0.42 * clusters * smooth(noise(n, 48), 2.0, 3.0) + 0.22 * clusters * smooth(noise(n, 20), 1.8, 3.2)
    brown = np.array([158, 104, 52])
    rgb += (brown - rgb) * np.clip(age, 0, 0.6)[..., None]
    Image.fromarray(np.clip(rgb, 0, 255).astype("uint8")).save("public/assets/paper/paper.webp", quality=72, method=6)


def stain(n=900):
    y, x = (np.mgrid[:n, :n] - n / 2) / (n / 2)
    alpha = np.zeros((n, n))
    for size, strength in ((0.78, 1), (0.6, 0.6)):  # wetted twice
        edge = size - np.hypot(x, y * 1.15) + 0.07 * noise(n, 4) + 0.012 * noise(n, 30)
        inside = smooth(edge, 0, 0.012)
        alpha += strength * inside * (0.10 + 0.34 * np.exp(-np.clip(edge, 0, None) / 0.022) + 0.10 * np.exp(-np.clip(edge, 0, None) / 0.12))
    out = np.zeros((n, n, 4), "uint8")
    out[..., :3] = (122, 74, 30)
    out[..., 3] = np.clip(alpha * 255, 0, 255)
    Image.fromarray(out).save("public/assets/paper/stain.webp", quality=60, method=6)


paper()
stain()
