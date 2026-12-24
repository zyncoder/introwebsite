"""Make the painted-wall texture behind the magazine covers: python3 scripts/wall.py

A seamless grey tile (mid grey changes nothing under background-blend-mode: soft-light).
Needs Pillow and numpy.
"""
import numpy as np
from PIL import Image

N = 768
rng = np.random.default_rng(7)
fy, fx = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N, indexing="ij")


def noise(sx, sy):
    """Seamless noise with features about N/sx by N/sy pixels, scaled to unit deviation."""
    field = np.fft.fft2(rng.standard_normal((N, N))) * np.exp(-((fx / sx) ** 2 + (fy / sy) ** 2))
    field = np.fft.ifft2(field).real
    return field / field.std()


patches = noise(5, 5)
strokes = noise(16, 60)  # broad brush marks
grain = noise(260, 260)
wall = 128 + 6 * patches + 6 * strokes + 6 * grain
# Where the paint has worn thin
wall += 34 * np.clip(noise(26, 26) + 0.5 * noise(90, 90) - 2.5, 0, 1)
Image.fromarray(np.clip(wall, 0, 255).astype("uint8")).save("public/assets/wall/paint.webp", quality=62, method=6)
