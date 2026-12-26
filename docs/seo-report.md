# Calculatorship SEO, AEO & Crawl Report

## 1. Final Verification Results
- `node tools/sync-partials.js --check`: **30 / 30** HTML files synced
- `node --test tests/calculators.test.js`: **18 / 18** calculator tests passed
- `node tools/check-design.js`: **30 / 30** HTML files passed, `1` CSS file (`public/assets/css/style.css`, `17.67 KB`)
- `node tools/check-readability.js`: Passed (`body >= 17px`, all font-sizes `>= 14px`, all `@font-face` files present)
- `node tools/check-snippets.js`: **30 / 30** HTML files passed (29 with AdSense + GA4 + GSC; `404.html` with GA4 + GSC only)
- `node tools/check-seo.js`: **30 / 30** HTML files passed
- `node tools/generate-sitemap.js --check`: **29** indexable URLs up to date
- `node tools/check-crawl.js`: Passed (`robots.txt`, `sitemap.xml`, `ads.txt`, IndexNow key)

## 2. Keyword Map & Structured Data
- Full keyword map: [docs/keyword-map.md](keyword-map.md)
- **Home (`/`)**: `WebSite`
- **Hub (`/calculators`)**: `WebPage` + `BreadcrumbList`
- **18 Calculators**: `WebApplication` (`FinanceApplication`, `INR 0`) + `WebPage` + `BreadcrumbList` + `FAQPage`
- **Company, Legal & Sitemap**: `WebPage` + `BreadcrumbList`
- **404 (`/404`)**: `WebPage` (`noindex,follow`)

## 3. Known Limitations & Next Steps
- **OG Image Size**: Existing `og-image.jpg` is smaller than `1200x630`; no `1200x630` dimensions are declared.
- **Keyword Volumes**: No Search Console exports or paid keyword-tool data were available.
- **GSC Verification Tag**: `calculatorship-gsc` was preserved verbatim from `_workspace/keep/snippets.md`.
- **Footer `/sitemap` Link**: `src/partials/footer.html` was kept unchanged and does not link to `/sitemap`.
- **Pending Author Phase & Redirects**: Tracked in [docs/todo.md](todo.md) (`AUTHOR PHASE`, `vercel.json` legacy guide redirects).
- **In-Browser Headless Testing**: No headless browser was available for automated screenshots.
