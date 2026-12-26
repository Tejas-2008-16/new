# Calculatorship — Content Quality, SEO, AEO & GEO Implementation Report

**Date:** 2026-12-23  
**Base Commit (`origin/main`):** `7e93580` (`Merge pull request #32 from Tejas-2008-16/fix/final-compliance-followup`)  
**Feature Branch:** `feature/content-seo-aeo-geo-improvements`  
**PR Status:** Created as a new PR against `main` (not merged, not deployed)

---

## 1. Executive Summary

This multi-agent pass audited and improved Calculatorship's factual accuracy, editorial quality, technical SEO, on-page SEO, Answer Engine Optimisation (AEO), Generative Engine Optimisation (GEO), and AdSense visitor-trust foundation while preserving the existing brand design, colour palette, general-purpose positioning, and calculator formulas.

PR #32 was already merged into `origin/main` (`7e93580`) prior to starting, so this branch was cleanly branched from `origin/main` with zero duplicated PR #32 commits and zero edits to historical untracked compliance reports.

---

## 2. Agents Launched and Responsibilities

| Agent | Role | Status |
|---|---|---|
| **Agent 1** | Fuel Article Fact-Checking & Regulatory Research (`search_web` primary-source verification) | Completed |
| **Agent 2** | Fuel Article Editorial Specialist (readability, arithmetic, repetition, humanizer audit) | Completed |
| **Agent 3** | Technical SEO Specialist (all 42 HTML files, sitemap, robots, redirects, headings, links, JSON-LD) | Completed |
| **Agent 4** | On-Page SEO & Keyword Research Specialist (live SERP competitor checks, keyword map) | Completed |
| **Agent 5** | AEO & GEO Specialist (direct answers, calculator clarity, `llms.txt`, schema consistency) | Completed |
| **Agent 6** | AdSense Content Quality & Visitor Trust Auditor (positioning, typos, claims, author transparency) | Completed |
| **Agent 7** | Independent QA & Regression Reviewer (diff audit, DOM/JSON-LD scripts, Playwright desktop+mobile smoke test) | Completed |

---

## 3. Research Performed & Official Sources Verified

Primary-source checks (Agent 1) and live SERP competitor checks (Agent 4: TollGuru India, ReachbyRoutes, Calculator.net, Groww, Zoho, timeanddate, etc.) were performed on **2026-12-23**.

Verified regulatory & official sources for the fuel cost article:
- **December 21, 2026 Rajya Sabha written reply** (MoS Petroleum & Natural Gas Suresh Gopi) — verified via corroborated automotive/news coverage confirming 3%–5% figure for certain E10-designed vehicles running on E20 (note: no direct `sansad.in`/PIB URL surfaced in search results).
- **PIB / MoPNG PRID `2155558`** (August 12, 2025) — `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2155558`
- **NITI Aayog & MoPNG Roadmap PDF** (June 2021) — `https://niti.gov.in/sites/default/files/2021-06/EthanolBlendingInIndia_compressed.pdf`
- **MoRTH `G.S.R. 26(E)`** (January 13, 2026) & **`S.O. 2747(E)`** (May 29, 2026) — confirmed April 1, 2027 effective date for AIS-213 AC-on disclosures; clarified `S.O. 2747(E)` amends principal notification `S.O. 1365(E)` issued under CMVR Rule 124.
- **BEE CAFE notifications** — `S.O. 1072(E)`, `S.O. 5020(E)`, `S.O. 5346(E)`, and corrigendum `S.O. 5436(E)` (October 2, 2026).
- **CBIC CGST Act, 2017 Section 9(2)** — `https://cbic-gst.gov.in/gst-acts.html`
- **PPAC RSP price build-up** — `https://ppac.gov.in/prices/retail-selling-price`
- **IOCL daily 6:00 AM revision & SMS `RSP <Dealer Code>` to `92249 92249`** — `https://iocl.com/petrol-diesel-price`
- **BPCL Hello BPCL** (`https://www.bharatpetroleum.in/Our-Businesses/HelloBPCL.aspx`) & **HPCL HP Retail** (`https://www.hpretail.in/`)

No search volumes, keyword difficulties, reviews, ratings, credentials, or Gazette URLs were fabricated.

---

## 4. Fuel Article Issues Identified & Resolved

In `public/how-to-calculate-fuel-cost-for-a-trip.html`:
1. Trimmed `<title>`, `og:title`, and `twitter:title` from 63 → 57 characters (`How to Calculate Trip Fuel Cost in India | Calculatorship`).
2. Explicitly labelled the `±1.0 L` auto-cutoff swing as a hypothetical illustration (not a universal or measured pump-nozzle error).
3. Clarified that `S.O. 2747(E)` (May 29, 2026) amends principal notification `S.O. 1365(E)` issued under CMVR Rule 124, and simplified the MIDC / AIS-213 / CAFE paragraph into plain language.
4. Added inline link to `PIB PRID 2155558`, added `"when running on E20"` to the NITI Aayog sentence, and aligned wording with the Dec 21, 2026 Rajya Sabha written reply (`"driving habits, driving conditions, and vehicle maintenance"`).
5. Qualified the 6:00 AM IST daily fuel-price review sentence without claiming rates pause only when inputs hold steady.
6. Changed `"exact 7.7273 L"` / `"exact 17.7778 L"` to `"unrounded"`, replaced prose em dashes (including the table note caught by Agent 7 QA), split ARAI/BEE and BPCL/HPCL into separate accurately described source bullets, added contextual `/percentage-calculator` link on the 10% buffer row, and updated `dateModified` / `Last reviewed` to `2026-12-23`.
7. Synced `hpcl.co.in` → `hpretail.in` and updated verification rows in `research/how-to-calculate-fuel-cost-for-a-trip.md`, and logged Round 3 in `CALCULATORSHIP_FUEL_ARTICLE_EDITORIAL_IMPROVEMENT_REPORT.md`.

---

## 5. Technical SEO, On-Page SEO, AEO, GEO & Trust Improvements

### Technical SEO
- Merged duplicate `class` attribute on `public/index.html:150` (`class="calc-results-navy stat-grid"`).
- Removed orphaned `BreadcrumbList` from `public/index.html` JSON-LD (no visible breadcrumb on homepage).
- Replaced `<h4>` category titles inside `<nav>` with `<p class="nav-dropdown-title">` in `src/partials/header.html` (synced site-wide) and matched styles in `public/assets/css/style.css`.
- Fixed `public/sitemap.html` (caught by Agent 7 QA): wrapped its stale inline header with `<!-- @partial:header -->` so it drops 4 `<h4>` nav headings and gains the 4 missing Everyday & General calculators.
- Fixed skipped heading level (`<h1>` → `<h3>`) on `Key Takeaways` in 3 articles (`gold-jewellery-price`, `gst-from-total-bill-amount`, `post-office-time-deposit`) by switching to `<h2 id="key-takeaways">`.
- Fixed `id="estimates-only-amp-no-warranty"` → `id="estimates-only-no-warranty"` in `public/terms.html`.
- Standardized `"operatingSystem":"All"` in `public/gold-jewellery-price-calculator.html` JSON-LD.

### On-Page SEO & Internal Linking
- Updated `public/gst-calculator.html` meta/OG/Twitter/JSON-LD descriptions to naturally cover `reverse-calculate GST` and `IGST`, and added reciprocal `<main>` links to `/how-to-calculate-gst-from-total-bill-amount` (fixing the <3 inbound links defect), `/gold-jewellery-price-calculator`, and `/discount-calculator`.
- Added contextual link to `/discount-calculator` in `public/how-to-calculate-percentage.html` and `public/percentage-calculator.html`.
- Updated `public/blog.html` title/meta description to reflect all 5 guides (everyday + finance) and fixed the garbled duplicate phrase in JSON-LD.
- Updated `public/calculators.html` HRA card description to match `Tax Year 2026-27: Sec 11 / Rule 279; formerly Sec 10(13A)`.
- Updated `docs/keyword-map.md` in place from 29 stale URLs ("All 18 Financial Calculators", `/sip`) to all 40 indexable URLs + `404.html` with paired guide/calculator mapping and cannibalisation boundaries.

### AEO, GEO & AdSense Content Quality / Trust
- Added missing `/blog` hub link to `public/llms.txt`.
- Added concise `<h2>Assumptions &amp; Limitations</h2>` sections to `public/age-calculator.html`, `public/discount-calculator.html`, and `public/date-difference-calculator.html` so all 6 everyday calculators transparently state scope and exclusions.
- Added honest CGPA conversion note in `public/percentage-calculator.html` and natural Indian shopping phrasing (`festival sale followed by a coupon or bank offer`, `MRP`) in `public/discount-calculator.html`.
- Clarified `public/gratuity-calculator.html` scope (interactive form calculates covered-employee `15/26` only; `15/30` is reference-only).
- Fixed duplicate word typo `"tax and tax"` in `public/corrections.html`, and apostrophe typos `child-s` / `employer-s` in `public/ssy-calculator.html` and `public/epf-calculator.html` JSON-LD.
- Aligned general-purpose positioning (everyday calculators + Indian finance tools) across `public/index.html`, `public/about.html` (listing all 6 Everyday & General calculators), `public/contact.html`, `public/editorial-policy.html`, `public/corrections.html`, and `public/blog.html`.

---

## 6. Test Results & Independent QA

- `node --test tests/*.test.js` → **55 passed, 0 failed, 0 skipped** (updated `tests/fuel-and-meta.test.js` `dateModified` assertion from `2026-12-22` to `2026-12-23`).
- `node tools/sync-partials.js --check` → `checked 42 file(s), 0 updated.`
- `node tools/generate-sitemap.js --check` → `40 URLs up to date.`
- `node tools/check-site.js` → `OK (41 HTML files, 0 warning(s))`
- `node tools/check-vercel.js` → `OK (13 redirects verified)`
- **Agent 7 Independent QA:** Verified valid JSON-LD (41/41), exact 1 `<h1>` (41/41), zero `<h1>`→`<h3>` skips (41/41), zero duplicate `class` attributes (42/42), GST guide inbound links (3), fuel article title length (57 chars), and Playwright smoke test across desktop (`1280×800`) and mobile (`390×844`) on `/`, `/fuel-cost-calculator`, `/how-to-calculate-fuel-cost-for-a-trip`, and `/gst-calculator` (**0 page errors, 0 horizontal overflow**).
- **Agent 7 defects caught & resolved:**
  1. `public/sitemap.html` stale inline header wrapped with `<!-- @partial:header -->` (removes 4 `<h4>` nav headings and adds 4 missing Everyday & General links).
  2. Removed remaining body/table em dash in `public/how-to-calculate-fuel-cost-for-a-trip.html`.

---

## 7. Remaining Limitations (Honestly Noted)

- No direct `sansad.in`/PIB URL surfaced for the December 21, 2026 Rajya Sabha written reply; ARAI, BEE, and HP Retail links point to official organisation/retail portals rather than individual Gazette PDFs.
- `public/privacy.html` received **only** the 4-line header partial sync (`<h4>` → `<p class="nav-dropdown-title">`); zero privacy/policy prose or compliance text was altered.
- Untracked historical reports (`CALCULATORSHIP_COMPLIANCE_RISK_AUDIT.md`, `CALCULATORSHIP_POST_IMPLEMENTATION_QA.md`) were left untouched and excluded from Git commits.
- Broader structural items intentionally deferred (out of scope for a minimal, low-risk PR): consolidating duplicate `Assumptions & Scope` / `Assumptions & Limitations` headings across the 18 older finance calculators, adding `.author-box` to the 6 everyday calculators, and adding external primary-source links to all statutory finance calculators.
- `public/404.html` retains its canonical tag because `tools/check-site.js` explicitly enforces a canonical check across HTML files.
- `src/partials/snippets-noads.html` was left unchanged to avoid interfering with AdSense verification/snippet configuration.
