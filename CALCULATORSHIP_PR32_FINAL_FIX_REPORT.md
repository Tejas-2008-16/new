# Calculatorship — PR #32 Final Blocking Defect Fix Report

> **Date:** 2026-12-22
> **Branch:** `fix/final-compliance-followup`
> **PR:** https://github.com/Tejas-2008-16/calculatorship/pull/32
> **Commit message:** `fix: resolve gold jewellery and date calculation defects`

---

## 1. Root Causes & Fixes

### C-01 — Gold Jewellery HTML/JS Mismatch (H-02)
- **Root cause:** `public/gold-jewellery-price-calculator.html` (with the Section 2(68) FAQ, assumptions, and `<small id="job-work-note" hidden>`) was committed on PR #32 while the corresponding JS and test updates remained unstaged locally. On PR #32, selecting custom remaking / job work still auto-filled `5%` and left `#job-work-note` hidden.
- **Fix:** Included the already-prepared H-02 JS and regression test changes:
  - `public/assets/js/gold-jewellery-calc.js` — removed silent `5%` default for `job-work`; returns a clear Section 2(68) validation error when `gstRate` is omitted.
  - `public/assets/js/pages/gold-jewellery-price-calculator.js` — clears GST input when switching to `job-work`, toggles `#job-work-note` visibility, and restores `3%` when switching back to `ready-made`.
  - `tests/gold-jewellery-calc.test.js` & `tests/calculators.test.js` — added/restored regression tests for missing GST rate, explicit `18%` remaking, and GST special/custom rates.

### I-01 — Negative Days Bug in `diffCalendarYMD()`
- **Root cause:** `public/assets/js/everyday-calc.js` used a single `if (d < 0)` backward borrow from the previous calendar month. When moving from `2025-01-31` to `2025-03-01`, borrowing February 2025 (28 days) left `1 - 31 + 28 = -2` days (`0 yrs, 1 mo, -2 days`).
- **Fix:** Replaced the backward borrow in `diffCalendarYMD()` with monotonic forward month stepping using `addMonthsClamped()` (clamping end-of-month days to the target month's length).
- **Before / After:**
  - `calculateDateDifference('2025-01-31', '2025-03-01', false)`: `0y 1m -2d` → **`0y 1m 1d` (`29` days)**
  - `calculateDateDifference('2025-01-31', '2025-02-28', false)`: `0y 0m 28d` → **`0y 1m 0d` (`28` days)**
  - `calculateDateDifference('2024-01-31', '2024-03-01', false)`: **`0y 1m 1d` (`30` days)**
  - `calculateDateDifference('2024-02-29', '2025-03-01', false)`: **`1y 0m 1d` (`366` days)**
  - Reverse order (`2025-03-01` → `2025-01-31`): **`0y 1m 1d`, `reversed: true`**
  - Inclusive (`2025-01-31` → `2025-03-01`, `true`): **`0y 1m 2d` (`30` days)**
  - Same-day (`2026-12-22` → `2026-12-22`): excl **`0y 0m 0d` (`0` days)**, incl **`0y 0m 1d` (`1` day)**
  - Age parity (`2025-01-31` → `2025-03-01`): **`0y 1m 1d` (`29` days)**

### Minor Polish & Consistency
- Fixed singular/plural formatting (`1 days` → `1 day`, `1 yrs` → `1 yr`, `1 mos` → `1 mo`, `1 weeks` → `1 week`) in `public/assets/js/pages/date-difference-calculator.js`, `public/date-difference-calculator.html`, and `public/assets/js/pages/age-calculator.js`.
- Added `max` attribute on `#inp-dob` in `public/assets/js/pages/age-calculator.js` while retaining JS validation.
- Added `WebPage` entity inside `@graph` in `public/gold-jewellery-price-calculator.html` for schema consistency.
- Synced calculator strip links across the 20 existing calculator pages and `calculators.html` so all 24 calculators appear consistently.
- Left `public/sitemap.html` partial architecture unchanged (no blocking maintenance defect).

---

## 2. Verification Results

- `node --test tests/*.test.js` — **48 passed, 0 failed** (including 7 new I-01 boundary assertions + Age parity)
- `node tools/sync-partials.js --check` — `checked 41 file(s), 0 updated.`
- `node tools/generate-sitemap.js --check` — `39 URLs up to date.`
- `node tools/check-site.js` — `OK (40 HTML files, 0 warning(s))`
- `node tools/check-vercel.js` — `OK (12 redirects verified)`

---

## 3. Strict Exclusions Confirmation

- **M-06 (`public/privacy.html:163`):** Untouched (`under the age of 13`, pending Indian legal review).
- **Historical reports untouched:** `CALCULATORSHIP_COMPLIANCE_RISK_AUDIT.md`, `CALCULATORSHIP_POST_IMPLEMENTATION_QA.md`, `CALCULATORSHIP_FINAL_FOLLOWUP_REPORT.md` (and the 2 untracked historical reports were **not** staged).
- **Remaining professional-review items:** **M-06** (DPDP Act 2023 child-age threshold & ad/analytics compliance), **H-02** (current CBIC SAC/GST classification for unregistered retail old-gold remaking), and Gratuity `< 5` year continuous-service edge cases.
