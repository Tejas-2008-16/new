#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Builds the three guide pages into public/ and prints their slugs."""
import json
from pathlib import Path

PUB = Path(__file__).resolve().parent.parent / "public"
BASE = "https://www.calculatorship.in"
DATE = "December 2026"

GUIDES = [
    {
        "slug": "how-ppf-interest-is-calculated",
        "title": "How PPF Interest Is Calculated, Year by Year",
        "desc": "A year-by-year walk through the PPF formula: the opening balance plus the year's deposit, multiplied by the rate. With a ₹1,50,000 deposit at 7.1%.",
        "answer": "PPF interest for a year is (the opening balance + that year's deposit) × the rate. Put ₹1,50,000 in at the start of each year at 7.1% and the account holds ₹40,68,209 after 15 years.",
        "tag": "Savings",
        "related": ("ppf-calculator", "PPF Calculator"),
        "body": [
            ("The formula", [
                "The Public Provident Fund compounds once a year. The interest for a year is worked out on the balance that was there at the start of the year, plus whatever was deposited during it.",
            ], "Balance after a year = (opening balance + yearly deposit) × (1 + rate ÷ 100)", ""),
            ("A worked example", [
                "Take ₹1,50,000 a year at 7.1% — the rate the government has kept since April 2020.",
                "Year 1: (₹0 + ₹1,50,000) × 1.071 = ₹1,60,650. Year 2: (₹1,60,650 + ₹1,50,000) × 1.071 = ₹3,32,706. The same step repeats for 15 years, and the last balance is ₹40,68,209 — ₹22,50,000 of your money and ₹18,18,209 of interest.",
            ], None, ""),
            ("Why the deposit date matters", [
                "Interest is credited at the end of the financial year on the lowest balance between the 5th and the end of each month. A deposit made after the 5th of a month does not earn interest for that month, so depositing in April is better than depositing in March.",
            ], None, ""),
            ("What the calculation leaves out", [
                "It assumes the rate you type stays the same for all 15 years. The government sets the PPF rate every quarter, so the real figure will differ a little.",
                "It also assumes a fixed deposit every year and a full 15-year run. The account can be extended in blocks of five years after that.",
            ], None, ""),
        ],
    },
    {
        "slug": "how-to-read-your-bmi",
        "title": "How to Read Your BMI — and When It Misleads",
        "desc": "BMI is weight in kilograms divided by height in metres squared. What the bands mean, the lower Indian cut-offs, and the cases where the number is wrong.",
        "answer": "BMI is weight in kilograms divided by the square of height in metres. At 170 cm and 65 kg that is 65 ÷ 2.89 = 22.5 — the normal band under the WHO cut-offs.",
        "tag": "Health",
        "related": ("bmi-calculator", "BMI Calculator"),
        "body": [
            ("The formula", [
                "Convert the height to metres, square it, and divide the weight by that number.",
            ], "BMI = weight (kg) ÷ [height (m)]²", ""),
            ("A worked example", [
                "170 cm is 1.70 m. 1.70 × 1.70 = 2.89. 65 ÷ 2.89 = 22.5.",
                "The WHO bands put 18.5–24.9 as normal, so 22.5 sits in the middle. The same 2.89 gives the healthy weight range for that height: 18.5 × 2.89 = 53.5 kg to 24.9 × 2.89 = 72.0 kg.",
            ], None, ""),
            ("The Indian cut-offs are lower", [
                "Indian guidelines often treat 23 as the start of overweight and 25 as obese, because health risk rises at a lower BMI for Indians than for the populations the WHO bands were drawn from. A BMI of 24 is 'normal' on one scale and 'overweight' on the other.",
            ], None, ""),
            ("When BMI is the wrong measure", [
                "Muscle is denser than fat, so a muscular person can show a high BMI with very little body fat. BMI also says nothing about where the fat sits, and it is not valid for children, pregnant women or athletes. For those cases a waist measurement or a body-fat measure tells you more.",
            ], None, ""),
        ],
    },
    {
        "slug": "what-a-salary-hike-does-to-your-ctc",
        "title": "What a Salary Hike Does to Your CTC",
        "desc": "How to turn a hike percentage into a new CTC, the hike amount and the monthly difference — and why your take-home moves by less.",
        "answer": "A hike is a percentage of your CTC. A 15% hike on ₹12,00,000 adds ₹1,80,000, taking the CTC to ₹13,80,000 — ₹15,000 more a month.",
        "tag": "Salary",
        "related": ("salary-hike-calculator", "Salary Hike Calculator"),
        "body": [
            ("The formula", [
                "The hike amount is the CTC multiplied by the percentage, and the new CTC is the old one plus that amount.",
            ], "New CTC = CTC × (1 + hike ÷ 100)", ""),
            ("A worked example", [
                "₹12,00,000 × 15 ÷ 100 = ₹1,80,000. The new CTC is ₹13,80,000.",
                "Divided by 12, the monthly figure goes from ₹1,00,000 to ₹1,15,000 — ₹15,000 a month more.",
            ], None, ""),
            ("Why take-home moves by less", [
                "CTC is not take-home pay. Tax, provident fund and any variable pay all come out of the new figure, so the amount that reaches your account rises by less than the hike.",
                "If part of the hike is variable pay, it is paid later and depends on performance. Only the fixed part shows up in the monthly salary.",
            ], None, ""),
            ("Going the other way", [
                "To find the hike you were given, divide the increase by the old salary and multiply by 100: (new − old) ÷ old × 100.",
            ], None, ""),
        ],
    },
]


def page(g):
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "Article", "headline": g["title"], "description": g["desc"],
             "url": f"{BASE}/{g['slug']}", "mainEntityOfPage": f"{BASE}/{g['slug']}",
             "inLanguage": "en-IN",
             "author": {"@type": "Person", "name": "Tejas Waghmare", "url": f"{BASE}/about"},
             "publisher": {"@type": "Organization", "name": "Calculatorship", "url": BASE + "/"},
             "datePublished": "2026-12-28", "dateModified": "2026-12-28"},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE + "/"},
                {"@type": "ListItem", "position": 2, "name": "Guides", "item": BASE + "/blog"},
                {"@type": "ListItem", "position": 3, "name": g["title"], "item": f"{BASE}/{g['slug']}"}]},
        ],
    }

    body = []
    for heading, paras, formula, _ in g["body"]:
        body.append(f"      <h2>{heading}</h2>")
        for p in paras:
            body.append(f"      <p>{p}</p>")
        if formula:
            body.append(f'      <div class="formula-box">{formula}</div>')
    body_html = "\n".join(body)

    slug, name = g["related"]

    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{g["title"]} | Calculatorship</title>
  <meta name="description" content="{g["desc"]}">
  <link rel="canonical" href="{BASE}/{g["slug"]}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <meta property="og:title" content="{g["title"]} | Calculatorship">
  <meta property="og:description" content="{g["desc"]}">
  <meta property="og:url" content="{BASE}/{g["slug"]}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="{BASE}/og/blog.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{g["title"]}">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="{BASE}/og/blog.png">
  <meta name="twitter:description" content="{g["desc"]}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False, separators=(",", ":"))}</script>
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->
  <main id="main-content" class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo; <a href="/blog">Guides</a> &rsaquo; <span aria-current="page">{g["title"]}</span>
    </nav>
    <h1>{g["title"]}</h1>
    <p class="byline-strip">Built by <a href="/about">Tejas Waghmare</a> &middot; Last updated {DATE}</p>
    <div class="callout direct-answer">{g["answer"]}</div>

    <section class="prose">
{body_html}
    </section>

    <section class="section">
      <h2>Work it out with your own numbers</h2>
      <a class="card calc-card" href="/{slug}"><span class="calc-card-title">{name}</span></a>
    </section>

    <p class="disclaimer-note">Estimates for educational use only, not financial or medical advice. Read the full <a href="/disclaimer">Disclaimer</a>.</p>

    <section class="author-box" aria-label="About the creator">
      <img class="author-box-img" src="/assets/img/author-400.jpg" alt="Portrait of Tejas Waghmare, creator of Calculatorship" width="72" height="72">
      <div class="author-box-body">
        <h3>About the creator</h3>
        <p>Built by Tejas Waghmare, an independent web developer creating simple and useful online calculators for everyday tasks.</p>
        <div class="author-box-links">
          <a href="/about">About the creator</a>
          <a href="mailto:tejascopywrites@gmail.com?subject=Calculatorship%20mistake%20report">Report a mistake</a>
        </div>
      </div>
    </section>
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
</body>
</html>
'''


if __name__ == "__main__":
    for g in GUIDES:
        (PUB / f'{g["slug"]}.html').write_text(page(g), encoding="utf-8")
        print(g["slug"])
