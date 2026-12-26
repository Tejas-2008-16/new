#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Builds the Calculatorship static site into ./public."""

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "content"))
from calcs import CALCS            # noqa: E402
from guides import GUIDES          # noqa: E402
from guides_extra import EXTRA     # noqa: E402
from takeaways import TAKEAWAYS, SOURCES, SEO_TITLE   # noqa: E402

OUT = ROOT / "public"
BASE = "https://www.calculatorship.in"
TODAY = "25 December 2026"
TODAY_ISO = "2026-12-25"
AUTHOR = "Tejas Waghmare"

# splice the extra sections into each guide, before its closing callout
for _g in GUIDES:
    if _g["slug"] in EXTRA:
        _g["body"] = _g["body"][:-1] + EXTRA[_g["slug"]] + _g["body"][-1:]

BLURB = {
    "reverse-emi-calculator": "The loan a monthly EMI supports — the EMI formula read backwards.",
    "loan-prepayment-calculator": "What an extra monthly payment saves in interest and months.",
    "sip-goal-calculator": "The monthly SIP that reaches a target amount.",
    "step-up-sip-calculator": "A SIP whose instalment rises once a year.",
    "lumpsum-vs-sip-calculator": "The same amount invested at once, or spread monthly.",
    "salary-hike-calculator": "A percentage hike turned into a new CTC and new in-hand pay.",
    "gold-jewellery-price-calculator": "Metal value by purity, making charges and 3% GST.",
    "fuel-cost-calculator": "Distance, mileage and fuel price to the cost of a trip.",
}

CHECKED = {
    "reverse-emi-calculator": "standard reducing-balance formula",
    "loan-prepayment-calculator": "month-by-month amortisation",
    "sip-goal-calculator": "annuity-due formula, solved for the instalment",
    "step-up-sip-calculator": "month-by-month simulation",
    "lumpsum-vs-sip-calculator": "compound growth vs annuity due",
    "salary-hike-calculator": "FY 2026-27 slabs · incometax.gov.in",
    "gold-jewellery-price-calculator": "GST 3% · CBIC",
    "fuel-cost-calculator": "pure arithmetic",
}

ORG_LD = {"@type": "Organization", "@id": BASE + "/#organization", "name": "Calculatorship",
          "url": BASE + "/", "logo": {"@type": "ImageObject", "url": BASE + "/logo.svg"},
          "founder": {"@type": "Person", "@id": BASE + "/#author", "name": AUTHOR}}

PERSON_LD = {"@type": "Person", "@id": BASE + "/#author", "name": AUTHOR,
             "url": BASE + "/author",
             "knowsAbout": ["personal finance", "income tax in India", "GST", "loans and interest",
                            "percentage and everyday arithmetic"]}

CALC = {c["slug"]: c for c in CALCS}
GUIDE = {g["slug"]: g for g in GUIDES}

# --------------------------------------------------------------------------
# small helpers
# --------------------------------------------------------------------------

def inr(n):
    """Indian grouping: 1234567 -> 12,34,567"""
    s = f"{int(round(n)):,}"
    if "," not in s:
        return s
    head, tail = s.split(",", 1)
    if len(head) <= 3:
        return s
    # re-group the head in 2s
    parts = []
    while len(head) > 2:
        parts.insert(0, head[-2:])
        head = head[:-2]
    parts.insert(0, head)
    return ",".join(parts) + "," + tail


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
             .replace('"', "&quot;"))


def attr(s):
    return esc(s).replace("\n", " ")


ADS = """  <meta name="google-adsense-account" content="ca-pub-7598871729388798">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7598871729388798" crossorigin="anonymous"></script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-0C93Q0VBQP"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-0C93Q0VBQP');
  </script>"""


def page(*, title, desc, path, body, schema=None, og_type="website",
         noindex=False, extra_script="", ads=True):
    url = BASE + path
    og = f"{BASE}/og-image.png"
    robots = ("noindex,follow" if noindex else
              "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1")
    ld = ""
    if schema:
        ld = ('  <script type="application/ld+json">'
              + json.dumps(schema, ensure_ascii=False, separators=(",", ":"))
              + "</script>\n")
    ads_block = ADS if ads else ""
    article_meta = ""
    if og_type == "article":
        article_meta = ('  <meta property="article:published_time" content="' + TODAY_ISO + 'T09:00:00+05:30">\n'
                        '  <meta property="article:modified_time" content="' + TODAY_ISO + 'T09:00:00+05:30">\n'
                        '  <meta property="article:author" content="' + AUTHOR + '">\n'
                        '  <meta property="article:section" content="Guides">\n')
    return f"""<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{esc(title)}</title>
  <meta name="description" content="{attr(desc)}">
  <link rel="canonical" href="{url}">
  <meta name="robots" content="{robots}">
  <meta property="og:title" content="{attr(title)}">
  <meta property="og:description" content="{attr(desc)}">
  <meta property="og:url" content="{url}">
  <meta property="og:type" content="{og_type}">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="{og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{attr(title)}">
  <meta name="twitter:description" content="{attr(desc)}">
  <meta name="author" content="{AUTHOR}">
{article_meta}  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="google-site-verification" content="wI-yq01MPBD-S1JZtupXa2CAdSvWceD5Kv0FvPJFDM8">
{ads_block}
  <link rel="stylesheet" href="/assets/css/style.css">
{ld}</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
{HEADER}
{body}
{FOOTER}
{extra_script}
</body>
</html>
"""


# --------------------------------------------------------------------------
# chrome
# --------------------------------------------------------------------------

HEADER = """  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="/" aria-label="Calculatorship home">
        <img src="/logo.svg" alt="Calculatorship" width="186" height="36">
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="/calculators">Calculators</a>
        <a href="/guides">Guides</a>
        <a href="/about">About</a>
        <a href="/author">Author</a>
      </nav>
    </div>
  </header>"""


def _footer():
    calc_links = "".join(
        f'<li><a href="/{c["slug"]}">{esc(c["short"])}</a></li>' for c in CALCS[:6])
    guide_links = "".join(
        f'<li><a href="/guides/{g["slug"]}">{esc(g["title"].split(":")[0][:42])}</a></li>'
        for g in GUIDES[:6])
    return f"""  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <h4>Calculatorship</h4>
          <p>Free calculators for India that show the working. Every number carries its formula and the
          date it was last checked.</p>
        </div>
        <div>
          <h4>Calculators</h4>
          <ul>{calc_links}</ul>
        </div>
        <div>
          <h4>Guides</h4>
          <ul>{guide_links}</ul>
        </div>
        <div>
          <h4>Site</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/author">Author</a></li>
            <li><a href="/editorial-policy">Editorial policy</a></li>
            <li><a href="/corrections">Corrections</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/disclaimer">Disclaimer</a></li>
            <li><a href="/cookies">Cookies</a></li>
            <li><a href="/sitemap">Sitemap</a></li>
          </ul>
        </div>
      </div>
      <p class="footer-note">© 2026 Calculatorship. Built by {AUTHOR}. Results are estimates for educational
      use only and are not investment, tax or legal advice. Calculatorship is not a SEBI-registered investment
      adviser.</p>
    </div>
  </footer>"""


FOOTER = _footer()


def crumbs(items):
    """items: list of (label, href) with the last one as (label, None)"""
    bits = []
    for i, (label, href) in enumerate(items):
        if href:
            bits.append(f'<a href="{href}">{esc(label)}</a>')
        else:
            bits.append(f"<span>{esc(label)}</span>")
    return '  <nav class="crumbs" aria-label="Breadcrumb">' + " \u203A ".join(bits) + "</nav>"


def breadcrumb_ld(items):
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": name,
             "item": BASE + (href or "")}
            for i, (name, href) in enumerate(items)
        ],
    }


AUTHOR_BOX = f"""    <section class="author-box">
      <div class="avatar" aria-hidden="true">TW</div>
      <div>
        <p><strong>{AUTHOR}</strong> — independent web developer. Built the calculators and writes the
        guides on this site. <a href="/author">About the author</a> · <a href="/corrections">Report a mistake</a></p>
      </div>
    </section>"""


# --------------------------------------------------------------------------
# defaults computed by the same JS the page runs
# --------------------------------------------------------------------------

def build_defaults():
    inp = {}
    for c in CALCS:
        v = {}
        for f in c.get("fields", []):
            v[f["key"]] = f["value"] if f.get("type") == "date" else float(f["value"])
        for s in c.get("selects", []):
            v[s["key"]] = s["value"]
        inp[c["slug"]] = v
    (ROOT / "defaults_in.json").write_text(json.dumps(inp), encoding="utf-8")
    subprocess.run(["node", str(ROOT / "dump_defaults.js"),
                    str(ROOT / "defaults_in.json"), str(ROOT / "defaults_out.json")],
                   check=True, cwd=str(ROOT))
    return json.loads((ROOT / "defaults_out.json").read_text(encoding="utf-8"))


# --------------------------------------------------------------------------
# calculator page
# --------------------------------------------------------------------------

def field_block(c, f):
    fid = f'{c["slug"]}-{f["key"]}'
    if f.get("type") == "date":
        return (f'        <div class="field">\n'
                f'          <label for="{fid}">{esc(f["label"])}</label>\n'
                f'          <input id="{fid}" data-key="{f["key"]}" type="date" value="{f["value"]}">\n'
                f'        </div>\n')
    return (f'        <div class="field">\n'
            f'          <label for="{fid}">{esc(f["label"])}</label>\n'
            f'          <input id="{fid}" data-key="{f["key"]}" type="number" inputmode="decimal" '
            f'value="{f["value"]}" min="{f["min"]}" max="{f["max"]}" step="{f["step"]}">\n'
            f'          <input type="range" data-sync="{fid}" min="{f["min"]}" max="{f["max"]}" '
            f'step="{f["step"]}" value="{f["value"]}" aria-label="{attr(f["label"])} slider">\n'
            f'          <div class="hint"><span>{inr(f["min"])}</span><span>{inr(f["max"])}</span></div>\n'
            f'        </div>\n')


def select_block(c, s):
    sid = f'{c["slug"]}-{s["key"]}'
    opts = "".join(
        f'<option value="{v}"{" selected" if v == s["value"] else ""}>{esc(label)}</option>'
        for v, label in s["options"])
    return (f'        <div class="field">\n'
            f'          <label for="{sid}">{esc(s["label"])}</label>\n'
            f'          <select id="{sid}" data-key="{s["key"]}">{opts}</select>\n'
            f'        </div>\n')


def calculator_page(c, d):
    slug = c["slug"]
    path = f"/{slug}"

    fields = "".join(field_block(c, f) for f in c.get("fields", []))
    selects = "".join(select_block(c, s) for s in c.get("selects", []))

    rows = "".join(
        f'<li class="{r[2]}"><span class="k">{r[0]}</span><span class="v">{r[1]}</span></li>'
        for r in d["rows"])
    working = "".join(f"<li>{w}</li>" for w in d["working"])

    faq_html = "".join(
        f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in c["faq"])

    faq_ld = {
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q,
             "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in c["faq"]
        ],
    }

    slabs = ""
    if c.get("slabs"):
        body = "".join(
            f'<tr><td>{esc(a)}</td><td class="num">{esc(b)}</td></tr>' for a, b in c["slabs"])
        slabs = ('    <h2>Slabs used (new regime, FY 2026-27)</h2>\n'
                 '    <table><thead><tr><th>Taxable income</th><th class="num">Rate</th></tr></thead>'
                 f'<tbody>{body}</tbody></table>\n')

    related = "".join(
        f'<a class="card calc-card" href="/{r}">'
        f'<span class="tag">{esc(CALC[r]["category"])}</span>'
        f'<h3>{esc(CALC[r]["name"])}</h3>'
        f'<p>{esc(BLURB[r])}</p></a>'
        for r in c["related"])

    g = GUIDE[c["guide"]]

    src_items = SOURCES.get(slug, [])
    if src_items:
        sources_block = ('        <h2>Official sources</h2>\n        <ul>\n'
                         + "".join(
                             f'          <li><a href="{u}" rel="noopener">{esc(t)}</a></li>\n'
                             for t, u in src_items)
                         + "        </ul>\n"
                         + '        <p class="small">Every figure on this page is checked against the source '
                           'above. See the <a href="/editorial-policy">editorial policy</a> for how.</p>\n')
    else:
        sources_block = ""

    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), ("Calculators", "/calculators"), (c["name"], None)])}
      <h1>{esc(c["name"])}</h1>
      <p class="byline">
        <span>By <a href="/author">{AUTHOR}</a></span>
        <span>Last updated {TODAY}</span>
        <span>Checked: {esc(CHECKED[c["slug"]])}</span>
      </p>
      <p class="lede">{esc(c["answer"])}</p>

      <section class="calc-shell" aria-label="{attr(c["name"])}">
        <form class="calc-panel" data-calc="{slug}" novalidate>
          <h2>Inputs</h2>
{fields}{selects}          <p class="calc-error" role="alert" hidden></p>
          <button type="reset" class="btn btn-ghost">Reset to defaults</button>
        </form>

        <div class="calc-panel" data-out="{slug}" aria-live="polite">
          <h2>Your result</h2>
          <ul class="result-list">{rows}</ul>
          <p class="result-note">{esc(d["note"])}</p>
        </div>
      </section>

      <section class="working" data-working="{slug}">
        <h2>Show the working</h2>
        <ol>{working}</ol>
        <p class="note">These steps use the inputs above and update as you change them.</p>
      </section>

      <section class="prose">
        <h2>How this is calculated</h2>
        <div class="formula">{c["formula"]}</div>
        <p>{esc(c["formula_note"])}</p>

        <h2>Worked example</h2>
        <p>{esc(c["worked"])}</p>

{slabs}        <h2>Assumptions and limits</h2>
        <ul>
{''.join(f'          <li>{esc(a)}</li>' for a in c["assumptions"])}
        </ul>

        <h2>Frequently asked questions</h2>
        <div class="faq">{faq_html}</div>
{sources_block}      </section>

      <div class="callout">
        <p><strong>Read the full guide:</strong> <a href="/guides/{g["slug"]}">{esc(g["title"])}</a>
        — the reasoning behind this calculator, worked through with examples.</p>
      </div>

      <section class="section">
        <h2>Related calculators</h2>
        <div class="grid grid-3">{related}</div>
      </section>
{AUTHOR_BOX}
      <p class="small">Results are estimates for educational use only. Read the full
      <a href="/disclaimer">disclaimer</a> and the <a href="/editorial-policy">editorial policy</a>.</p>
    </div>
  </main>"""

    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebApplication", "name": c["name"], "url": BASE + path,
         "applicationCategory": "FinanceApplication", "operatingSystem": "All",
         "description": c["desc"],
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"}},
        breadcrumb_ld([("Home", "/"), ("Calculators", "/calculators"), (c["name"], path)]),
        faq_ld,
        ORG_LD,
        PERSON_LD,
    ]}

    return page(title=SEO_TITLE.get(slug, c["title"]), desc=c["desc"], path=path, body=body, schema=schema,
                extra_script='  <script src="/assets/js/calc.js" defer></script>')


# --------------------------------------------------------------------------
# guide page
# --------------------------------------------------------------------------

def render_blocks(blocks):
    out = []
    for b in blocks:
        kind = b[0]
        if kind == "h2":
            out.append(f"        <h2>{esc(b[1])}</h2>")
        elif kind == "h3":
            out.append(f"        <h3>{esc(b[1])}</h3>")
        elif kind == "p":
            out.append(f"        <p>{esc(b[1])}</p>")
        elif kind == "formula":
            out.append(f'        <div class="formula">{esc(b[1])}</div>')
        elif kind == "callout":
            out.append(f'        <div class="callout"><p>{esc(b[1])}</p></div>')
        elif kind == "warn":
            out.append(f'        <div class="callout warn"><p>{esc(b[1])}</p></div>')
        elif kind == "ul":
            out.append("        <ul>\n" +
                       "".join(f"          <li>{esc(i)}</li>\n" for i in b[1]) +
                       "        </ul>")
        elif kind == "ol":
            out.append("        <ol>\n" +
                       "".join(f"          <li>{esc(i)}</li>\n" for i in b[1]) +
                       "        </ol>")
        elif kind == "table":
            heads, rows = b[1], b[2]
            th = "".join(f"<th>{esc(h)}</th>" for h in heads)
            trs = "".join("<tr>" + "".join(f"<td>{esc(c)}</td>" for c in r) + "</tr>" for r in rows)
            out.append(f"        <table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table>")
    return "\n".join(out)


def word_count(g):
    n = 0
    for b in g["body"]:
        if b[0] in ("p", "h2", "h3", "formula", "callout", "warn"):
            n += len(b[1].split())
        elif b[0] in ("ul", "ol"):
            n += sum(len(i.split()) for i in b[1])
        elif b[0] == "table":
            n += sum(len(str(c).split()) for r in b[2] for c in r)
    return n


def guide_page(g):
    path = f'/guides/{g["slug"]}'
    c = CALC[g["calc"]]
    mins = max(3, round(word_count(g) / 200))

    related = "".join(
        f'<a class="guide-card" href="/guides/{r}">'
        f'<span class="meta">Guide</span><h3>{esc(GUIDE[r]["title"])}</h3>'
        f'<p>{esc(GUIDE[r]["standfirst"])}</p></a>'
        for r in g["related"])

    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), ("Guides", "/guides"), (g["title"], None)])}
      <article class="prose">
        <p class="eyebrow">Guide · {esc(c["category"])}</p>
        <h1>{esc(g["title"])}</h1>
        <p class="byline">
          <span>By <a href="/author">{AUTHOR}</a></span>
          <span>Last updated {TODAY}</span>
          <span>{mins} min read</span>
        </p>
        <p class="lede">{esc(g["standfirst"])}</p>

        <aside class="takeaways">
          <h2>Key takeaways</h2>
          <ul>
{''.join(f'            <li>{esc(t)}</li>' + chr(10) for t in TAKEAWAYS.get(g["slug"], []))}          </ul>
        </aside>

{render_blocks(g["body"])}

        <div class="callout">
          <p><strong>Try it with your own numbers:</strong>
          <a href="/{c["slug"]}">{esc(c["name"])}</a> — every step of the arithmetic is shown.</p>
        </div>
      </article>
{AUTHOR_BOX}
      <section class="section">
        <h2>Related guides</h2>
        {related}
      </section>
    </div>
  </main>"""

    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "Article", "headline": g["title"], "description": g["desc"],
         "datePublished": TODAY_ISO, "dateModified": TODAY_ISO,
         "author": {"@type": "Person", "@id": BASE + "/#author", "name": AUTHOR,
                    "url": BASE + "/author"},
         "publisher": {"@type": "Organization", "name": "Calculatorship", "url": BASE + "/"},
         "mainEntityOfPage": BASE + path, "inLanguage": "en-IN"},
        breadcrumb_ld([("Home", "/"), ("Guides", "/guides"), (g["title"], path)]),
        ORG_LD,
        PERSON_LD,
    ]}

    return page(title=g["meta_title"], desc=g["desc"], path=path, body=body,
                schema=schema, og_type="article")


# --------------------------------------------------------------------------
# listings and home
# --------------------------------------------------------------------------

def calc_card(c):
    return (f'<a class="card calc-card" href="/{c["slug"]}">'
            f'<span class="tag">{esc(c["category"])}</span>'
            f'<h3>{esc(c["name"])}</h3>'
            f'<p>{esc(BLURB[c["slug"]])}</p></a>')


def guide_row(g):
    c = CALC[g["calc"]]
    return (f'<a class="guide-card" href="/guides/{g["slug"]}">'
            f'<span class="meta">Guide · {esc(c["category"])}</span>'
            f'<h3>{esc(g["title"])}</h3>'
            f'<p>{esc(g["standfirst"])}</p></a>')


def home_page():
    cards = "\n        ".join(calc_card(c) for c in CALCS)
    guides = "\n        ".join(guide_row(g) for g in GUIDES[:5])

    body = f"""  <main id="main">
    <section class="hero">
      <div class="wrap">
        <p class="eyebrow">Free calculators · India · Updated {TODAY}</p>
        <h1>Calculators that start from the answer.</h1>
        <p class="lede">Eight calculators for the questions the usual ones skip — the loan an EMI
        supports, the interest a prepayment saves, the SIP that reaches your target. Each one prints
        its formula and works the answer out step by step.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/calculators">Browse the calculators</a>
          <a class="btn btn-ghost" href="/guides">Read the guides</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><strong>8</strong><span>calculators, each with a full guide</span></div>
          <div class="hero-stat"><strong>8</strong><span>worked guides with real numbers</span></div>
          <div class="hero-stat"><strong>Step by step</strong><span>arithmetic shown for every result</span></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>Calculators</h2>
          <a href="/calculators">See all →</a>
        </div>
        <div class="grid grid-3">
        {cards}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>How we work</h2>
        </div>
        <div class="grid grid-3">
          <div class="card">
            <span class="tag">01 · The formula</span>
            <h3>Every result shows its maths</h3>
            <p>Each calculator prints the formula it uses and the steps it took with your own inputs — not
            just the final number.</p>
          </div>
          <div class="card">
            <span class="tag">02 · The source</span>
            <h3>Statutory figures are dated</h3>
            <p>Tax slabs, rates and limits come from the official body that sets them, and each page says
            when it was last checked. The <a href="/editorial-policy">editorial policy</a> sets out how.</p>
          </div>
          <div class="card">
            <span class="tag">03 · The limits</span>
            <h3>What a number does not include</h3>
            <p>Every calculator lists its assumptions: what is left out, what changes the answer, and when
            to stop trusting the estimate. Mistakes go on the <a href="/corrections">corrections</a> page.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>Guides</h2>
          <a href="/guides">All guides →</a>
        </div>
        {guides}
      </div>
    </section>

    <section class="section">
      <div class="wrap">
{AUTHOR_BOX}
      </div>
    </section>
  </main>"""

    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "Organization", "@id": BASE + "/#organization", "name": "Calculatorship",
         "url": BASE + "/", "logo": BASE + "/logo.svg",
         "founder": {"@type": "Person", "name": AUTHOR, "url": BASE + "/author"}},
        {"@type": "WebSite", "@id": BASE + "/#website", "name": "Calculatorship",
         "url": BASE + "/", "inLanguage": "en-IN",
         "publisher": {"@id": BASE + "/#organization"}},
        breadcrumb_ld([("Home", "/")]),
    ]}

    return page(
        title="Calculatorship — Free Online Calculators for India",
        desc="Eight free calculators for India: reverse EMI, loan prepayment, SIP goal, step-up SIP, "
             "lumpsum vs SIP, salary hike, gold jewellery and fuel cost.",
        path="/", body=body, schema=schema)


def calculators_page():
    by_cat = {}
    for c in CALCS:
        by_cat.setdefault(c["category"], []).append(c)

    sections = ""
    for cat, items in by_cat.items():
        cards = "\n          ".join(calc_card(c) for c in items)
        sections += f"""
      <h2>{esc(cat)}</h2>
      <div class="grid grid-3">
          {cards}
      </div>
"""
    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), ("Calculators", None)])}
      <h1>All calculators</h1>
      <p class="lede">Eight calculators for India. Each one shows its formula, its working and its
      assumptions.</p>
{sections}
    </div>
  </main>"""

    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "name": "All calculators", "url": BASE + "/calculators",
         "description": "The full list of free calculators on Calculatorship."},
        breadcrumb_ld([("Home", "/"), ("Calculators", "/calculators")]),
    ]}
    return page(title="All Free Calculators | Calculatorship",
                desc="Every free calculator on Calculatorship: SIP, compound interest, EMI, FD, income tax, "
                     "in-hand salary, GST, percentage, age and discount.",
                path="/calculators", body=body, schema=schema)


def guides_page():
    rows = "\n        ".join(guide_row(g) for g in GUIDES)
    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), ("Guides", None)])}
      <h1>Guides</h1>
      <p class="lede">The reasoning behind each calculator, worked through with real numbers. Written by
      <a href="/author">{AUTHOR}</a> and updated {TODAY}.</p>
      <div class="section">
        {rows}
      </div>
    </div>
  </main>"""

    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "name": "Guides", "url": BASE + "/guides",
         "description": "Worked guides explaining the maths behind each calculator."},
        breadcrumb_ld([("Home", "/"), ("Guides", "/guides")]),
    ]}
    return page(title="Guides: The Maths Behind Each Calculator | Calculatorship",
                desc="Worked guides on SIP returns, compound interest, EMI, FD interest, income tax slabs, "
                     "in-hand salary, GST, percentages, age and discounts.",
                path="/guides", body=body, schema=schema)


# --------------------------------------------------------------------------
# trust pages
# --------------------------------------------------------------------------

def simple_page(path, h1, desc, intro, sections, crumb_name=None, extra=""):
    name = crumb_name or h1
    parts = [f"        <p class=\"lede\">{intro}</p>"]
    for h2, html in sections:
        parts.append(f"        <h2>{esc(h2)}</h2>")
        parts.append(html)
    if extra:
        parts.append(extra)
    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), (name, None)])}
      <article class="prose">
        <h1>{esc(h1)}</h1>
        <p class="byline"><span>Last updated {TODAY}</span></p>
{chr(10).join(parts)}
      </article>
    </div>
  </main>"""
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "name": h1, "url": BASE + path, "description": desc},
        breadcrumb_ld([("Home", "/"), (name, path)]),
    ]}
    return page(title=f"{h1} | Calculatorship", desc=desc, path=path, body=body, schema=schema)


def ul(items):
    return "        <ul>\n" + "".join(f"          <li>{i}</li>\n" for i in items) + "        </ul>"


def trust_pages():
    pages = {}

    # ---- about
    pages["about"] = simple_page(
        "/about", "About Calculatorship",
        "What Calculatorship is, who writes it, how results are produced, and what the site does not do.",
        "Calculatorship is a free calculator site for India. It covers everyday maths, savings, loans, tax "
        "and salary — and it shows the working for every number it gives you.",
        [
            ("What the calculators cover",
             "<p>Ten calculators across four areas: investing (SIP, compound interest), loans and deposits "
             "(EMI, FD), tax and salary (income tax, in-hand salary, GST) and everyday maths (percentage, "
             "age, discount). Each has a companion guide that explains the reasoning in full.</p>"),
            ("How results are produced",
             "<p>Every calculator applies a standard mathematical formula to the numbers you enter. The "
             "formula is printed on the page, and the working section shows the arithmetic step by step. "
             "Nothing is stored: the calculation runs in your browser and the inputs are never sent to a "
             "server.</p>"
             "<p>Statutory figures — tax slabs, standard deductions, rebate limits — are taken from the "
             "official body that sets them and the page records the date they were last checked. See the "
             "<a href=\"/editorial-policy\">editorial policy</a>.</p>"),
            ("What Calculatorship does not do",
             ul(["It does not give investment, tax or legal advice.",
                 "It does not recommend any specific fund, scheme, stock or insurance product.",
                 "It does not predict returns, and no result is a promise.",
                 "It is not a SEBI-registered investment adviser, and not a registered tax practitioner."])),
            ("Who runs it",
             f"<p>Calculatorship is built and written by <a href=\"/author\">{AUTHOR}</a>, an independent "
             "web developer. The <a href=\"/contact\">contact page</a> has the address for corrections, "
             "questions and anything else.</p>"),
            ("How the site is supported",
             "<p>The site is free to use. It carries advertising served by Google AdSense, which pays for "
             "the hosting and the time spent checking figures. Advertising has no influence on the "
             "calculations, the guides or the rates used.</p>"),
        ],
        extra='        <p class="small">See also: <a href="/editorial-policy">editorial policy</a> · '
              '<a href="/corrections">corrections</a> · <a href="/disclaimer">disclaimer</a></p>')

    # ---- author
    pages["author"] = simple_page(
        "/author", f"{AUTHOR}",
        f"{AUTHOR} is the author of Calculatorship: the calculators, the guides and the editorial checks "
        "behind them.",
        f"{AUTHOR} is an independent web developer and the author of Calculatorship.",
        [
            ("What I do here",
             "<p>I write and maintain every calculator and guide on this site: the formulas, the worked "
             "examples, the assumptions listed under each calculator, and the date each statutory figure "
             "was last checked.</p>"),
            ("How the figures are checked",
             "<p>Mathematical formulas follow standard definitions. Statutory figures — income tax slabs, "
             "the standard deduction, rebate limits — are taken from the official source named on the page "
             "and re-checked when they change. The <a href=\"/editorial-policy\">editorial policy</a> sets "
             "out the process, and any correction is recorded on the <a href=\"/corrections\">corrections "
             "page</a>.</p>"),
            ("What I am not",
             "<p>I am not a SEBI-registered investment adviser, a chartered accountant or a lawyer. Nothing "
             "on this site is investment, tax or legal advice. For a decision that matters, speak to a "
             "qualified professional.</p>"),
            ("Corrections and contact",
             "<p>If a number looks wrong, email <a href=\"mailto:tejascopywrites@gmail.com\">"
             "tejascopywrites@gmail.com</a> with the page and the inputs you used. The "
             "<a href=\"/contact\">contact page</a> has the same details.</p>"),
        ])

    # ---- contact
    pages["contact"] = simple_page(
        "/contact", "Contact Calculatorship",
        "How to reach Calculatorship with a correction, a question or a suggestion.",
        "One address, and it goes to the person who writes the site.",
        [
            ("Email",
             "<p><a href=\"mailto:tejascopywrites@gmail.com\">tejascopywrites@gmail.com</a></p>"
             "<p>Include the page address and, if you are reporting a wrong number, the inputs you used and "
             "the result you saw. That is enough to reproduce it.</p>"),
            ("What happens next",
             "<p>Corrections are checked against the official source and, if confirmed, fixed and recorded "
             "on the <a href=\"/corrections\">corrections page</a>.</p>"),
            ("What this address is not for",
             "<p>Please do not send personal financial details, and do not ask for advice on a specific "
             "investment, tax position or legal matter — I cannot give it. A qualified professional is the "
             "right place for that.</p>"),
        ])

    # ---- editorial policy
    pages["editorial-policy"] = simple_page(
        "/editorial-policy", "Editorial Policy",
        "How Calculatorship sources its formulas and statutory figures, how it dates them, and how "
        "corrections are handled.",
        "This page explains how the numbers on Calculatorship are produced, sourced and checked.",
        [
            ("Formulas",
             "<p>Financial formulas — future value of an annuity, reducing-balance EMI, compound interest, "
             "percentage change and the rest — follow their standard mathematical definitions. Each "
             "calculator page prints the formula it uses and shows the arithmetic with your inputs.</p>"),
            ("Statutory figures",
             "<p>Tax slabs, standard deductions, rebate limits, statutory rates and similar figures are "
             "taken from the official body that sets them: the Income Tax Department, the Employees' "
             "Provident Fund Organisation, India Post, the Reserve Bank of India, the GST Council and the "
             "CBIC. The page that uses a figure names the source, and records the date it was last "
             "checked.</p>"
             "<p>Where a rate is entered by you rather than fixed by statute — an expected return, a loan "
             "rate, a discount — the calculator says so and does not supply a default that looks like an "
             "official figure.</p>"),
            ("Dating and review",
             "<p>Every calculator and guide carries a \"last updated\" date. When a slab, limit or rate "
             "changes, the affected pages are revised and the date is moved forward.</p>"),
            ("Corrections",
             "<p>Anyone can report a mistake through the <a href=\"/contact\">contact page</a>. A reported "
             "error is checked against the official source. If it is confirmed, the page is corrected and "
             "the change is recorded on the <a href=\"/corrections\">corrections page</a>.</p>"),
            ("Independence and advertising",
             "<p>The site is supported by advertising served by Google AdSense. Advertisers have no say in "
             "which calculators exist, what the formulas are, or what the guides say. The site does not "
             "recommend specific financial products.</p>"),
            ("Scope and limits",
             "<p>Each calculator lists its assumptions — what it includes and what it leaves out. Where a "
             "figure depends on your circumstances (your state's professional tax, your employer's salary "
             "structure, a special-rate income), the calculator says that plainly rather than guessing.</p>"),
            ("What this site is not",
             "<p>Calculatorship is not a SEBI-registered investment adviser and does not provide "
             "investment, tax or legal advice. See the <a href=\"/disclaimer\">disclaimer</a>.</p>"),
        ])

    # ---- corrections
    pages["corrections"] = simple_page(
        "/corrections", "Corrections",
        "How to report a mistake on Calculatorship, and the log of corrections made to published pages.",
        "Accuracy matters more here than on most sites, because people make decisions with these numbers. "
        "If something is wrong, tell us and it gets fixed.",
        [
            ("How to report a mistake",
             "<p>Email <a href=\"mailto:tejascopywrites@gmail.com\">tejascopywrites@gmail.com</a> with the "
             "page address, the inputs you used and the result you saw. Or use the "
             "<a href=\"/contact\">contact page</a>.</p>"),
            ("What happens to a report",
             "<p>The figure is checked against the official source named on the page. If the report is "
             "correct, the page is fixed and an entry is added to the log below, with the date.</p>"),
            ("Correction log",
             "<p>No corrections have been published yet. When there is one, it will appear here with the "
             "date, the page and what changed.</p>"),
        ])

    # ---- privacy
    pages["privacy"] = simple_page(
        "/privacy", "Privacy Policy",
        "What data Calculatorship collects, why, and the choices you have — including advertising cookies "
        "and analytics.",
        "Short version: the calculators run in your browser and your inputs are never sent to us. The "
        "pages do load Google analytics and advertising scripts, and those use cookies.",
        [
            ("What you type into a calculator",
             "<p>Nothing. Every calculation runs in your browser using JavaScript. The amounts, rates and "
             "dates you enter are not transmitted to any server and are not stored.</p>"),
            ("What is collected automatically",
             "<p>The site uses Google Analytics to count visits and see which pages are used. Google "
             "Analytics sets cookies and receives technical information such as your approximate location, "
             "browser, device type and the pages you viewed. It does not receive your name.</p>"
             "<p>The site also carries advertising served by Google AdSense. Google and its partners use "
             "cookies to show ads based on your previous visits to this and other sites.</p>"),
            ("Cookies and advertising choices",
             "<p>You can turn off personalised advertising in "
             "<a href=\"https://adssettings.google.com\" rel=\"noopener\">Google Ads Settings</a>. You can "
             "also manage cookies in your browser. See the <a href=\"/cookies\">cookie page</a> for the "
             "list of cookies this site's scripts can set.</p>"),
            ("Who the data goes to",
             "<p>Google (analytics and advertising). No other third party receives data from this site. "
             "We do not sell or share any personal information.</p>"),
            ("Your choices",
             "<p>Blocking cookies in your browser stops the analytics and advertising scripts from setting "
             "them. The calculators continue to work, because they do not depend on cookies.</p>"),
            ("Contact",
             "<p>Questions about this policy: <a href=\"mailto:tejascopywrites@gmail.com\">"
             "tejascopywrites@gmail.com</a>.</p>"),
        ])

    # ---- terms
    pages["terms"] = simple_page(
        "/terms", "Terms of Use",
        "The terms on which Calculatorship is offered: acceptable use, intellectual property, and "
        "limitation of liability.",
        "By using Calculatorship you accept these terms. They are short, and there are no unusual clauses.",
        [
            ("What this site is",
             "<p>Calculatorship provides free educational calculators and guides. Everything on it is "
             "provided for general information only.</p>"),
            ("No advice",
             "<p>Nothing on this site is investment, tax, legal or financial advice, and no result should "
             "be relied on as one. See the <a href=\"/disclaimer\">disclaimer</a>.</p>"),
            ("Using the content",
             "<p>You may use the calculators and read the guides freely, and quote a short extract with a "
             "link back to the page. Republishing whole pages, or copying the text or design, is not "
             "permitted without written permission.</p>"),
            ("No warranty",
             "<p>The calculators and figures are provided as they are. Formulas are standard and statutory "
             "figures are sourced and dated, but no guarantee is given that a page is free of error or "
             "up to date. Rates, slabs and rules change.</p>"),
            ("Limitation of liability",
             "<p>Calculatorship is not liable for any loss arising from reliance on a result or a figure "
             "on this site. Check anything that matters against the official source or a qualified "
             "professional.</p>"),
            ("Changes",
             "<p>These terms may be updated. The date at the top of this page shows when they last "
             "changed.</p>"),
            ("Governing law",
             "<p>These terms are governed by the laws of India, and the courts of India have "
             "jurisdiction.</p>"),
        ])

    # ---- disclaimer
    pages["disclaimer"] = simple_page(
        "/disclaimer", "Disclaimer",
        "Calculatorship provides estimates for education only. It is not a SEBI-registered investment "
        "adviser and does not give investment, tax or legal advice.",
        "Every number on this site is an estimate produced by a formula from inputs you enter. It is "
        "educational information, not advice.",
        [
            ("Estimates, not promises",
             "<p>A calculator applies a formula to what you type in. It cannot know what a fund will "
             "return, what a bank will charge, or what the law will be next year. Where a rate is assumed, "
             "the result is an illustration of that assumption — not a forecast.</p>"),
            ("Not investment advice",
             "<p>Calculatorship is not a SEBI-registered investment adviser and does not recommend any "
             "security, mutual fund scheme, insurance policy or other financial product. Nothing here "
             "should be read as a recommendation to buy, hold or sell anything. For personal advice, "
             "consult a SEBI-registered investment adviser — the register is at sebi.gov.in.</p>"),
            ("Not tax or legal advice",
             "<p>Tax calculators use the slabs and limits notified for the financial year named on the "
             "page and apply them to ordinary income. They do not cover special-rate income, surcharge "
             "above the modelled limits, or your own circumstances. For your own tax position, consult a "
             "qualified tax professional.</p>"),
            ("Check the official source",
             "<p>Rates, slabs and limits change. Before relying on a figure, check it against the official "
             "source named on the page — incometax.gov.in, the EPFO, India Post, the RBI or the CBIC.</p>"),
            ("Limitation of liability",
             "<p>No liability is accepted for any loss arising from reliance on a result on this site. See "
             "the <a href=\"/terms\">terms of use</a>.</p>"),
        ])

    # ---- cookies
    pages["cookies"] = simple_page(
        "/cookies", "Cookie Policy",
        "Which cookies this site's scripts can set, what they do, and how to control them.",
        "Calculatorship itself does not set cookies to run the calculators. The analytics and advertising "
        "scripts do set them.",
        [
            ("Analytics",
             "<p>Google Analytics sets cookies to count visits and distinguish one visitor from another. "
             "They hold an anonymous identifier and do not contain your name.</p>"),
            ("Advertising",
             "<p>Google AdSense and its partners use cookies to show ads, to limit how often you see the "
             "same ad, and to measure performance. Some of those cookies may be used to show ads based on "
             "your earlier visits to other sites.</p>"),
            ("Controlling cookies",
             "<p>You can block or delete cookies in your browser settings. You can turn off personalised "
             "advertising at <a href=\"https://adssettings.google.com\" rel=\"noopener\">Google Ads "
             "Settings</a>. Blocking them does not stop the calculators working.</p>"),
            ("More detail",
             "<p>The <a href=\"/privacy\">privacy policy</a> explains what is collected and why.</p>"),
        ])

    # ---- sitemap page
    calc_list = "".join(
        f'<li><a href="/{c["slug"]}">{esc(c["name"])}</a></li>' for c in CALCS)
    guide_list = "".join(
        f'<li><a href="/guides/{g["slug"]}">{esc(g["title"])}</a></li>' for g in GUIDES)
    body = f"""  <main id="main">
    <div class="wrap">
{crumbs([("Home", "/"), ("Sitemap", None)])}
      <article class="prose">
        <h1>Sitemap</h1>
        <p class="lede">Every page on Calculatorship.</p>
        <h2>Calculators</h2>
        <ul>{calc_list}</ul>
        <h2>Guides</h2>
        <ul>{guide_list}</ul>
        <h2>Site</h2>
        <ul>
          <li><a href="/about">About</a></li>
          <li><a href="/author">Author</a></li>
          <li><a href="/editorial-policy">Editorial policy</a></li>
          <li><a href="/corrections">Corrections</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy">Privacy policy</a></li>
          <li><a href="/terms">Terms of use</a></li>
          <li><a href="/disclaimer">Disclaimer</a></li>
          <li><a href="/cookies">Cookie policy</a></li>
        </ul>
      </article>
    </div>
  </main>"""
    pages["sitemap"] = page(
        title="Sitemap: Every Page on Calculatorship", path="/sitemap",
        desc="A list of every calculator, guide and page on Calculatorship.",
        body=body,
        schema={"@context": "https://schema.org", "@graph": [
            {"@type": "WebPage", "name": "Sitemap", "url": BASE + "/sitemap"},
            breadcrumb_ld([("Home", "/"), ("Sitemap", "/sitemap")])]})

    return pages


# --------------------------------------------------------------------------
# machine files
# --------------------------------------------------------------------------

def all_urls():
    urls = ["/"]
    urls += [f'/{c["slug"]}' for c in CALCS]
    urls += ["/calculators", "/guides"]
    urls += [f'/guides/{g["slug"]}' for g in GUIDES]
    urls += ["/about", "/author", "/editorial-policy", "/corrections", "/contact",
             "/privacy", "/terms", "/disclaimer", "/cookies", "/sitemap"]
    return urls


def write_machine_files():
    urls = all_urls()
    body = "".join(
        f"  <url><loc>{BASE}{u}</loc><lastmod>{TODAY_ISO}</lastmod>"
        f"<changefreq>monthly</changefreq><priority>{'1.0' if u == '/' else '0.8'}</priority></url>\n"
        for u in urls)
    (OUT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n",
        encoding="utf-8")

    robots = """# Calculatorship robots.txt

User-agent: *
Allow: /

# Answer engines and AI crawlers are welcome to read and cite this site.
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: %s/sitemap.xml
""" % BASE
    (OUT / "robots.txt").write_text(robots, encoding="utf-8")

    # llms.txt — a plain-text map for answer engines (GEO)
    lines = ["# Calculatorship", "",
             "> Eight free calculators for India that start from the answer. Every calculator prints its "
             "formula, its step-by-step working and the official source of any statutory figure. "
             "Educational use only; not investment, tax or legal advice.", "",
             "## Calculators", ""]
    for c in CALCS:
        lines.append(f'- [{c["name"]}]({BASE}/{c["slug"]}): {c["desc"]}')
    lines += ["", "## Guides", ""]
    for g in GUIDES:
        lines.append(f'- [{g["title"]}]({BASE}/guides/{g["slug"]}): {g["desc"]}')
    lines += ["", "## Site", "",
              f"- [About]({BASE}/about): what Calculatorship covers and what it does not do",
              f"- [Author]({BASE}/author): who writes and checks the figures",
              f"- [Editorial policy]({BASE}/editorial-policy): how formulas and statutory figures are sourced",
              f"- [Corrections]({BASE}/corrections): how to report a mistake",
              f"- [Disclaimer]({BASE}/disclaimer): estimates, not advice",
              f"- [Sitemap]({BASE}/sitemap): every page", ""]
    (OUT / "llms.txt").write_text("\n".join(lines), encoding="utf-8")

    (OUT / "ads.txt").write_text(
        "google.com, pub-7598871729388798, DIRECT, f08c47fec0942fa0\n", encoding="utf-8")

    (OUT / "site.webmanifest").write_text(json.dumps({
        "name": "Calculatorship", "short_name": "Calculatorship",
        "description": "Free calculators for India that show the working.",
        "start_url": "/", "display": "standalone",
        "background_color": "#F6F0E4", "theme_color": "#14496B",
        "icons": [{"src": "/favicon.svg", "sizes": "any", "type": "image/svg+xml"}],
    }, indent=2) + "\n", encoding="utf-8")

    (ROOT / "vercel.json").write_text(json.dumps({
        "cleanUrls": True,
        "trailingSlash": False,
        "framework": None,
        "outputDirectory": "public",
        "redirects": [
            {"source": "/(.*)", "has": [{"type": "host", "value": "calculatorship.in"}],
             "destination": "https://www.calculatorship.in/$1", "permanent": True},
            {"source": "/index", "destination": "/", "permanent": True},
            {"source": "/index.html", "destination": "/", "permanent": True},
            # calculator URLs from earlier builds that are not in this set
            {"source": "/sip-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/compound-interest-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/emi-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/fd-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/income-tax-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/in-hand-salary-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/gst-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/percentage-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/age-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/discount-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/lumpsum", "destination": "/calculators", "permanent": True},
            {"source": "/cagr-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/simple-interest-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/inflation-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/scss-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/ssy-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/epf-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/nps-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/advance-tax-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/hra-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/gratuity-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/date-difference-calculator", "destination": "/calculators", "permanent": True},
            {"source": "/sip", "destination": "/calculators", "permanent": True},
            # guide URLs from earlier builds
            {"source": "/how-sip-returns-are-calculated", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-sip-returns-are-calculated", "destination": "/guides", "permanent": True},
            {"source": "/compound-interest-formula-explained", "destination": "/guides", "permanent": True},
            {"source": "/guides/compound-interest-formula-explained", "destination": "/guides", "permanent": True},
            {"source": "/how-emi-is-calculated", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-emi-is-calculated", "destination": "/guides", "permanent": True},
            {"source": "/fd-interest-calculation", "destination": "/guides", "permanent": True},
            {"source": "/guides/fd-interest-calculation", "destination": "/guides", "permanent": True},
            {"source": "/income-tax-slabs-fy-2026-27", "destination": "/guides", "permanent": True},
            {"source": "/guides/income-tax-slabs-fy-2026-27", "destination": "/guides", "permanent": True},
            {"source": "/ctc-to-in-hand-salary", "destination": "/guides", "permanent": True},
            {"source": "/guides/ctc-to-in-hand-salary", "destination": "/guides", "permanent": True},
            {"source": "/gst-from-total-bill-amount", "destination": "/guides", "permanent": True},
            {"source": "/guides/gst-from-total-bill-amount", "destination": "/guides", "permanent": True},
            {"source": "/how-to-calculate-percentage", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-to-calculate-percentage", "destination": "/guides", "permanent": True},
            {"source": "/how-age-is-calculated", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-age-is-calculated", "destination": "/guides", "permanent": True},
            {"source": "/discount-and-sale-price", "destination": "/guides", "permanent": True},
            {"source": "/guides/discount-and-sale-price", "destination": "/guides", "permanent": True},
            {"source": "/how-to-calculate-fuel-cost-for-a-trip", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-to-calculate-fuel-cost-for-a-trip", "destination": "/guides", "permanent": True},
            {"source": "/how-to-calculate-gold-jewellery-price", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-to-calculate-gold-jewellery-price", "destination": "/guides", "permanent": True},
            {"source": "/how-to-calculate-post-office-time-deposit-interest-and-maturity", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-to-calculate-post-office-time-deposit-interest-and-maturity", "destination": "/guides", "permanent": True},
            {"source": "/how-to-calculate-gst-from-total-bill-amount", "destination": "/guides", "permanent": True},
            {"source": "/guides/how-to-calculate-gst-from-total-bill-amount", "destination": "/guides", "permanent": True},
            {"source": "/blog", "destination": "/guides", "permanent": True},
            {"source": "/blog.html", "destination": "/guides", "permanent": True},
        ],
        "headers": [
            {"source": "/(.*)", "headers": [
                {"key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains"},
                {"key": "X-Content-Type-Options", "value": "nosniff"},
                {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"},
            ]},
            {"source": "/(.*)\\.(css|js|svg|png|jpg|webp|ico|woff2)$",
             "headers": [{"key": "Cache-Control", "value": "public, max-age=3600, must-revalidate"}]},
        ],
    }, indent=2) + "\n", encoding="utf-8")


# --------------------------------------------------------------------------
# 404
# --------------------------------------------------------------------------

def page_404():
    body = f"""  <main id="main">
    <div class="wrap">
      <h1>Page not found</h1>
      <p class="lede">That address does not exist on Calculatorship. It may have been renamed, or the link
      may have a typo.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/calculators">Browse calculators</a>
        <a class="btn btn-ghost" href="/guides">Read the guides</a>
      </div>
    </div>
  </main>"""
    schema = {"@context": "https://schema.org", "@type": "WebPage",
              "name": "Page not found", "url": BASE + "/404"}
    return page(title="Page not found | Calculatorship",
                desc="That page does not exist.", path="/404", body=body,
                noindex=True, ads=False, schema=schema)


# --------------------------------------------------------------------------
# main
# --------------------------------------------------------------------------

def main():
    defaults = build_defaults()
    OUT.mkdir(parents=True, exist_ok=True)

    written = []

    def put(name, html):
        (OUT / name).write_text(html, encoding="utf-8")
        written.append(name)

    put("index.html", home_page())
    put("calculators.html", calculators_page())
    put("guides.html", guides_page())

    for c in CALCS:
        put(f'{c["slug"]}.html', calculator_page(c, defaults[c["slug"]]))

    for g in GUIDES:
        put(f'guides/{g["slug"]}.html', guide_page(g))

    for name, html in trust_pages().items():
        put(f"{name}.html", html)

    put("404.html", page_404())
    write_machine_files()

    print(f"wrote {len(written)} html files")
    for w in written:
        print("  ", w)


if __name__ == "__main__":
    main()
