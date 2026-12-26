"""Make the tickets' posters and title fonts from content/films.json:
python3 scripts/tickets.py <posters folder, one <id>.jpg each> <fonts folder of unpacked @fontsource packages>
Needs numpy, OpenCV, Pillow, fonttools and brotli."""
import json, sys, unicodedata
from pathlib import Path
import cv2, numpy as np
from fontTools import subset
from PIL import Image

posters, fonts = Path(sys.argv[1]), Path(sys.argv[2])
out = Path("public/cine")
out.mkdir(parents=True, exist_ok=True)
W, H = 624, 1200  # a ticket's shape, narrower than a poster

def run_on(edge, rows, rng):
    """Continue the picture past its edge: the edge colours, settling into one."""
    if rows < 1:
        return np.zeros((0, *edge.shape[1:]), np.float32)
    line = cv2.GaussianBlur(edge.mean(0, keepdims=True), (0, 0), 14, borderType=cv2.BORDER_REPLICATE)
    t = np.linspace(0, 1, rows, dtype=np.float32)[:, None, None] ** 0.7
    return line * (1 - t) + np.median(line, axis=1, keepdims=True) * t + rng.normal(0, 1.6, (rows, edge.shape[1], 1))

css = ["/* Made by scripts/tickets.py: each ticket's title in lettering like its poster's, holding only the letters it needs */"]
for film in json.loads(Path("content/films.json").read_text()):
    rng = np.random.default_rng(7)
    a = np.asarray(Image.open(posters / f"{film['id']}.jpg").convert("RGB")).astype(np.float32)
    h, w = a.shape[:2]
    left, right, top, bottom = film["crop"]
    a = a[round(top * h):h - round(bottom * h), round(left * w):w - round(right * w)]
    h, w = a.shape[:2]
    extra = round(w * H / W) - h
    if extra > 0:
        above = round(extra * film["above"])
        a = np.vstack([run_on(a[:5], above, rng)[::-1], a, run_on(a[-5:], extra - above, rng)])
    else:
        a = a[: h + extra]
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).resize((W, H), Image.LANCZOS).save(out / f"{film['id']}.webp", quality=80, method=6)

    words = film["title"] + film.get("original", "")
    letters = set(words + unicodedata.normalize("NFD", film.get("original", ""))) - {" "}  # some vowel signs are drawn as two parts
    for i, (name, script, weight, *part) in enumerate(film["fonts"]):
        file = fonts / name / "files" / f"{name}-{script}-{weight}-normal{''.join(f'-{p}' for p in part)}.woff2"
        options = subset.Options(flavor="woff2", layout_features=["*"])
        font = subset.load_font(str(file), options)
        # Latin letters come from the first font, the original script from the second
        mine = {c for c in letters if ord(c) in font.getBestCmap() and (ord(c) < 0x250 or c in "’") == (i == 0)} | ({" "} if i == 0 else set())
        if script not in ("latin", "japanese"):
            mine |= {"\u200c", "\u200d"}
        cutter = subset.Subsetter(options)
        cutter.populate(unicodes=[ord(c) for c in mine])
        cutter.subset(font)
        target = out / f"{film['id']}{'' if i == 0 else '-2'}.woff2"
        subset.save_font(font, str(target), options)
        css.append('@font-face { font-family: "cine-%s"; src: url("/cine/%s") format("woff2"); font-display: swap; unicode-range: %s; }' % (film["id"], target.name, ", ".join(f"U+{ord(c):X}" for c in sorted(mine))))
        letters -= mine
    assert not letters, (film["id"], letters)
Path("app/cine.css").write_text("\n".join(css) + "\n")
