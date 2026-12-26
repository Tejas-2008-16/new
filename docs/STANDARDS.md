# Calculatorship Engineering, SEO, Performance & Content Standards

## CODE
- Semantic HTML5; `lang="en-IN"`; one `<h1>` per page.
- No inline event handlers (`onclick`, etc.) or inline `style` attributes.
- All colors, fonts, and spacing come from CSS variables in `tokens.css`.
- Mobile-first responsive; BEM-lite class names.
- JS is vanilla ES2019+, `'use strict'`, one namespace (`window.Calculatorship` or ES module), no stray globals, no `console.log`.
- Calculator math is pure functions separate from DOM code and importable in Node for tests.
- Numbers formatted with `Intl.NumberFormat('en-IN')`.
- Forms have `<label>`, `inputmode`, validation messages, and results in an `aria-live` region.
- Each calculator shows a `<noscript>` notice.
- WCAG 2.1 AA contrast, visible focus, skip link, landmarks, `prefers-reduced-motion` respected.

## SEO (Every Page)
- Unique `<title>` (<= 60 chars) and meta description (140 to 160 chars).
- Absolute canonical on `https://www.calculatorship.in`, extensionless.
- Robots `index,follow,max-image-preview:large` (`404` uses `noindex`).
- Open Graph (`title`, `description`, `url`, `type`, `site_name`, `image` 1200x630, `locale` `en_IN`) and Twitter `summary_large_image`.
- Exactly one `<h1>` matching search intent; `<h2>`s phrased as the questions users ask.
- Visible breadcrumb plus `BreadcrumbList` JSON-LD (not on home).
- JSON-LD: `Organization` + `WebSite` on home only (no `SearchAction`, no invented `sameAs`), `WebPage` on every page, `WebApplication` (`FinanceApplication`, free) on calculators, `Person` only on author with real details, `FAQPage` ONLY for FAQs visible on the page; no rating or review markup.
- Hub-and-spoke internal linking: home to hub to calculators; each calculator links to 3 or 4 related calculators with descriptive anchor text; no orphan pages; crawlable `<a href>` links only.
- A 40 to 60 word direct answer near the top of each calculator page.
- `alt` text on every image.

## PERFORMANCE
- Self-hosted `.woff2` fonts, preload only the critical one, `font-display: swap`.
- Images in `.webp` with `width`/`height`, lazy-load below the fold.
- CSS in at most two files per page, JS deferred.
- Reserve fixed space for ad containers.
- Targets: LCP < 2.5s, CLS < 0.1, INP < 200ms.

## ADS / ANALYTICS
- AdSense script and `google-adsense-account` meta appear once, verbatim, on the SAME page set as today (home and calculators; not on trust pages or 404).
- GA4 (`G-0C93Q0VBQP`) and the GSC verification tag appear once on every page.
- All via partials only (`src/partials/`), never hand-pasted.

## CONTENT / LEGAL
- Educational only; not investment, tax, or legal advice.
- The author is not SEBI-registered; results are estimates.
- No tips, no "best", no return promises.
- Statutory figures come only from the old code and are listed in `docs/rates-to-verify.md`.
- "Last reviewed" dates are real or `TODO`.
- No unprovable claims.
