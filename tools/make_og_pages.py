#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Builds one Open Graph image (1200x630) per page into public/og/.

Each card: the site mark, the calculator name, the question it answers, and a
small ruled-paper strip showing the formula and a result. Same greens as the
site (#006b47 / #f6f8f6 / #0f172a).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (246, 248, 246)
INK = (15, 23, 42)
INK2 = (43, 58, 78)
MUTED = (82, 98, 117)
ACCENT = (0, 107, 71)
RULE = (223, 230, 226)
WHITE = (255, 255, 255)

SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
MONO_B = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

OUT = Path(__file__).resolve().parent.parent / "public" / "og"

CARDS = [
    ("home", "Calculatorship", "Free calculators that show the working",
     ["Year 1: (₹0 + ₹1,50,000) × 1.071 = ₹1,60,650", "Maturity = ₹40,68,209"]),
    ("bmi-calculator", "BMI Calculator", "What is my body mass index?",
     ["BMI = weight (kg) ÷ [height (m)]²", "65 ÷ 1.70² = 22.5"]),
    ("ppf-calculator", "PPF Calculator", "What will my PPF be worth after 15 years?",
     ["Balance = (opening + deposit) × (1 + r)", "₹40,68,209 after 15 years"]),
    ("rd-calculator", "RD Calculator", "What will my recurring deposit mature at?",
     ["M = P × [(1 + i)ⁿ − 1] ÷ [1 − (1 + i)^(−1/3)]", "₹5,000 a month → ₹2,00,686"]),
    ("home-loan-eligibility-calculator", "Home Loan Eligibility Calculator",
     "How much home loan can my income support?",
     ["Loan = EMI × [(1 + r)ⁿ − 1] ÷ [r(1 + r)ⁿ]", "₹80,000 income → ₹46,09,234"]),
    ("pregnancy-due-date-calculator", "Pregnancy Due Date Calculator",
     "When is my due date?",
     ["Due date = last period + 280 days", "1 Nov 2026 → 8 Aug 2027"]),
    ("cgpa-calculator", "CGPA Calculator", "What is my CGPA in percentage?",
     ["Percentage = CGPA × 9.5", "8.2 → 77.9%"]),
    ("salary-hike-calculator", "Salary Hike Calculator", "What does a hike do to my CTC?",
     ["New CTC = CTC × (1 + hike ÷ 100)", "15% on ₹12,00,000 → ₹13,80,000"]),
    ("loan-prepayment-calculator", "Loan Prepayment Calculator",
     "How much interest does an extra payment save?",
     ["interest = balance × r each month", "₹2,000 extra → saves ₹6,13,186"]),
    ("calculators", "All calculators", "Eight free calculators for India",
     ["Health · Savings · Loans · Salary & Study", "Each one shows its working"]),
    ("blog", "Guides", "Worked calculations, by hand",
     ["One question, worked step by step", "The same numbers the calculators use"]),
]


def fit(text, font_path, size, max_w, d):
    """Largest font size (down from `size`) that keeps the text inside max_w."""
    while size > 12:
        f = ImageFont.truetype(font_path, size)
        if d.textlength(text, font=f) <= max_w:
            return f
        size -= 1
    return ImageFont.truetype(font_path, 12)


def mark(d, x, y, s=56):
    """The green square with the % glyph — same as the site logo."""
    d.rounded_rectangle([x, y, x + s, y + s], radius=int(s * 0.25), fill=ACCENT)
    r = s * 0.098
    cx1, cy1 = x + s * 0.345, y + s * 0.34
    cx2, cy2 = x + s * 0.655, y + s * 0.66
    d.ellipse([cx1 - r, cy1 - r, cx1 + r, cy1 + r], fill=BG)
    d.ellipse([cx2 - r, cy2 - r, cx2 + r, cy2 + r], fill=BG)
    d.line([x + s * 0.27, y + s * 0.75, x + s * 0.73, y + s * 0.25], fill=BG, width=max(3, int(s * 0.075)))


def build(slug, title, question, lines):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # top: the mark and the wordmark
    mark(d, 64, 52, 52)
    d.text((132, 62), "Calculatorship", font=ImageFont.truetype(SANS_B, 26), fill=INK)

    # the title and the question it answers
    tf = fit(title, SANS_B, 64, 700, d)
    d.text((64, 176), title, font=tf, fill=INK)
    qf = fit(question, SANS, 30, 700, d)
    d.text((64, 176 + tf.size + 22), question, font=qf, fill=MUTED)

    # bottom: the domain
    d.line([64, H - 96, W - 64, H - 96], fill=RULE, width=2)
    d.text((64, H - 76), "calculatorship.in", font=ImageFont.truetype(MONO, 24), fill=MUTED)

    # right: a small sheet of ruled paper with the working
    px, py, pw, ph = 700, 150, 436, 300
    d.rounded_rectangle([px, py, px + pw, py + ph], radius=14, fill=WHITE, outline=RULE, width=2)
    d.line([px + 30, py + 14, px + 30, py + ph - 14], fill=RULE, width=2)
    y = py + 48
    for i, line in enumerate(lines, 1):
        f = fit(line, MONO, 22, pw - 90, d)
        d.text((px + 50, y), f"{i}", font=ImageFont.truetype(MONO_B, 17), fill=ACCENT)
        d.text((px + 74, y), line, font=f, fill=INK2)
        y += 64

    img.save(OUT / f"{slug}.png", optimize=True)
    return OUT / f"{slug}.png"


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for slug, title, q, lines in CARDS:
        p = build(slug, title, q, lines)
        print(p.name, p.stat().st_size)
