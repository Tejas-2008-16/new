# Calculatorship — Final Pre-Release Browser QA Report

- **Branch:** `feature/post-office-time-deposit-article` (PR #31)
- **Date:** December 21, 2026
- **Mode:** Audit-only (zero website files modified; nothing staged, committed, pushed, or merged)

---

## 1. Browser & Automation Environment

- **Tool:** Playwright (`node_modules/playwright`, headless Chromium)
- **Local Server:** `tools/dev-server.js` serving `http://localhost:3000` (with Vercel `cleanUrls` and redirects; started and terminated within the same run)
- **Viewports:** Desktop `1440 × 900`, Mobile `390 × 844`
- **External requests:** Intentionally aborted during automated run (AdSense/GA4 blocked to prevent artificial ad impressions and keep testing offline/deterministic)

---

## 2. Pages Tested (32 Routes × 2 Viewports = 64 Checks)

- **All 20 Calculators:** `/`, `/lumpsum`, `/cagr-calculator`, `/compound-interest-calculator`, `/simple-interest-calculator`, `/inflation-calculator`, `/emi-calculator`, `/fd-calculator`, `/scss-calculator`, `/ssy-calculator`, `/epf-calculator`, `/nps-calculator`, `/income-tax-calculator`, `/advance-tax-calculator`, `/hra-calculator`, `/in-hand-salary-calculator`, `/gratuity-calculator`, `/gst-calculator`, `/percentage-calculator`, `/gold-jewellery-price-calculator`
- **Hub, Articles & Trust Pages (12):** `/calculators`, `/blog`, `/sitemap`, `/how-to-calculate-percentage`, `/how-to-calculate-gst-from-total-bill-amount`, `/how-to-calculate-gold-jewellery-price`, `/post-office-time-deposit-calculator`, `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer`

---

## 3. Desktop & Mobile Coverage Summary

- **HTTP 200 status:** 64 / 64 PASS
- **Horizontal overflow (`scrollWidth > innerWidth`):** 0 / 64 (zero overflow on all desktop and mobile pages)
- **Broken images (`naturalWidth === 0`):** 0 / 64
- **Duplicate DOM IDs:** 0 / 64
- **Remaining `(?)` currency defects:** 0 / 64 (all 52 repaired in Phase 2 Batch 1 render as `₹`)
- **Console errors (excluding intentionally blocked external ad/analytics hosts):** 0 / 64
- **Uncaught JavaScript exceptions (`pageerror`):** 0 / 64
- **Local 404 requests:** 0 / 64

---

## 4. Calculator Functionality Results

- 19 of 20 calculators updated results on first-input change and restored exact initial results on Reset click.
- **Gold Jewellery Price Calculator:** First numeric field (`#inp-rate`) starts empty alongside required `#inp-weight`, so changing only `#inp-rate` properly waits for `#inp-weight`. When all illustrative fields were filled (`7000`, `10`, `12`, `500`), it computed **`₹81,267`** (`PASS`).

---

## 5. Special Calculator Test Results

- **Income Tax Calculator (`/income-tax-calculator`):**
  - Old vs New Regime dropdown switch updates result: **PASS**
  - Visible note beside result mentions `Section 156`: **PASS**
  - Visible note beside result discloses `special-rate` income exclusion: **PASS**
- **EPF Calculator (`/epf-calculator`):**
  - Default corpus displays `₹44,39,495`: **PASS**
  - Visible note mentions `Para 42`: **PASS**
  - Visible note mentions `₹25,000` wage ceiling: **PASS**
- **HRA Calculator (`/hra-calculator`):**
  - 50% option lists all 8 Rule 279 cities (`Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune, Ahmedabad`): **PASS**
  - 40% option reads `40% Limit — All other locations`: **PASS**
  - Automated toggle check (`rent = 400000`, default `hra = 240000`, `basic = 600000`): both 50% (`300000`) and 40% (`240000`) were capped by `actualHra = 240000`, so the result stayed `₹2,40,000` (test-input choice, not a code bug). Code inspection confirms `v.metro === "1"` switches between `0.50` and `0.40`.
- **Gold Jewellery Price Calculator (`/gold-jewellery-price-calculator`):**
  - Illustrative inputs (`22K, 10g, ₹7,000/g, 12%, ₹500, 3% GST`) produce **`₹81,267`**: **PASS**
- **GST Calculator (`/gst-calculator`):**
  - Inclusive vs Exclusive mode switch updates result: **PASS**

---

## 6. Console, Network & Tracking Findings

- **Local network failures / 404s:** 0
- **JavaScript exceptions:** 0
- **AdSense / GA4 / GSC tags:** Exactly 1 `google-adsense-account`, 1 `adsbygoogle.js`, 1 `google-site-verification`, and 1 `gtag/js` loader on every inspected page.

---

## 7. Screenshots Created (`research/browser-qa-screenshots/`)

1. `home-desktop.png` (1440×900)
2. `home-mobile.png` (390×844) — visually inspected (`Monthly Investment (₹)` clean, zero overflow)
3. `income-tax-desktop.png` (1440×900)
4. `epf-desktop.png` (1440×900)
5. `hra-desktop.png` (1440×900) — visually inspected (`Annual Basic Salary (₹)` clean, result card clean)
6. `percentage-desktop.png` (1440×900)
7. `gold-jewellery-desktop.png` (1440×900)
8. `po-td-article-desktop.png` (1440×900)
9. `po-td-article-mobile.png` (390×844) — visually inspected (`P × ((1 + r/4)⁴ − 1)` renders with crisp superscript `4`, zero overflow)

---

## 8. Prioritised Issue List (P0–P3)

- **P0 — Critical:** None reproduced.
- **P1 — High:** None reproduced.
- **P2 — Medium (1 item found by visual screenshot inspection):**
  - **URL:** `/hra-calculator` (Desktop & Mobile)
  - **Location:** Result card short note (`public/assets/js/disclaimers.js` line 18 and prerendered line 145 of `public/hra-calculator.html`)
  - **Actual:** Displays `"Section 10(13A) HRA exemption applies only under the Old Tax Regime."`
  - **Expected:** Pair with Tax Year 2026-27 reference (`Section 11 / Rule 279; formerly Section 10(13A)`) for consistency with the rest of the page.
  - **Screenshot:** `research/browser-qa-screenshots/hra-desktop.png`
- **P3 — Low (1 cosmetic item found by visual screenshot inspection):**
  - **URL:** All calculator pages at `1440 × 900` (`.calc-strip-inner`)
  - **Actual:** `"Advance Tax"` clips slightly at the right edge of the scrollable calculator strip (`hra-desktop.png`). No document-level horizontal overflow occurs.
  - **Expected:** Optional right-edge scroll-fade hint so desktop users notice remaining tabs.

---

## 9. Pages / Checks Not Tested

- Live production AdSense ad rendering, GA4 network beacons, and GSC live crawl (external requests intentionally aborted).
- Lighthouse / Core Web Vitals (LCP/INP/CLS) scores were not measured.
- Non-core trust pages `/editorial-policy`, `/corrections`, `/cookies` were not included in the 32-route Playwright loop (already validated statically by `check-site.js`).

---

## 10. Overall Release-Readiness Assessment

**Ready to commit, push, and preview on PR #31.** Zero P0/P1 issues reproduced across 64 Playwright desktop/mobile checks; rupee symbols, formulas, superscripts, responsive tables, and interactive calculators all render and function cleanly. The single P2 consistency note (`disclaimers.js` line 18 for HRA) can be fixed in a 1-line edit before committing or in a follow-up.

---

## 11. Git Status

- **Before audit:** 29 modified files + untracked `research/phase-2-calculator-audit.md` (30 entries).
- **After audit:** Same 29 modified files + untracked `research/phase-2-calculator-audit.md`, `research/final-browser-qa-report.md`, and `research/browser-qa-screenshots/` (9 PNGs). Zero website files touched; nothing staged, committed, pushed, or merged.
