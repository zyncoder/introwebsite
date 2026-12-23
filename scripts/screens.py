"""Draw the tools' terminal pictures: python3 scripts/screens.py

Each is drawn on a 400 x 250 pixel grid in the terminal's own font, then
enlarged so browsers can scale it evenly. Needs Pillow.
"""
from PIL import Image, ImageDraw, ImageFont

W, H, SCALE = 400, 250, 4
FONT = "public/assets/fonts/departure-mono/departure-mono-latin-400-normal.woff2"
small = ImageFont.truetype(FONT, 11)  # the font's native size; use multiples of it
large = ImageFont.truetype(FONT, 22)


def canvas():
    im = Image.new("1", (W, H))
    draw = ImageDraw.Draw(im)
    draw.fontmode = "1"
    return im, draw


def save(im, name):
    im = im.resize((W * SCALE, H * SCALE), Image.NEAREST).convert("P")
    im = im.point(lambda v: 1 if v else 0)
    im.putpalette([0, 0, 0, 0xF4, 0xE5, 0x00])
    im.save(f"public/tools/{name}.png", transparency=0, optimize=True, bits=1)


def drinkif():
    im, d = canvas()
    # The rest of the deck, stacked behind
    for step in (3, 2, 1):
        x, y = step * 7, step * 5
        d.rounded_rectangle((122 + x, 7 + y, 277 + x, 228 + y), 14, fill=0, outline=1)
    d.rounded_rectangle((120, 5, 279, 230), 16, fill=0)
    d.rounded_rectangle((122, 7, 277, 228), 14, fill=1)
    d.rounded_rectangle((129, 14, 270, 221), 9, outline=0)
    d.text((200, 55), "Drink if", font=large, fill=0, anchor="mm")
    for i, line in enumerate(("you've ever", "locked yourself", "out of your home")):
        d.text((200, 99 + i * 18), line, font=small, fill=0, anchor="mm")
    d.rounded_rectangle((172, 171, 228, 191), 9, fill=0)
    d.text((200, 181), "1 sip", font=small, fill=1, anchor="mm")
    save(im, "drinkif")


def freecatmock():
    im, d = canvas()
    d.text((8, 6), "VARC  1 of 26", font=small, fill=1)
    d.text((W - 8, 6), "-1 if wrong", font=small, fill=1, anchor="ra")
    d.line((8, 25, W - 8, 25), fill=1)
    d.text((8, 34), "Which set of keywords below most closely", font=small, fill=1)
    d.text((8, 50), "captures the arguments of the passage?", font=small, fill=1)
    options = (
        ("Scholars, Social Analysis, Michelangelo", "and Leonardo, Interpretive Devices."),
        ("Imagery, Visual Practices, Lifeworlds,", "Structures of Perception."),
        ("Visual Culture, Aesthetic Value,", "Lay Audience, Visual Experience."),
        ("Visual Construction of Reality, Work of", "Genius, Ethnography, Epiphenomena."),
    )
    for i, lines in enumerate(options):
        top = 74 + i * 44
        d.rounded_rectangle((8, top, W - 9, top + 38), 5, outline=1)
        d.text((22, top + 12), str(i + 1), font=small, fill=1)
        d.line((40, top, 40, top + 38), fill=1)
        for j, line in enumerate(lines):
            d.text((52, top + 4 + j * 15), line, font=small, fill=1)
    save(im, "freecatmock")


drinkif()
freecatmock()
