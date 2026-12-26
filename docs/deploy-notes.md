# Deployment & Maintenance Notes

## How Deployment Works
- Vercel serves `public/` (`outputDirectory: "public"` in `vercel.json`) with `cleanUrls: true` and `trailingSlash: false`.
- `main` branch auto-deploys to `https://www.calculatorship.in`.

## Adding a Page Later
1. Copy `docs/page-template.html` into `public/<slug>.html`.
2. Run `node tools/sync-partials.js`.
3. Run `node tools/generate-sitemap.js`.
4. Run all checks: `node --test`, `node tools/check-site.js`, `node tools/check-vercel.js`.

## Rolling Back
- Revert the commit on `main` or promote the previous deployment in the Vercel dashboard.
