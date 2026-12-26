# -*- coding: utf-8 -*-
"""Builds the 1200x630 Open Graph image for Calculatorship."""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (246, 248, 246)
INK = (15, 23, 42)
INK2 = (43, 58, 78)
MUTED = (82, 98, 117)
ACCENT = (0, 107, 71)
RULE = (223, 230, 226)
CREAM = (236, 246, 241)

SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANSB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

# ---- logo mark, top left
mx, my, ms = 80, 78, 88
d.rounded_rectangle([mx, my, mx + ms, my + ms], radius=20, fill=ACCENT)
cx1, cy1, r = mx + 30, my + 30, 8.5
d.ellipse([cx1 - r, cy1 - r, cx1 + r, cy1 + r], fill=CREAM)
cx2, cy2 = mx + 58, my + 58
d.ellipse([cx2 - r, cy2 - r, cx2 + r, cy2 + r], fill=CREAM)
d.line([mx + 24, my + 66, mx + 64, my + 22], fill=CREAM, width=6)
# round the line ends with small circles
for px, py in ((mx + 24, my + 66), (mx + 64, my + 22)):
    d.ellipse([px - 3, py - 3, px + 3, py + 3], fill=CREAM)

# ---- title
title_f = ImageFont.truetype(SERIF, 104)
d.text((78, 214), "Calculatorship", font=title_f, fill=INK)

# ---- subtitle
sub_f = ImageFont.truetype(SANS, 38)
d.text((82, 344), "Calculators that start from the answer", font=sub_f, fill=INK2)

# ---- chips
chip_f = ImageFont.truetype(SANSB, 25)
chips = ["Reverse EMI", "Prepayment", "SIP goal", "Gold price", "Fuel cost"]
x = 82
y = 424
for c in chips:
    tw = d.textlength(c, font=chip_f)
    w = tw + 34
    d.rounded_rectangle([x, y, x + w, y + 52], radius=26, outline=RULE, width=2, fill=(255, 255, 255))
    d.text((x + 17, y + 12), c, font=chip_f, fill=ACCENT)
    x += w + 12

# ---- bottom rule + domain
d.line([80, 540, W - 80, 540], fill=RULE, width=2)
dom_f = ImageFont.truetype(MONO, 27)
d.text((82, 560), "calculatorship.in", font=dom_f, fill=MUTED)
right = "Updated December 2026"
rw = d.textlength(right, font=dom_f)
d.text((W - 82 - rw, 560), right, font=dom_f, fill=MUTED)

import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public", "og-image.png")
img.save(OUT, optimize=True)
print("wrote og-image.png", img.size)
