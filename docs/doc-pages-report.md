# Document Pages (`doc-*`) Redesign Report

## 1. Layout System
- **`.doc-header`**: Compact page header with a 48px × 3px green accent bar, Source Serif 4 `<h1>`, and bottom border.
- **`.doc-layout` + `.doc-toc` + `.doc-article`**: Two-column desktop layout (`260px` sticky "On this page" TOC + `70ch` editorial column) used on `about.html`, `disclaimer.html`, `privacy.html`, and `terms.html`.
- **`.doc-layout-single` + `.doc-contact-card`**: Centered `760px` single-column layout used on `contact.html` (with `#doc-copy-email`), `editorial-policy.html`, `corrections.html`, and `cookies.html`.
- **`scroll-margin-top: 88px`** on `.doc-article h2, h3` so anchor jumps clear the sticky header.
- **`@media print`**: Hides header, footer, and TOC for clean printing.

## 2. Verification
- **Playwright Smoke Test (`_workspace/screenshots/stage2-doc-rollout/index.html`):** 28/28 pages PASSED at 375px, 768px, and 1280px (0 failures).
- **Golden Unit Tests (`node --test tests/calculators.test.js`):** 18/18 passed.
- **All Static Checks:** `sync-partials --check`, `check-code`, `check-design`, `check-readability`, `check-motion`, `check-snippets`, `check-adsense-ready`, `check-seo`, `generate-sitemap --check`, `check-crawl`, and `check-site` all passed.
