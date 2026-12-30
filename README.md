# Calculatorship

Free calculators for India that show their working — ([https://www.calculatorship.in](https://www.calculatorship.in)).

27 calculators. Every page carries its own URL, title, description, canonical,
Open Graph tags and JSON-LD, and every calculator writes its sum out on a sheet
of ruled paper — the formula, your numbers in it, and the answer.

## How the site is built

Everything is generated from one data file per calculator. Edit the data, run
the build, commit the result.

- `tools/data/*.js` — the 27 calculator definitions: title, description, direct
  answer, formula, worked example, assumptions, mistakes, FAQs, inputs, the
  compute function and the lines the working paper types.
- `tools/build-site.js` — reads the data and writes:
  - `public/<slug>.html` for every calculator
  - `public/assets/js/pages/<slug>.js` (the page controller)
  - `public/index.html` (landing page) and `public/calculators.html` (hub)
  - `public/sitemap.html`, `public/sitemap.xml`, `public/llms.txt`
  - `src/partials/header.html`, `footer.html`, `calc-strip.html`
- `public/assets/js/calc-core.js` — the pure maths for every calculator. No DOM,
  so the Node tests import the same file the page runs.
- `public/assets/js/calc-ui.js` — reads the form, calls the core, renders the
  result and hands the working lines to `paper.js`.
- `public/assets/js/paper.js` — types the working onto the ruled sheet, in
  Caveat (the handwriting font, self-hosted in `public/assets/fonts/`).
- `src/partials/` — the shared header, footer, calculator strip and the
  AdSense / GA4 / GSC snippets. Pages carry `<!-- @partial:name -->` markers;
  `tools/sync-partials.js` fills them in.

## Folder map

- `public/` — static site output served by Vercel (`outputDirectory: "public"`).
- `src/partials/` — shared HTML partials.
- `tools/` — build script, data, and the zero-dependency checkers.
- `tests/` — `node --test` suite: the maths, the pages, the redirects.
- `docs/` — standards and the keyword map.
- `vercel.json` — clean URLs, the old-URL redirects (301) and security headers.

## Commands

```
node tools/build-site.js          # regenerate pages, page scripts, hub, landing, sitemaps, partials
node tools/sync-partials.js       # (build-site already does this; run it after editing a partial by hand)
node tools/generate-sitemap.js    # regenerate sitemap.xml (--check to verify)
node --test                       # maths + page + redirect tests
node tools/check-site.js          # the full check list (see below)
node tools/dev-server.js          # preview on http://localhost:3000
```

Individual checks: `check-seo`, `check-content`, `check-adsense-ready`,
`check-snippets`, `check-similarity`, `check-design`, `check-code`,
`check-crawl`, `check-author`, `check-readability`, `check-encoding`,
`check-motion`, `check-vercel`.

## Adding a calculator

1. Add an entry to the right file in `tools/data/` (follow the shape of a
   neighbour: `slug`, `name`, `group`, `title`, `desc`, `answer`, `intro`,
   `formula`, `formulaNote`, `howto`, `example`, `readResult`, `assumptions`,
   `mistakes`, `faqs`, `inputs`, `compute`, `rows` or `render`, `working`,
   `related`).
2. Add its maths function to `public/assets/js/calc-core.js` and export it.
3. `node tools/build-site.js` (it fills the partials too).
4. `node --test` and `node tools/check-site.js`.

## Dates

The "Last updated" line, the JSON-LD `dateModified` and the sitemap `lastmod`
are the day the build ran. They are real dates, not typed by hand.
