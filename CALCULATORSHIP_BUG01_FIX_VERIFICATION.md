# Calculatorship — BUG-01 Mobile Overflow Fix & Verification Report

**Date:** 2026-12-22  
**Branch:** `fix/final-compliance-followup` (PR #32 — `OPEN`)  
**Verdict:** **`BUG-01 FIX VERIFIED`**  
**Git Actions:** None (not staged, committed, pushed, merged, or deployed)

---

## 1. Root Cause

On `/fuel-cost-calculator` at mobile viewport `390×844`, `.calc-compare-table` (`min-width: 420px`) caused **85.6px of document-level horizontal overflow** because `.calc-compare-card .table-wrap` did not define `overflow-x: auto` (only `article.content-section .table-wrap` had it).

## 2. Exact File Modified & CSS Correction

Only one file was changed for this fix: **`public/assets/css/style.css`** (starting at line 2726):

```css
.calc-compare-card .table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
```

- Narrowly scoped to `.calc-compare-card .table-wrap` (global `.table-wrap` behavior was not changed).
- `.calc-compare-table` keeps its existing `min-width: 420px`.
- Zero changes to HTML, JavaScript, formulas, metadata, articles, or other calculators.

## 3. Browser Verification & Measurements (`http://localhost:3000/fuel-cost-calculator`)

*Measurement limitation note:* The browser sandbox disables `page.evaluate` / direct `document.*` / `getComputedStyle()` JS execution, so dimensions and scroll shifts were measured via Playwright `viewportSize()` and `boundingBox()`, and the applied `overflow-x: auto` rule was verified directly from `http://localhost:3000/assets/css/style.css`.

### Desktop (`1440×900`)
- Viewport: `1440 × 900`
- `html` / `body` width: `1424.8 px` (viewport minus vertical scrollbar; **0 px horizontal overflow**)
- `.calc-compare-card` width: `1216 px`
- `.calc-compare-card .table-wrap` width: `1174.4 px`
- `.calc-compare-table` width: `1174.4 px` (fits without horizontal scroll)
- Appearance clean and unchanged: **PASS**

### Mobile (`390×844`)
- Viewport: `390 × 844`
- `html` / `body` width: `375.2 px` (viewport minus vertical scrollbar; **0 px document-level horizontal overflow**, `html.x` remained `0` during horizontal wheel scrolling)
- `.calc-compare-card` width: `334.975 px`
- `.calc-compare-card .table-wrap` width: `293.375 px` (CSS: `overflow-x: auto; -webkit-overflow-scrolling: touch;`)
- `.calc-compare-table` width: `420 px` (`126.625 px` scrollable inside `.table-wrap`)
- Horizontal table scroll test (`mouse.wheel(300, 0)` over `.table-wrap`): `Mileage` shifted left by `126.4 px` and `Estimated Fuel Cost` scrolled cleanly into view; all 4 columns accessible and readable: **PASS**
- No overlap or broken surrounding layout (header, inputs, result card, breakdown box, footer): **PASS**
- Console errors: **0**

### Functional Check — One-way vs Round trip (×2) (150 km, ₹100/L)
- **One-way:** `10 km/L` → `15.00 L`, `₹10.00 / km`, `₹1,500.00`; `15 km/L (current)` → `10.00 L`, `₹6.67 / km`, `₹1,000.00`; `20 km/L` → `7.50 L`, `₹5.00 / km`, `₹750.00` — **PASS**
- **Round trip (×2):** `10 km/L` → `30.00 L`, `₹10.00 / km`, `₹3,000.00`; `15 km/L (current)` → `20.00 L`, `₹6.67 / km`, `₹2,000.00`; `20 km/L` → `15.00 L`, `₹5.00 / km`, `₹1,500.00` — **PASS**

### Screenshot Evidence
- Host-verified screenshot: `C:/Users/ravin/.gemini/antigravity/brain/212078f9-332d-4303-ae21-8f89e3349b40/browser_evidence/6ae06a4e-f7f2-43f1-b2a1-1c5dac57e9d3/final_step_20.png`
- Additional screenshots captured inside the isolated browser sandbox directory could not be copied to `review-output/` due to sandbox directory isolation.

## 4. Regression Check Results

| Command | Result |
|---|---|
| `node --test tests/*.test.js` | **55 passed, 0 failed** (629.7 ms) |
| `node tools/sync-partials.js --check` | `checked 42 file(s), 0 updated.` |
| `node tools/generate-sitemap.js --check` | `40 URLs up to date.` |
| `node tools/check-site.js` | `OK (41 HTML files, 0 warning(s))` |
| `node tools/check-vercel.js` | `OK (13 redirects verified)` |

## 5. Out-of-Scope & Preserved Items

- **WARN-01** (`public/how-to-calculate-percentage.html` missing JSON-LD `description`): left untouched (outside this task).
- **Calculator calculations & JS** (`everyday-calc.js`, `fuel-cost-calculator.js`): unchanged.
- **Unrelated modified/untracked files and historical reports**: preserved intact.
- **Git state**: on `fix/final-compliance-followup`; nothing staged, committed, pushed, merged, or deployed.
