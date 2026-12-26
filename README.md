# Calculatorship

Free all-purpose calculators for money, tax, salary, everyday maths, and more, with beginner-friendly guides ([https://www.calculatorship.in](https://www.calculatorship.in)).

## Folder Map
- `public/` — Static site output served by Vercel (`outputDirectory: "public"`).
- `src/partials/` — Shared HTML partials (`header`, `footer`, `snippets-ads`, `snippets-noads`).
- `tools/` — Zero-dependency Node utilities (`dev-server.js`, `sync-partials.js`, `generate-sitemap.js`, `check-site.js`, `check-vercel.js`, `site.config.json`).
- `tests/` — Calculator unit & golden tests (`node --test`).
- `docs/` — Engineering standards (`STANDARDS.md`), `page-template.html`, `rates-to-verify.md`, `redirects.md`, `deploy-notes.md`.
- `_workspace/` — Local-only extraction & backup workspace (git-ignored, never deployed).

## Commands
- Preview locally: `node tools/dev-server.js` (http://localhost:3000)
- Run tests: `node --test`
- Sync HTML partials: `node tools/sync-partials.js` (`--check` to verify)
- Generate sitemap: `node tools/generate-sitemap.js` (`--check` to verify)
- Validate site & Vercel config: `node tools/check-site.js` and `node tools/check-vercel.js`
