# Proposed Redirects (`docs/redirects.md`)

Review and reply **`apply`** to write the approved redirects into `vercel.json`.

## 1. Host & Core Redirects (KEEP)
| Source | Destination | Status | Reason |
|---|---|---|---|
| `/(.*)` (host: `calculatorship.in`) | `https://www.calculatorship.in/$1` | 308 | Canonical `www` host redirect |
| `/index` | `/` | 301 | Canonical home URL |
| `/index.html` | `/` | 301 | Canonical home URL |

## 2. Equivalent Calculator 301 Redirects
| Source | Destination | Status | Reason |
|---|---|---|---|
| `/gratuity-calculation-tax-exemption-india` | `/gratuity-calculator` | 301 | Equivalent calculator |
| `/hra-exemption-calculation-india` | `/hra-calculator` | 301 | Equivalent calculator |
| `/hra-exemption-rent-paid-to-parents-india` | `/hra-calculator` | 301 | Equivalent calculator |
| `/the-power-of-compounding` | `/compound-interest-calculator` | 301 | Equivalent calculator |
| `/nps-vs-mutual-funds` | `/nps-calculator` | 301 | Equivalent calculator |
| `/advance-tax-india-guide` | `/advance-tax-calculator` | 301 | Equivalent calculator |
| `/sukanya-samriddhi-yojana-ssy-guide` | `/ssy-calculator` | 301 | Equivalent calculator |

## 3. Dropped Old Redirects & Removed Pages (Return 404)
- `/blog`, `/guides/*`, and old category URLs: **404** (no soft-404 redirects to `/` or `/calculators`).
- Old 302s to `/?calc=...` and non-existent calculators (e.g., `/ppf-calculator`): **Dropped (404)**.
- All other removed article URLs from `sitemap.xml`: **404**.
