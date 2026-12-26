# Calculatorship — Calculator UI, Calculator Strip & Post Office Article URL Fix Report

**Date:** 2026-12-22  
**Branch:** `fix/final-compliance-followup`  
**Pull Request:** https://github.com/Tejas-2008-16/calculatorship/pull/32 (existing PR, updated in place)  
**Repository:** https://github.com/Tejas-2008-16/calculatorship.git

---

## 1. Summary

This update resolves the remaining navigation, visual-polish, and article-URL consistency issues on PR #32 without modifying any compliance fixes, M-06 (`public/privacy.html`), historical audit/QA reports, or unrelated calculator formulas:

1. **Calculator Strip (`calc-strip`)**: Synchronized all **24 calculators** (plus the `All` hub link = 25 ordered links) across **25 pages** (`public/calculators.html` and all 24 calculator HTML pages) with exact static active-state markup (`class="calc-strip-link is-active" aria-current="page"`).
2. **Shared CSS & Interactive Selection Controls**: Added consistent form-control, segmented radio control, toggle card, result card, help text, error alert, and active strip-link styles in `public/assets/css/style.css`, and upgraded controls on `/age-calculator`, `/discount-calculator`, `/fuel-cost-calculator`, `/date-difference-calculator`, `/percentage-calculator`, and `/gold-jewellery-price-calculator`.
3. **Post Office Time Deposit Article URL Correction**: Renamed `/post-office-time-deposit-calculator` to `/how-to-calculate-post-office-time-deposit-interest-and-maturity`, updated all internal references, canonical/Open Graph/JSON-LD metadata, `sitemap.xml`, `sitemap.html`, and `llms.txt`, and added a permanent 301 redirect in `vercel.json`.
4. **Regression Tests**: Added `tests/nav-and-redirects.test.js` covering all 24 calculator-strip links/active states and the Post Office article redirect/zero stale references.

---

## 2. Exact Files Created, Renamed, and Modified

### Created
- `tests/nav-and-redirects.test.js`
- `CALCULATORSHIP_UI_AND_URL_FIX_REPORT.md`

### Renamed & Updated
- `public/post-office-time-deposit-calculator.html` → `public/how-to-calculate-post-office-time-deposit-interest-and-maturity.html`

### Modified
- `public/assets/css/style.css`
- `public/assets/js/pages/fuel-cost-calculator.js`
- `public/age-calculator.html`
- `public/discount-calculator.html`
- `public/fuel-cost-calculator.html`
- `public/date-difference-calculator.html`
- `public/percentage-calculator.html`
- `public/gold-jewellery-price-calculator.html`
- `public/advance-tax-calculator.html`
- `public/cagr-calculator.html`
- `public/calculators.html`
- `public/compound-interest-calculator.html`
- `public/emi-calculator.html`
- `public/epf-calculator.html`
- `public/fd-calculator.html`
- `public/gratuity-calculator.html`
- `public/gst-calculator.html`
- `public/hra-calculator.html`
- `public/in-hand-salary-calculator.html`
- `public/income-tax-calculator.html`
- `public/index.html` (SIP Calculator)
- `public/inflation-calculator.html`
- `public/lumpsum.html`
- `public/nps-calculator.html`
- `public/scss-calculator.html`
- `public/simple-interest-calculator.html`
- `public/ssy-calculator.html`
- `public/blog.html`
- `public/sitemap.html`
- `public/sitemap.xml`
- `public/llms.txt`
- `vercel.json`

### Explicitly Excluded / Untouched
- `public/privacy.html` (M-06 remains untouched pending Indian legal review)
- `CALCULATORSHIP_COMPLIANCE_RISK_AUDIT.md` (untracked, not staged)
- `CALCULATORSHIP_POST_IMPLEMENTATION_QA.md` (untracked, not staged)
- `CALCULATORSHIP_FINAL_FOLLOWUP_REPORT.md` (untouched)
- `CALCULATORSHIP_NEW_CALCULATORS_REPORT.md` (untouched)
- `CALCULATORSHIP_SCHEMA_SEO_AUDIT.md` (untouched)
- `CALCULATORSHIP_TECHNICAL_SEO_AUDIT.md` (untouched)
- `CALCULATORSHIP_PR32_FINAL_FIX_REPORT.md` (untouched)

---

## 3. Calculator Strip & Static Active-State Handling

- **Coverage:** All 25 pages (`public/calculators.html` + 24 calculator pages) now render the exact same 25 ordered links (`All` + 24 calculators) in `.calc-strip`.
- **Active State:** Each calculator page has exactly one active link with `class="calc-strip-link is-active"` and `aria-current="page"`, pointing to its own canonical URL.
- **Sync Safety:** Removed `<!-- @partial:calc-strip -->` markers from the four new calculator pages (`age-calculator.html`, `discount-calculator.html`, `fuel-cost-calculator.html`, `date-difference-calculator.html`) so running `node tools/sync-partials.js` does not overwrite page-specific active states.
- **Visual Treatment:** `.calc-strip-link.is-active` uses `var(--primary-soft)` background, `var(--primary)` text, and a `var(--accent)` bottom border so the active calculator is clearly distinguishable without hovering.

---

## 4. Shared CSS & Control Improvements (All Six Calculators)

Root cause of unstyled controls on the newer calculators: `.field input` in `public/assets/css/style.css` only targeted `input[type="number"]` and `select`, omitting `input[type="date"]` and `input[type="text"]`, and there were no shared `.segmented-control` or `.toggle-card` styles.

### Shared Styling (`public/assets/css/style.css`)
- Extended `.field input` styles to cover `input[type="date"]` and `input[type="text"]` with consistent 44px min-height, padding, border, radius, hover, focus ring, and disabled states.
- Added `.field-help` for concise inline input hints.
- Added `.segmented-control` and `.segmented-option` for accessible radio-group selection controls with distinct checked, hover, and focus-visible states.
- Added `.toggle-card`, `.toggle-card-text`, and `.toggle-card-sub` for full-card clickable checkbox controls using `:has(input:checked)` and `:has(input:focus-visible)`.
- Polished `.calc-results-card` accent top border, `.stat-row .result-value` emphasis, `.calc-empty-state`, `.calc-short-note`, alert-styled `.field-error`, and `.calc-strip-link.is-active`.

### Calculator-Specific Control Updates
1. **Age Calculator (`/age-calculator`)**: Benefits from unified date-input styling, `.field-help`, `.calc-results-card`, and active strip state.
2. **Discount Calculator (`/discount-calculator`)**: Benefits from unified input, help, result-card, error, and active strip styling.
3. **Fuel Cost Calculator (`/fuel-cost-calculator`)**: Converted `<select id="inp-trip-type">` to an accessible `.segmented-control` radio group (`One-way` / `Round trip (×2)`) and updated `public/assets/js/pages/fuel-cost-calculator.js` accordingly.
4. **Date Difference Calculator (`/date-difference-calculator`)**: Wrapped `#inp-inclusive` in `.toggle-card` with unified date-input and result-card styling.
5. **Percentage Calculator (`/percentage-calculator`)**: Aligned form, option, result, and active strip styling with the shared design tokens. All percentage formulas preserved.
6. **Gold Jewellery Price Calculator (`/gold-jewellery-price-calculator`)**: Wrapped `#inp-use-24k` in `.toggle-card` with aligned option/result styling. All H-02/M-04 compliance logic preserved (no silent 5% default, missing-rate validation intact, Section 2(68) job-work explanation visibility intact).

---

## 5. Post Office Time Deposit Article URL Correction

- **Old URL:** `/post-office-time-deposit-calculator`
- **New URL:** `/how-to-calculate-post-office-time-deposit-interest-and-maturity`
- **Redirect (`vercel.json`):** Permanent 301 redirect (`"permanent": true`) from `/post-office-time-deposit-calculator` → `/how-to-calculate-post-office-time-deposit-interest-and-maturity` (no redirect chain, no loop).
- **Updated References:**
  - Renamed article HTML file and updated canonical URL, `og:url`, and JSON-LD `mainEntityOfPage`.
  - Updated internal links in `public/blog.html` (2 links), `public/compound-interest-calculator.html`, `public/fd-calculator.html`, `public/scss-calculator.html`, `public/sitemap.html`, and `public/llms.txt`.
  - Regenerated `public/sitemap.xml` (39 URLs; old URL removed, new URL included).

---

## 6. Verification & QA Results

### Automated Checks (All Passed)
| Command | Result |
|---|---|
| `node --test tests/*.test.js` | **50 passed, 0 failed** (689.9 ms) |
| `node tools/sync-partials.js --check` | `checked 41 file(s), 0 updated.` |
| `node tools/generate-sitemap.js --check` | `39 URLs up to date.` |
| `node tools/check-site.js` | `OK (40 HTML files, 0 warning(s))` |
| `node tools/check-vercel.js` | `OK (13 redirects verified)` |

### Local HTTP Verification
Started `tools/dev-server.js` locally and verified HTTP `200` responses for:
- `/age-calculator`
- `/discount-calculator`
- `/fuel-cost-calculator`
- `/date-difference-calculator`
- `/percentage-calculator`
- `/gold-jewellery-price-calculator`
- `/how-to-calculate-post-office-time-deposit-interest-and-maturity`
- `/assets/css/style.css`
- `/assets/js/everyday-calc.js`
- `/assets/js/pages/fuel-cost-calculator.js`

### Visual Browser QA Limitation
Interactive desktop/mobile browser screenshot inspection (overflow, native date-picker rendering, hover/focus visuals, and live visual comparison) was **not** performed in this CLI environment. Manual visual inspection on the Vercel preview deployment is recommended before merging PR #32.

---

## 7. Remaining Items
- Confirm desktop and mobile visual layout on the Vercel preview deployment for all six updated calculators plus at least three existing calculators.
- M-06 (`public/privacy.html`, age threshold wording) remains deliberately untouched pending Indian legal review.
- Do not merge PR #32 or deploy to production until human review is complete.
