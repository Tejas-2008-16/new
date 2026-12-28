# Calculatorship Engineering & SEO Standards

## Code
- Semantic HTML5, `lang="en-IN"`, one `<h1>` per page.
- No inline event handlers, no `style=""` attributes, no inline `<script>`
  except JSON-LD and the approved GA4 snippet.
- Colours, fonts and spacing come from the CSS variables at the top of
  `public/assets/css/style.css`. Do not hard-code a colour.
- Vanilla ES5/ES2019 JavaScript, one file per concern:
  - `calc-core.js` — pure maths, no DOM, importable in Node for the tests
  - `calc-ui.js` — reads the form, calls the core, renders the result
  - `paper.js` — the animated working paper
  - `pages/<slug>.js` — one small wiring file per calculator
- Numbers are formatted with `Intl.NumberFormat('en-IN')`.
- Forms have `<label>`, `inputmode`, an `aria-live` result region, and a
  `<noscript>` notice.
- Respect `prefers-reduced-motion` (paper.js does).
- Every file starts with a one-line comment saying what it is for.

## SEO (every page)
- `<title>` (keyword first, ≤ 60 chars), meta description (≤ 160 chars),
  canonical `https://www.calculatorship.in/<slug>`, robots `index,follow`.
- Open Graph + Twitter card tags.
- JSON-LD: `WebApplication` + `WebPage` + `BreadcrumbList` + `FAQPage`
  on calculator pages; `Organization` + `WebSite` on the homepage.
- Internal links: calculator ↔ related calculators ↔ header/strip/footer.
- `public/sitemap.xml` and `public/llms.txt` are regenerated after any page
  change (`node tools/generate-sitemap.js`).
- Retired URLs get a redirect in `vercel.json`.

## Checks (the CI runs these)
```
node --test
node tools/sync-partials.js --check
node tools/generate-sitemap.js --check
node tools/check-site.js
node tools/check-vercel.js
```
