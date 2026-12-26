# Calculatorship — the eight-calculator build

A second, complete build of calculatorship.in: the same green theme and the same about/author
pages, with a different set of calculators — the ones the usual Indian calculator sites do not
make.

No framework, no build step needed to deploy — plain HTML, CSS and one JavaScript file.

---

## The eight calculators

Each one answers a question the standard calculators skip.

| Calculator | The question it answers |
|---|---|
| **Reverse EMI Calculator** | "I can pay ₹25,000 a month — how much loan does that support?" |
| **Loan Prepayment Calculator** | "What does paying ₹2,000 extra every month save me?" |
| **SIP Goal Calculator** | "What monthly SIP reaches ₹1 crore in 15 years?" |
| **Step-Up SIP Calculator** | "What happens if my instalment rises 10% a year?" |
| **Lumpsum vs SIP Calculator** | "Same money, invested at once or monthly — which grows more?" |
| **Salary Hike Calculator** | "What does a 15% hike mean in hand?" |
| **Gold Jewellery Price Calculator** | "What should this 22K piece actually cost?" |
| **Fuel Cost Calculator** | "What will this trip cost in petrol or diesel?" |

Each calculator has a companion guide (795–860 words) that works the reasoning through.

---

## What is in the zip

```
vercel.json          deploy config (clean URLs, redirects, headers)
README.md            this file
build.py             the generator — templates, schema, sitemap
content/             the calculators and the guides as Python data
make_og.py           regenerates public/og-image.png
dump_defaults.js     pre-computes the default result of each calculator with the page JS
public/              everything that gets served
  index.html         editorial homepage
  calculators.html   all calculators
  guides.html        all guides
  <calculator>.html  8 calculator pages
  guides/<slug>.html 8 companion guides
  about.html author.html contact.html editorial-policy.html corrections.html
  privacy.html terms.html disclaimer.html cookies.html sitemap.html 404.html
  robots.txt sitemap.xml llms.txt ads.txt site.webmanifest
  logo.svg favicon.svg og-image.png
  assets/css/style.css
  assets/js/calc.js
```

**30 HTML pages**, about 15,000 words of main content.

---

## Deploying

Vercel:

```
vercel --prod
```

or push the folder to a repository and let Vercel pick it up. `vercel.json` sets
`outputDirectory: public`, `cleanUrls: true` and `trailingSlash: false`, so `/sip-goal-calculator`
serves `sip-goal-calculator.html`.

The redirect block maps the old calculator and guide URLs to `/calculators` and `/guides`, so
nothing 404s after the switch.

Any other static host works too: the `public/` folder is the site.

---

## Before you go live — check these five things

1. **AdSense publisher ID.** The site carries `ca-pub-7598871729388798` in the `<head>` of every
   page (except the 404) and in `ads.txt`. Swap it in `build.py` (the `ADS` constant) and in
   `public/ads.txt` if the account is different.
2. **Analytics ID.** `G-0C93Q0VBQP` is in the same block — replace with your GA4 ID.
3. **Search Console token.** `<meta name="google-site-verification" …>` is the existing one.
4. **Author details.** Byline says *Tejas Waghmare*, contact `tejascopywrites@gmail.com`.
   Change `AUTHOR` in `build.py` if needed.
5. **Dates.** Every page says *Last updated 25 December 2026*. Change `TODAY` / `TODAY_ISO` in
   `build.py` and rebuild when you publish.

---

## Editing the content

The HTML is generated — edit the source and rebuild.

```
content/calcs.py        the 8 calculators: inputs, answer, formula, FAQ, links
content/guides.py       the 8 guide bodies (block grammar at the top of the file)
content/guides_extra.py extra sections spliced into each guide
content/takeaways.py    key-takeaway bullets, official sources, keyword-led titles
build.py                page templates, header/footer, schema, sitemap
make_og.py              regenerates public/og-image.png
```

```
python3 build.py            # writes everything into public/
python3 make_og.py          # optional: rebuild the OG image
```

`build.py` runs `dump_defaults.js` (needs Node) once to pre-compute the default result of each
calculator with the same JavaScript the page runs — that is why the result panel is filled in the
HTML before the script loads.

---

## SEO and GEO — what is in place

**On-page**
- One primary keyword per page, in the `<title>`, the H1, the first sentence and the URL.
- Titles under ~60 characters, meta descriptions under 160.
- Canonical, `robots` meta, Open Graph + Twitter card, 1200×630 OG image on every page.
- Breadcrumbs (visible + `BreadcrumbList` schema), internal links calculator ↔ guide.

**Structured data (JSON-LD)**
- `WebApplication` + `FAQPage` on every calculator page.
- `Article` (dates, author) on every guide.
- `Organization` and `Person` (author, with `knowsAbout`) on every page.
- `WebSite` on the homepage, `CollectionPage` on the two listings.

**Technical**
- `sitemap.xml` with `lastmod` on all 29 indexable URLs, `robots.txt` open to all including the
  named AI crawlers, `ads.txt`, web manifest, clean URLs, 404 `noindex` with no ad code.

**GEO (being cited by answer engines)**
- `llms.txt` at the root — a plain-text map of every calculator, guide and trust page.
- A **"Key takeaways"** box at the top of every guide: four number-backed bullets.
- A **"Show the working"** block on every calculator: the arithmetic in sentences a model can quote.
- An explicit **"Checked: …"** line and an **"Official sources"** list linking to incometax.gov.in /
  cbic.gov.in / rbi.org.in / amfiindia.com / bis.gov.in.
- FAQ blocks written as question → answer.

### Keyword map (one primary keyword per page)

| Page | Primary keyword | Also targets |
|---|---|---|
| / | reverse emi calculator, calculator india | calculators that work backwards |
| /reverse-emi-calculator | reverse emi calculator | loan from emi, how much loan can i get |
| /loan-prepayment-calculator | loan prepayment calculator | prepayment savings, extra emi calculator |
| /sip-goal-calculator | sip goal calculator | how much sip to reach 1 crore |
| /step-up-sip-calculator | step up sip calculator | sip increase calculator |
| /lumpsum-vs-sip-calculator | lumpsum vs sip | lumpsum vs sip calculator |
| /salary-hike-calculator | salary hike calculator | hike percentage calculator, new ctc |
| /gold-jewellery-price-calculator | gold jewellery price calculator | 22k gold price, making charges |
| /fuel-cost-calculator | fuel cost calculator | trip fuel cost, mileage cost |
| /guides/how-much-loan-does-an-emi-support | how much loan does an emi support | emi formula |
| /guides/loan-prepayment-savings | loan prepayment savings | prepayment calculator |
| /guides/sip-goal-calculation | what monthly sip reaches 1 crore | sip formula |
| /guides/step-up-sip-explained | step up sip | step up sip meaning |
| /guides/lumpsum-vs-sip | lumpsum vs sip | which is better |
| /guides/salary-hike-calculation | salary hike calculation | hike in hand salary |
| /guides/gold-jewellery-price-calculation | gold jewellery price calculation | making charges, wastage, gst |
| /guides/fuel-cost-for-a-trip | fuel cost for a trip | mileage cost formula |

---

## Legal guard-rails built into the copy

- No specific stock, fund, scheme or insurance product is recommended anywhere.
- No price targets, entry/exit levels, or claims of guaranteed returns.
- Every calculator carries an "estimate only, not a promise" note.
- Every footer says the site is not a SEBI-registered investment adviser.
- The salary-hike page says plainly that it shows arithmetic, not tax advice, and points to
  incometax.gov.in.
- Statutory figures (FY 2026-27 slabs, standard deduction, rebate limit, GST 3% on gold) are dated
  and attributed.

**Re-check before publishing:** the income tax slabs in `content/calcs.py` (the
`salary-hike-calculator` entry) and in `assets/js/calc.js` (`taxNew`) are the FY 2026-27 figures
carried over from the earlier build. Confirm them at incometax.gov.in and update both places if
they changed. The gold rate is an input, not an assumption — the page does not quote a rate.
