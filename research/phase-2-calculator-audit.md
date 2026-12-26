# Calculatorship — Phase 2: Full Calculator UX, SEO & AdSense Readiness Audit

- **Site:** `https://www.calculatorship.in/`
- **Branch:** `feature/post-office-time-deposit-article` (PR #31)
- **Audit date:** December 21, 2026
- **Mode:** Audit-only. No website code, HTML, CSS, JavaScript, metadata, formulas, or articles were modified. No commits, pushes, or merges were performed.

---

## 1. Executive Summary

All 20 calculators across `public/` are functional, indexable, included in `sitemap.xml`, carry unique titles and meta descriptions, have one `<h1>`, live `aria-live="polite"` result regions, reset buttons, error slots, and valid JSON-LD with zero duplicate AdSense/GA4/GSC tags.

However, automated inspection of all 20 calculator HTML pages uncovered **two high-impact site-wide defects** affecting 18 of 20 calculators, plus several targeted content/UX gaps:

1. **P0 — Corrupted currency symbol `(?)` instead of `(₹)` across 18 of 20 calculators (50 total occurrences):** Every core calculator label and slider `aria-label` renders literal `(?)` (for example, `Monthly Investment (?)`, `Loan Amount (?)`, `Annual Basic Salary (?)`, `Amount (?)`). Only `percentage-calculator.html` and `gold-jewellery-price-calculator.html` are clean.
2. **P1 — Identical templated boilerplate paragraph on 18 of 20 calculators:** All 18 core calculators repeat the exact same `<h2>Assumptions & Scope</h2>` sentence: *"Use this [X] Calculator to compare scenarios by adjusting the inputs or sliders above. Small changes in tenure, rate, or contribution can significantly change the final estimate over time..."* — even on calculators like GST, Gratuity, and HRA where "tenure" or "contribution" does not apply. This is a repetitive-template signal for both users and AdSense review.
3. **P1 — Outdated statutory references on 3 calculators:** `advance-tax-calculator.html` references `FY 2025-26`, `nps-calculator.html` references `Section 80C` without Income-tax Act, 2025 equivalence, and `hra-calculator.html` / `index.html` cite only `Section 10(13A)`.
4. **P1 — Structural gaps on the 2 standalone calculators:** `percentage-calculator.html` has no `.formula-box` and `0` related calculator cards; `gold-jewellery-price-calculator.html` has no `<h2>Worked Example</h2>` and `0` related calculator cards.
5. **P2 — Targeted feature & UX opportunities:** Exposing the optional `employerPfAnnual` field already implemented in `calc-core.js:inHandSalary`, adding Old vs New regime comparison on Income Tax, adding an amortization summary on EMI, and evaluating a discount mode on Percentage Calculator.

All Phase 1 / 1.1 / 1.2 / 1.3 math corrections (`incomeTax`, `inHandSalary`, `epf`, `gratuity`, `rates.js`, `sitemap.html`, `check-site.js`) remain intact in the working tree.

---

## 2. All 20 Calculator Audit Results

| # | Calculator | File | `(?)` Defects | Boilerplate `Scope` | Formula Box | Worked Ex. | Reset / Error / `aria-live` | FAQs | Related Cards | Title / Desc Len | Outdated Refs |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | SIP Calculator | `public/index.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 58 / **134** | `Section 10(13A)` |
| 2 | Lumpsum Calculator | `public/lumpsum.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 55 / 155 | None |
| 3 | CAGR Calculator | `public/cagr-calculator.html` | **4** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 53 / 157 | None |
| 4 | Compound Interest | `public/compound-interest-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 51 / 160 | None |
| 5 | Simple Interest | `public/simple-interest-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 49 / 151 | None |
| 6 | Inflation Calculator | `public/inflation-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 56 / 156 | None |
| 7 | EMI Calculator | `public/emi-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 54 / 156 | None |
| 8 | FD Calculator | `public/fd-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 59 / 155 | `Section 80C` (paired w/ 2025 Act) |
| 9 | SCSS Calculator | `public/scss-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 55 / 155 | None |
| 10 | SSY Calculator | `public/ssy-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 56 / 156 | None |
| 11 | EPF Calculator | `public/epf-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 57 / 157 | `FY 2025-26` (latest notified rate, intentional) |
| 12 | NPS Calculator | `public/nps-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 55 / 158 | `Section 80C` |
| 13 | Income Tax | `public/income-tax-calculator.html` | **4** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 55 / 148 | `Section 87A` (paired w/ Sec 156) |
| 14 | Advance Tax | `public/advance-tax-calculator.html` | **4** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 56 / 158 | `FY 2025-26` |
| 15 | HRA Calculator | `public/hra-calculator.html` | **8** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 56 / 155 | `Section 10(13A)` |
| 16 | In-Hand Salary | `public/in-hand-salary-calculator.html` | **6** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 53 / 152 | None |
| 17 | Gratuity Calculator | `public/gratuity-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 55 / 159 | None |
| 18 | GST Calculator | `public/gst-calculator.html` | **2** | **Yes** | Yes | Yes | Y / Y / Y | 3 | 3 | 56 / 149 | None |
| 19 | Percentage | `public/percentage-calculator.html` | 0 | No | **No** | Yes | Y / Y / Y | 4 | **0** | 56 / 154 | None |
| 20 | Gold Jewellery Price | `public/gold-jewellery-price-calculator.html` | 0 | No | Yes | **No** | Y / Y / Y | 6 | **0** | 54 / 152 | None |

---

## 3. Individual Page UX & SEO Findings

- **Encoding bug (`(?)` instead of `(₹)`):** Affects 50 labels/aria-labels across the 18 core calculators. Highest concentration: `hra-calculator.html` (8), `in-hand-salary-calculator.html` (6), `cagr-calculator.html` (4), `income-tax-calculator.html` (4), `advance-tax-calculator.html` (4).
- **Repeated boilerplate copy:** All 18 core calculators repeat an identical generic `Assumptions & Scope` paragraph that does not match non-compounding tools (`gst-calculator`, `hra-calculator`, `gratuity-calculator`, `advance-tax-calculator`, `in-hand-salary-calculator`).
- **Short meta description:** `public/index.html` is 134 chars (slightly below 150–160 target).
- **Percentage Calculator (`public/percentage-calculator.html`):** Clean encoding and 4 FAQs, but lacks a `.formula-box` and related calculator cards (should link to GST, Simple Interest, CAGR, and the Percentage article).
- **Gold Jewellery Price Calculator (`public/gold-jewellery-price-calculator.html`):** Strongest standalone UI and 6 FAQs, but lacks a `<h2>Worked Example</h2>` and related calculator cards (should link to GST, Percentage, and the Gold Jewellery article).
- **In-Hand Salary Calculator (`public/in-hand-salary-calculator.html`):** `calc-core.js:inHandSalary` accepts an optional 5th `employerPfAnnual` parameter, but the HTML form does not expose it yet.
- **EPF Calculator (`public/epf-calculator.html`):** Math, Para 42(1)(a)(iii), July 1, 2026 circular, S.O. 5109(E) wage ceiling, and `₹44,39,495` default corpus are now aligned (Phase 1.3). Still has 2 `(?)` label bugs and boilerplate `Scope` copy.
- **Income Tax Calculator (`public/income-tax-calculator.html`):** Math, Section 156, Section 202(1), surcharge, and special-rate disclaimer are aligned (Phase 1.2). Still has 4 `(?)` label bugs and boilerplate `Scope` copy. Could benefit from a side-by-side Old vs New Regime comparison output.

---

## 4. AdSense & Trust Readiness Findings

- **Strong baseline:** All 20 calculators carry exactly 1 `google-adsense-account` meta, 1 `adsbygoogle.js` loader, 1 GA4 snippet pair, and 1 GSC verification meta. Zero duplicate loaders, zero `TODO:`/`FIXME:`/`Lorem ipsum` strings.
- **Trust links accessible:** Header and footer expose About, Contact, Privacy, Terms, Disclaimer, Editorial Policy, Corrections, Cookies, and Sitemap.
- **Primary AdSense/credibility risks found:**
  1. **Broken `(?)` rupee symbols** on 18 calculators look unprofessional and harm usability/trust on Indian personal finance tools.
  2. **Identical boilerplate `Assumptions & Scope` paragraphs** across 18 pages weaken perceived originality and page-level usefulness.
  3. **Inconsistent legal years** (`FY 2025-26` on Advance Tax; `Section 80C` / `Section 10(13A)` only on NPS/HRA/Home).
- **Note:** AdSense approval cannot be guaranteed by any audit or fix.

---

## 5. Technical & Performance Findings

- Lightweight single stylesheet (`style.css`: 49.1 KB) and modular vanilla JS (`calc-core.js`: 15.2 KB, `calc-ui.js`: 7.4 KB). No bloated frameworks or unnecessary dependencies.
- All 20 calculator pages include `id="calc-form"`, `id="calc-reset"`, `id="calc-error"`, and `aria-live="polite"`.
- Zero broken internal links across all 37 HTML files (verified in Phase 1 checks).
- **Not measured in this environment:** Live browser screenshots, Lighthouse scores, Core Web Vitals (LCP/INP/CLS), and runtime console errors. Do not assume scores.

---

## 6. Prioritised Recommendations (P0–P3)

### P0 — Critical
1. **Replace all 50 `(?)` encoding defects with `(₹)` across 18 core calculator HTML files**
   - Files: All 18 core calculator HTML files (excluding `percentage-calculator.html` and `gold-jewellery-price-calculator.html`).
   - Why: Broken labels and screen-reader `aria-label` strings harm every user and severely hurt trust.
   - Regression risk: Very low (string replacement only; run `check-site.js` and `sync-partials.js --check` after).

### P1 — High
2. **Replace identical boilerplate `Assumptions & Scope` paragraphs with concise, calculator-specific text**
   - Files: All 18 core calculator HTML files.
   - Why: Removes repetitive template text (AdSense quality & UX clarity).
   - Regression risk: Very low.
3. **Update outdated statutory references on `advance-tax-calculator.html` (`FY 2025-26`), `nps-calculator.html` (`Section 80C`), and `hra-calculator.html` / `index.html` (`Section 10(13A)`)**
   - Requires checking exact official Income-tax Act, 2025 equivalents before replacing.
   - Regression risk: Low (verify FAQ JSON-LD parity).
4. **Add `.formula-box` and related calculator cards to `percentage-calculator.html`, and add `<h2>Worked Example</h2>` + related calculator cards to `gold-jewellery-price-calculator.html`**
   - Why: Closes structural consistency and internal-linking gaps.
   - Regression risk: Low.

### P2 — Medium
5. **Expose optional Employer PF input on `in-hand-salary-calculator.html`** (already supported in `calc-core.js`).
   - Regression risk: Medium (update default UI & prerendered result cleanly, preserve 4-arg API).
6. **Add side-by-side Old vs New Regime comparison summary on `income-tax-calculator.html`**.
   - Regression risk: Medium (UI addition only; reuse `core.incomeTax()`).
7. **Expand `public/index.html` meta description from 134 to 150–160 chars**.
   - Regression risk: Very low.
8. **Add link from calculator pages to their matching published guides** (`percentage-calculator` → Percentage article, `gst-calculator` → GST article, `gold-jewellery-price-calculator` → Gold Jewellery article).
   - Regression risk: Very low.

### P3 — Optional
9. **Add a discount-calculation mode to `percentage-calculator.html`**.
10. **Add an optional year-by-year amortization summary table to `emi-calculator.html`**.
11. **Convert the 3 gold JPEG images (~100–111 KB each) to WebP**.

---

## 7. Suggested Implementation Batches

- **Batch 1 (Quickest, highest trust impact — zero logic risk):**
  Fix all 50 `(?)` → `(₹)` defects across the 18 core calculators + replace boilerplate `Assumptions & Scope` paragraphs with concise, accurate tool-specific copy.
- **Batch 2 (Internal linking & standalone page completeness):**
  Add `.formula-box` and related calculator/guide cards to `percentage-calculator.html`; add `<h2>Worked Example</h2>` and related calculator/guide cards to `gold-jewellery-price-calculator.html`; add guide links on `gst-calculator.html`; expand `index.html` meta description.
- **Batch 3 (Statutory reference updates — requires official-source check first):**
  Update `advance-tax-calculator.html`, `nps-calculator.html`, `hra-calculator.html`, and `index.html` (paired Income-tax Act, 2025 + 1961 Act references).
- **Batch 4 (Interactive UX enhancements — separate PR recommended):**
  Expose optional `employerPfAnnual` input in `in-hand-salary-calculator.html`; Old vs New Regime comparison panel in `income-tax-calculator.html`; optional EMI amortization table and Percentage discount mode.

---

## 8. Items Requiring Official-Source Verification Before Batch 3

- Exact Income-tax Act, 2025 section number replacing **Section 10(13A)** (HRA exemption).
- Exact Income-tax Act, 2025 section number replacing **Section 80CCD(1B)** / NPS deduction provisions.
- Advance tax instalment due dates and threshold under **Income-tax Act, 2025** (FY 2026-27).
- FY 2026-27 EPF interest rate once formally notified by EPFO (currently using notified FY 2025-26 rate of 8.25%).
