# Calculatorship — Technical SEO Audit

> **Date:** 2026-12-22
> **Scope:** All 41 HTML files in `public/` (39 indexable, `404.html` `noindex`, `google26cdd0addde17fce.html` verification), `sitemap.xml`, `robots.txt`, `llms.txt`, `vercel.json`, and shared partials.
> **Branch:** `fix/final-compliance-followup` (PR #32)

---

## 1. Automated Technical Audit Results (Post-Fix)

- **Duplicate `<title>` tags:** 0
- **Duplicate `<meta name="description">` tags:** 0
- **Missing `<h1>` or multiple `<h1>`:** 0 (every page has exactly 1)
- **Missing Open Graph tags (`og:title`, `og:description`, `og:image`):** 0
- **Missing `alt` or `width`/`height` on `<img>`:** 0
- **Broken internal paths (`href`/`src`):** 0 (`check-site.js` verified all 40 pages)
- **Sitemap consistency:** 39 URLs in `public/sitemap.xml` match all 39 indexable canonicals (`generate-sitemap.js --check` passed)
- **Vercel redirects:** 12 redirects verified (`check-vercel.js` passed)
- **Partial sync:** 41 HTML files checked, 0 out of sync (`sync-partials.js --check` passed)

---

## 2. Implemented Technical SEO & Internal Linking Fixes

1. **Added 4 new everyday calculators** (`/age-calculator`, `/discount-calculator`, `/fuel-cost-calculator`, `/date-difference-calculator`) to `header.html`, `footer.html`, `calc-strip.html`, `calculators.html`, `index.html`, `sitemap.html`, `sitemap.xml`, and `llms.txt`.
2. **Fixed outdated calculator counts:**
   - `public/404.html`: `18` → `24` calculators.
   - `public/calculators.html`: `20` → `24` calculators.
   - `public/sitemap.html`: `35` → `39` pages (`20` → `24` calculators).
   - `public/llms.txt`: `19` → `24` calculators; added Gold Jewellery, 4 new calculators, and 3 missing article links.
3. **Eliminated orphan/under-linked everyday calculators** by adding all 6 everyday calculators to the homepage "More Calculators" directory and site-wide header/footer/calc-strip.
4. **Structured-data consolidation:** Merged duplicate JSON-LD blocks on `public/sitemap.html` into one `@graph`.

---

## 3. Remaining Recommendations (Not Changed in This Task)

- **Convert `public/sitemap.html` to `@partial:` markers** so header/footer/snippets stay automatically synced during future changes.
- **Minor HTML hygiene (non-blocking):** Duplicate `class` attribute on `public/index.html:141` (`#calc-results`) and duplicate `Assumptions & Scope` / `Assumptions & Limitations` headings on older core calculators.
- **Typo cleanup (low priority):** `corrections.html:125` (`"tax and tax"`), `ssy-calculator.html:37` (`"girl child-s"`), `epf-calculator.html:37` (`"employer-s"`).
- **Local-only test note:** Bare `node --test` locally hits git-ignored `_workspace/tests/calculators.test.js` (missing `../data/rates.js`); absent in CI checkout.
- **Pending legal/professional review:** **M-06** (`public/privacy.html:159`, DPDP Act 2023 age 13 vs 18) and **H-02** (unregistered retail customer old-gold remaking GST classification).
