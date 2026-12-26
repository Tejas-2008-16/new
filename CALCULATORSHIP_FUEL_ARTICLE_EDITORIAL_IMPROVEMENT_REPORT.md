# Calculatorship — Fuel Cost Article Editorial Improvement Report

**Date:** 2026-12-22  
**Branch:** `fix/final-compliance-followup` (PR #32 — `OPEN`)  
**Target File:** `public/how-to-calculate-fuel-cost-for-a-trip.html`  
**Research Log:** `research/how-to-calculate-fuel-cost-for-a-trip.md`  
**Git Status:** Local edits only — **NOT staged, NOT committed, NOT pushed, NOT merged, NOT deployed**

---

## 1. Swarm Multi-Agent Research Team

| Agent Name | Responsibility | Status |
|---|---|---|
| `fuel-pricing` (Agent 1) | Indian petrol/diesel pricing build-up, Section 9(2) CGST exclusion, IOCL/BPCL/HPCL verification, inter-state travel | Completed (`#11`) |
| `real-mileage` (Agent 2) | ARAI/MIDC/AIS-213 AC-on testing, CAFE context, real-world factors, E20 impact | Completed (`#13`) |
| `mileage-method` (Agent 3) | Tank-to-tank first-auto-cutoff method, 3-fill worked log, short-fill error sensitivity | Completed (`#10`) |
| `trip-scenarios` (Agent 4) | 7 verified hypothetical road-trip scenarios + CNG/EV unit table | Completed (`#8`) |
| `competitor-seo` (Agent 5) | Calculator.net & TollGuru India gap analysis + qualitative search-intent map | Completed (`#9`) |
| `editorial-audit` (Agent 6) | Section-by-section fluff, repetition, weak citation, and missing-value audit | Completed (`#7`) |
| `qa-reviewer` (Independent QA) | Unbiased audit of finished HTML, math, headings, JSON-LD, sources, and scope | Completed (`#15`) |

---

## 2. Main Weaknesses Found in the Original Article
- Core formula and round-trip rule were repeated across 7 places (intro, Key Takeaways, 3-step summary, formula box, cost/km, examples, and 2 FAQs).
- Round-trip table (`150/300 km, 15 km/L, ₹100 = ₹2,000`) duplicated the calculator's exact default values.
- All 5 original FAQs recycled body content.
- Missing high-value practical guidance: tank-to-tank mileage walkthrough, mixed city+highway weighted math, unequal return route / detours, inter-state split-price refuelling, complete road-trip budget breakdown, and CNG/EV unit comparison.
- Generic meta roadmap/CTA filler sentences (`"This guide explains..."`, `"Notice that..."`, `"in seconds"`).

---

## 3. Research Claims Rejected or Excluded
- Static city-by-city petrol/diesel price tables (would go stale).
- Secondary-only SMS codes for BPCL (`9223112222`) and HPCL (`HPPRICE` to `9222201122`) not directly confirmed on primary OMC portals.
- Universal fixed percentage mileage penalties (e.g., `"AC always drops mileage by 15%"`).
- Fixed `"taxes are X% of pump price"` statements and unverified per-km toll guesses.
- Any invented search volumes, keyword difficulties, vehicle tests, driver surveys, or personal route stories.

---

## 4. Sections Rebuilt & Original Practical Examples Introduced
1. **Direct-answer opening** + non-obvious **Key Takeaways** (`<h2>` fixed after QA caught skipped heading level).
2. **Fuel Cost Formula Explained + Unit Rules Table** (Petrol/Diesel `km/L` vs CNG `km/kg` vs EV `km/kWh`).
3. **Tank-to-Tank Actual Mileage Guide** with a 3-fill hypothetical log (`1,164.0 ÷ 80.40 = 14.48 km/L`) and short-fill auto-cutoff error analysis (`120 km` → `3.81 km/L` swing vs `390 km` → `1.16 km/L` swing).
4. **Mixed City + Highway Trip Example** (`85 km @ 11 km/L + 320 km @ 18 km/L = 25.51 L, ₹2,652.53, 15.88 km/L`, vs naive midpoint error `₹2,904.83`, `+₹252.30`).
5. **One-Way Petrol Example** (`180 km, 16 km/L, ₹104/L → 11.25 L, ₹1,170.00, ₹6.50/km`).
6. **Round Trips, Different Return Routes & Detours Table** (`360 km → ₹2,340.00`, `475 km → ₹3,230.00`, `555 km → ₹3,885.00`, including unrounded-litre precision note).
7. **Concise Diesel Example** (`450 km, 14 km/L, ₹92/L → 32.14 L, ₹2,957.14, ₹6.57/km`).
8. **Why Real-World Expenses Differ** (ARAI/MIDC vs AIS-213 AC-on disclosure context, BEE/CAFE, traffic/idling, AC, load, speed/drag, ghats, tyre pressure, maintenance, E20 design-specific context).
9. **Fuel Prices on Long-Distance Journeys** (5 price components, Section 9(2) CGST Act exclusion, 6:00 AM IST daily revision cycle, verified IOCL SMS `RSP <Dealer Code>` to `92249 92249`, official OMC apps, and split-price inter-state example: `20 L @ ₹106 + 15 L @ ₹98 = 35 L, ₹3,590.00, ₹102.57/L` vs wrong simple average `₹3,570.00`).
10. **Complete Road-Trip Budget Table** (`₹3,885` fuel + `₹640` tolls + `₹250` parking + `₹1,200` food + `₹2,500` stay = `₹8,475`, +10% buffer `₹847.50` = `₹9,322.50`, split 4 ways = `₹2,330.63/person`).
11. **Accurate Fuel Cost Calculator Guide** (matching actual UI/features + manual workarounds).
12. **6 Non-Repetitive Practical FAQs** (MID vs tank-to-tank, why not average city+highway km/L, unequal return route, split-price refuelling, CNG/EV units, splitting trip costs).

---

## 5. Independent QA Results & Fixes Applied
`qa-reviewer` (`#15`) independently verified every single arithmetic calculation (**PASS**), opening answer (**PASS**), honesty/hypothetical labels (**PASS**), FAQs (**PASS**), canonical URL & JSON-LD (**PASS**), and scope (**PASS**), and flagged 2 minor defects + 1 citation limitation:
- **Fixed:** Changed `<h3 id="key-takeaways">` → `<h2 id="key-takeaways">` (valid heading hierarchy).
- **Fixed:** Changed `"From Scenario 4 above (fuel only)"` → `"From the 555 km detour scenario above (fuel only)"`.
- **Remaining limitation (noted honestly):** 6 of 7 external source links (`ppac.gov.in/`, `bharatpetroleum.in/`, `hpcl.co.in/`, `araiindia.com/`, `beeindia.gov.in/`, `pib.gov.in/`) point to official top-level portals rather than deep PDF/press-release URLs (only `iocl.com/petrol-diesel-price` is a deep link). Resolving exact deep URLs for PPAC price build-up, MoRTH AIS-213 Gazette status, and PIB E20 clarification is recommended for a future editorial polish pass.

---

## 6. Exact Files Modified
- `public/how-to-calculate-fuel-cost-for-a-trip.html`
- `research/how-to-calculate-fuel-cost-for-a-trip.md`
- `CALCULATORSHIP_FUEL_ARTICLE_EDITORIAL_IMPROVEMENT_REPORT.md` (this report)

All unrelated calculators, other articles, `public/privacy.html`, and historical reports remain **untouched**.

---

## 7. Automated Verification Results
- `node --test tests/*.test.js` → **55 passed, 0 failed**
- `node tools/sync-partials.js --check` → `checked 42 file(s), 0 updated.`
- `node tools/generate-sitemap.js --check` → `40 URLs up to date.`
- `node tools/check-site.js` → `OK (41 HTML files, 0 warning(s))`
- `node tools/check-vercel.js` → `OK (13 redirects verified)`

---

## 8. Final Editorial Verdict

**Strong and ready for human review** — All calculations, Indian-context explanations, originality standards, honesty checks, and HTML/metadata checks pass cleanly. The only remaining polish item is optionally replacing homepage-level official links with exact deep document URLs in a future pass.

*No changes were staged, committed, pushed, merged, or deployed.*


---

## 9. Final Fact-Check & Source Upgrade Pass (2026-12-22 — Swarm Round 2)

### Research Agents Used
- `fc-arai-ais213` — ARAI/MIDC (`AIS-137`), MoRTH `AIS-213` (`G.S.R. 26(E)` → `S.O. 2747(E)`, effective **April 1, 2027**), and BEE CAFE notifications (`S.O. 1072(E)`, `S.O. 5020(E)`, `S.O. 5346(E)`).
- `fc-e20` — Verified E20/E10/E0 baselines against NITI Aayog June 2021 PDF, PIB Aug 12, 2025 (`PRID=2155558`), and Dec 21, 2026 Rajya Sabha written reply.
- `fc-pricing-gst` — Verified exact CGST Act Section 9(2) statutory text, PPAC RSP build-up deep page, IOCL SMS/6:00 AM revision, and official BPCL HelloBPCL / HP Retail pages.
- `fc-article-audit` — Caught FAQ 6's `₹9,322.50` vs `₹4,775.00` shared-driving-cost mismatch, `25.51 L` unrounded wording, EV/MID phrasing, bike safety note, `en-IN` spelling (`optimised`, `underestimating`), and read time (`9` → `11 min`).

### Deep Official Source Links Upgraded
- `https://ppac.gov.in/prices/retail-selling-price` (replaces bare `ppac.gov.in/`)
- `https://cbic-gst.gov.in/gst-acts.html` (new statutory CGST Act reference)
- `https://www.bharatpetroleum.in/Our-Businesses/HelloBPCL.aspx` (replaces bare `bharatpetroleum.in/`)
- `https://www.hpretail.in/` (replaces bare `hpcl.co.in/`)
- `https://niti.gov.in/sites/default/files/2021-06/EthanolBlendingInIndia_compressed.pdf` (new primary PDF)
- `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2155558` (replaces bare `pib.gov.in/`)
- `https://iocl.com/petrol-diesel-price` (retained deep link)

### Remaining Source Limitation (Honest Note)
- Exact raw Gazette PDF URLs for MoRTH `S.O. 2747(E)` / BEE `S.O. 5346(E)` and the Dec 21, 2026 Rajya Sabha reply PRID were hidden behind search redirects inside the offline sandbox, so no guessed deep URLs were pasted; official notification numbers/dates are cited accurately alongside `araiindia.com/` and `beeindia.gov.in/`.

---

## 10. Final Verification & Editorial Polish Pass (2026-12-23 — Multi-Agent Round 3)

- **Independently verified by Agent 1 (Fact-Checker):** Confirmed Dec 21, 2026 Rajya Sabha written reply by MoS Suresh Gopi (MoPNG, 3–5% for certain E10-designed vehicles on E20), `G.S.R. 26(E)` (Jan 13, 2026), `S.O. 2747(E)` (May 29, 2026, effective April 1, 2027), BEE CAFE notifications `S.O. 1072(E)`, `S.O. 5020(E)`, `S.O. 5346(E)`, and corrigendum `S.O. 5436(E)` (Oct 2, 2026), `PIB PRID=2155558`, NITI Aayog June 2021 PDF, Section 9(2) CGST Act, PPAC, IOCL, Hello BPCL, and HP Retail.
- **Refinements applied:**
  1. Trimmed `<title>`, `og:title`, and `twitter:title` from 63 → 56 chars (`How to Calculate Trip Fuel Cost in India | Calculatorship`).
  2. Explicitly labelled the `±1.0 L` auto-cutoff swing as a hypothetical illustration (not a universal or measured pump-nozzle error).
  3. Clarified `S.O. 2747(E)` amends principal notification `S.O. 1365(E)` issued under CMVR Rule 124 and simplified the MIDC/AIS-213/CAFE prose for ordinary trip planners.
  4. Added inline `PIB PRID 2155558` link, added `"when running on E20"` to the NITI Aayog sentence, and aligned wording with the Dec 21, 2026 Rajya Sabha written reply (`"driving habits, driving conditions, and vehicle maintenance"`).
  5. Qualified the 6:00 AM IST daily fuel-price review sentence without assuming prices only pause when inputs hold steady.
  6. Changed `"exact 7.7273 L"` / `"exact 17.7778 L"` to `"unrounded"`, removed 3 em dashes, split ARAI/BEE and BPCL/HPCL source bullets, added contextual `/percentage-calculator` link on the 10% buffer line, and synced `hpcl.co.in` → `hpretail.in` in `research/how-to-calculate-fuel-cost-for-a-trip.md`.
  7. Updated `dateModified` and `Last reviewed` to `December 23, 2026`.
- **Remaining limitation:** No direct `sansad.in` / PIB URL surfaced for the Dec 21, 2026 Rajya Sabha written reply; ARAI, BEE, and HP Retail links point to official organisation/retail portals rather than individual Gazette PDFs.
