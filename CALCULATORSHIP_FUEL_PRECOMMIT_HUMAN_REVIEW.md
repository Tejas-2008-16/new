# Calculatorship — Pre-Commit Human Review Report

**Date:** 2026-12-22  
**Branch:** `fix/final-compliance-followup` (PR #32 — `OPEN`, targeting `main`)  
**Mode:** Strictly read-only review (no project files modified, no Git operations, no deployment)

---

## 1. Executive Summary

- **Final Recommendation:** **CHANGES REQUIRED** (one mobile horizontal-overflow bug found on `/fuel-cost-calculator` at `390×844`!).
- Automated regression tests (**55/55 passed**), partial sync (`42/42`), sitemap (`40 URLs`), `check-site` (`41 HTML files, 0 warnings`), and `check-vercel` (`13 redirects verified`) all **PASS**.
- Real browser QA ran against `http://localhost:3000` at Desktop (`1440×900`) and Mobile (`390×844`) for all three pages (`/fuel-cost-calculator`, `/how-to-calculate-fuel-cost-for-a-trip`, `/blog`), including interactive tests.
- All desktop layouts, calculator interactions, article structure/content, blog integration, and 29-page metadata uniqueness checks **PASS**.
- **Blocking issue to fix before commit:** On `/fuel-cost-calculator` at mobile `390×844`, the mileage comparison table causes **85.6px of document-level horizontal overflow**.
- **Minor non-blocking note:** `how-to-calculate-percentage.html` has no `description` property inside its JSON-LD block (existing state, outside this feature's diff).

---

## 2. Git Branch and Working Tree Status

- **Branch:** `fix/final-compliance-followup` (HEAD: `6fa53cf`)
- **Modified (unstaged, 34 files):** `public/assets/css/style.css`, `public/assets/js/pages/fuel-cost-calculator.js`, `public/blog.html`, `public/sitemap.html`, `public/sitemap.xml`, `public/llms.txt`, all 24 calculator HTML pages, and 4 existing article HTML pages.
- **Untracked (6 files):** `public/how-to-calculate-fuel-cost-for-a-trip.html`, `research/how-to-calculate-fuel-cost-for-a-trip.md`, `tests/fuel-and-meta.test.js`, `CALCULATORSHIP_FUEL_CALCULATOR_AND_ARTICLE_REPORT.md`, plus pre-existing historical reports `CALCULATORSHIP_COMPLIANCE_RISK_AUDIT.md` and `CALCULATORSHIP_POST_IMPLEMENTATION_QA.md`.
- **No files were staged, committed, pushed, merged, or modified during this review.**

---

## 3. Desktop Visual QA Results (`1440×900`)

| Page | Status | Findings |
|---|---|---|
| `/fuel-cost-calculator` | **PASS** | HTTP 200, 0 console errors, 0px horizontal overflow. Header, nav, active `Fuel Cost` strip link (`aria-current="page"`), 4 numbered input sections, segmented trip control, hero result (`₹2,000.00`), 3 secondary rows, breakdown box, comparison table (`10`/`15`/`20` km/L), explanatory sections, article link, and footer all render cleanly. |
| `/how-to-calculate-fuel-cost-for-a-trip` | **PASS** | HTTP 200, 0 console errors, 0px overflow. Matches existing article layout with breadcrumb, byline/dates (`December 22, 2026`), disclaimer, `Key Takeaways`, inline ToC + sticky sidebar, formula box, round-trip table, worked examples, official links, calculator CTA, and footer. |
| `/blog` | **PASS** | HTTP 200, 0 console errors, 0px overflow. Counter shows `"5 articles"`. New article card appears **exactly once**, matches existing card styling and grid alignment, and links to `/how-to-calculate-fuel-cost-for-a-trip`. |

---

## 4. Mobile Visual QA Results (`390×844`)

| Page | Status | Findings |
|---|---|---|
| `/fuel-cost-calculator` | **FAIL** | **85.6px document-level horizontal overflow** (inner viewport `375.2px`, page scrolls horizontally to `-85.6px`). Cause: `.calc-compare-table` (`min-width: 420px`) pushes past the `375.2px` viewport because its `.table-wrap` container does not isolate horizontal scrolling on calculator pages (unlike `article.content-section .table-wrap`). Inputs (`293.38×44px`), segmented controls (`137.89×68.6px`), and Reset button (`75.2×40px`) are readable and well-sized. |
| `/how-to-calculate-fuel-cost-for-a-trip` | **PASS** | 0px page-level overflow. The `657.6px` `.data-table` scrolls cleanly inside its `343.2px` `.table-wrap`. Collapsible `"On this page"` ToC, typography, CTA, and footer stack properly. |
| `/blog` | **PASS** | 0px page-level overflow. All 5 article cards stack cleanly in a single column (`334.98px` wide). |

---

## 5. Calculator Functional & Interactive Tests

Tested live in the browser at `http://localhost:3000/fuel-cost-calculator`:

| Scenario | Expected | Observed | Status |
|---|---|---|---|
| Default load (150 km, round-trip, 15 km/L, ₹100) | 300.00 km, 20.00 L, ₹6.67/km, ₹2,000.00 | 300.00 km, 20.00 L, ₹6.67 / km, ₹2,000.00 | **PASS** |
| Switch to One-way (150 km, 15 km/L, ₹100) | 150.00 km, 10.00 L, ₹6.67/km, ₹1,000.00; comparison updates | Exact match; comparison shows `10`: ₹1,500.00, `15 (current)`: ₹1,000.00, `20`: ₹750.00 | **PASS** |
| Example A (200 km, one-way, 20 km/L, ₹100) | 200.00 km, 10.00 L, ₹5.00/km, ₹1,000.00; highlights `20 km/L` | Exact match; `20 km/L (current)` highlighted | **PASS** |
| Invalid input (`0` and empty `""`) | Error alert, empty result, comparison table hidden | `"Distance must be greater than zero."`, `"Enter valid trip details to estimate fuel cost."`, comparison table hidden | **PASS** |
| Reset button | Restores defaults & comparison table | Restored `150`, round-trip, `15`, `100` → `300.00 km`, `20.00 L`, `₹2,000.00`, `₹6.67 / km` | **PASS** |

---

## 6. Independent Mathematical Verification

Verified directly via `node` against `public/assets/js/everyday-calc.js`:

- **Example A** (200 km, one-way, 20 km/L, ₹100/L): `totalDistance: 200`, `fuelRequiredLitres: 10`, `totalCost: 1000`, `costPerKm: 5` — **PASS**
- **Example B** (150 km one-way → 300 km round-trip, 15 km/L, ₹100/L): `totalDistance: 300`, `fuelRequiredLitres: 20`, `totalCost: 2000`, `costPerKm: 6.67` — **PASS**
- **Comparison Table** (150 km round-trip, ₹100/L):
  - `10 km/L` → `30 L`, `₹10.00/km`, `₹3,000.00` — **PASS**
  - `15 km/L` → `20 L`, `₹6.67/km`, `₹2,000.00` — **PASS**
  - `20 km/L` → `15 L`, `₹5.00/km`, `₹1,500.00` — **PASS**

---

## 7. Article Quality Review

- **Status:** **PASS**
- Opening paragraph directly answers how to calculate fuel cost for a trip and states the formula immediately.
- Petrol (200 km, 420 km), round-trip (150→300 km), and diesel (360 km) worked examples are mathematically verified and clearly labeled **hypothetical / illustrative** (not live fuel prices).
- Real-world vs ARAI mileage factors and excluded road-trip expenses (tolls/FASTag, parking, food, accommodation) are clearly explained.
- Official links included (IOCL, ARAI, PPAC, BEE) with access dates.
- No keyword stuffing, no copied competitor paragraphs, no fabricated statistics, and no fake ratings/credentials.

---

## 8. Site-Wide Metadata Audit (29 Pages: 24 Calculators + 5 Articles)

- **Unique `<meta name="description">`:** **PASS** (29/29 unique, 133–155 chars, mapped primary keyword included in every page).
- **Matching `og:description` & `twitter:description`:** **PASS** (29/29 `OG=OK`, `TW=OK`).
- **Matching JSON-LD `description`:** **WARNING** — 28/29 match (`WebPage:OK` or `Article:OK`). `how-to-calculate-percentage.html` has no `description` field inside its JSON-LD (`LD=NO_DESC`), a pre-existing omission outside this task's diff.
- **Unique canonical URLs & zero accidental `noindex`:** **PASS** (verified by `tests/fuel-and-meta.test.js` and `tools/check-site.js`).
- *Note:* Google may rewrite search snippets regardless of meta descriptions.

---

## 9. Site Integration & Regression Tests

- **Blog, HTML sitemap, XML sitemap, `llms.txt`, and bidirectional links:** **PASS**
- **Regression test outputs:**
  - `node --test tests/*.test.js` → **55 passed, 0 failed** (420.8 ms)
  - `node tools/sync-partials.js --check` → `checked 42 file(s), 0 updated.`
  - `node tools/generate-sitemap.js --check` → `40 URLs up to date.`
  - `node tools/check-site.js` → `OK (41 HTML files, 0 warning(s))`
  - `node tools/check-vercel.js` → `OK (13 redirects verified)`

---

## 10. Bugs / Concerns Found

| ID | Severity | Location | Issue |
|---|---|---|---|
| **BUG-01** | **FAIL (Blocker)** | `public/fuel-cost-calculator.html` + `public/assets/css/style.css` | At mobile `390×844`, `.calc-compare-table` (`min-width: 420px`) causes **85.6px of document-level horizontal overflow** because `.calc-compare-card .table-wrap` lacks `overflow-x: auto` (only `article.content-section .table-wrap` has it). |
| **WARN-01** | **WARNING (Minor)** | `public/how-to-calculate-percentage.html` | Existing JSON-LD block does not include a `description` property (pre-existing). |
| **INFO-01** | **INFO (Evidence)** | Screenshot copies | The browser subagent's sandbox screenshots could not be copied into `review-output/` due to sandbox directory isolation. The host-verified final screenshot is at `C:/Users/ravin/.gemini/antigravity/brain/212078f9-332d-4303-ae21-8f89e3349b40/browser_evidence/35d19013-0f68-4706-8b6a-92328a692e19/final_step_28.png`. |

---

## 11. Final Recommendation

**CHANGES REQUIRED** — Fix **BUG-01** (add `overflow-x: auto; -webkit-overflow-scrolling: touch;` on `.calc-compare-card .table-wrap` in `public/assets/css/style.css`, then re-verify `/fuel-cost-calculator` at `390×844` has `0px` page-level horizontal overflow) before staging, committing, or pushing to PR #32.

*No project files were modified, staged, committed, pushed, merged, or deployed during this review.*
