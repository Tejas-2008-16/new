# Calculatorship — Final Compliance Follow-up Report

> **Date:** 2026-12-22
> **Website:** https://www.calculatorship.in/
> **Repository:** https://github.com/Tejas-2008-16/calculatorship.git
> **Branch:** `fix/final-compliance-followup`
> **Commit message:** `fix: resolve GST rounding and clarify gratuity eligibility`

---

## 1. Scope & Files Changed

This follow-up implements the two remaining QA items identified in `CALCULATORSHIP_POST_IMPLEMENTATION_QA.md`:

- `public/assets/js/calc-ui.js` — Added sibling `formatINRPaise()` helper (`minimumFractionDigits: 2, maximumFractionDigits: 2`) exported on `window.CalculatorshipUI`. Existing `formatINR()` (`maximumFractionDigits: 0`) used by all other calculators was **not** changed.
- `public/assets/js/pages/gst-calculator.js` — Updated `renderResults` to use `window.CalculatorshipUI.formatINRPaise` (falling back to `fmt`), keeping paise visible on GST outputs so components reconcile with totals. *(Note: this file also retains the pre-existing uncommitted H-01 custom-rate logic from the working tree.)*
- `public/gratuity-calculator.html` — Added a visible static `#gratuity-eligibility-note` paragraph below `#calc-results` explaining the general 5-year continuous-service condition under the Payment of Gratuity Act, 1972 and acknowledging statutory exceptions (such as death or disablement). *(Note: this file also retains the pre-existing uncommitted H-03 formula/rounding wording fix from the working tree.)*
- `public/assets/js/pages/gratuity-calculator.js` — Added a dynamic inline note when the entered service period is below 5 years without modifying the underlying calculation formula or rounding rules.
- `tests/compliance-followup.test.js` — Added regression tests for GST paise-level reconciliation (`₹10,000` at `0.25%`), other GST rates (`0%`, `3%`, `5%`, `12%`, `18%`, `28%`, `40%`, `7.5%`), untouched `formatINR`, and gratuity boundaries below, at, and above 5 years.

---

## 2. Before / After Examples

### A. GST Calculator (`₹10,000` at `0.25%` exclusive)

| Line Item | Before (`formatINR`) | After (`formatINRPaise`) |
|---|---|---|
| Net Amount | `₹10,000` | `₹10,000.00` |
| CGST (0.125%) | `₹13` | `₹12.50` |
| SGST (0.125%) | `₹13` | `₹12.50` |
| Total GST (0.25%) | `₹25` | `₹25.00` |
| Total Amount | `₹10,025` | `₹10,025.00` |

Unrelated calculators continue using `formatINR()` (`₹10,000`, integer rupees). Existing `calc-core.js` GST precision and rounding logic were not altered. *(Note: for odd-paise half splits such as `₹10,000` inclusive at `5%`, `round2(476.19 / 2) = 238.10` remains governed by the existing `calc-core.js` rounding rule.)*

### B. Gratuity Calculator Eligibility Explanation

- **Before:** Numeric estimate shown even for service periods below 5 years without an immediate inline eligibility note in the results card.
- **After:**
  - Always visible below `#calc-results`:
    > **Eligibility note:** This numerical estimate is based only on the entered service period and does not confirm legal entitlement. Under the Payment of Gratuity Act, 1972, gratuity is generally payable after 5 years of continuous service, though statutory exceptions (such as death or disablement) may apply.
  - Shown dynamically in results when entered service `< 5` years:
    > **Note (below 5 years):** Entered service is under 5 years. While the Act generally requires 5 years of continuous service for entitlement, statutory exceptions (such as death or disablement) may apply.
- Formula and rounding boundaries (`4y 5m → 4`, `4y 6m → 4`, `4y 7m → 5`, `5y → 5`, `5y 6m → 5`, `5y 7m → 6`, `10y → 10`) are unchanged.

---

## 3. Tests & Verification Results

- `node --test tests/*.test.js` — **40 passed, 0 failed** (590 ms)
- `node tools/sync-partials.js --check` — `checked 37 file(s), 0 updated.`
- `node tools/generate-sitemap.js --check` — `35 URLs up to date.`
- `node tools/check-site.js` — `OK (36 HTML files, 0 warning(s))`
- `node tools/check-vercel.js` — `OK (12 redirects verified)`

*(Pre-existing note: running bare `node --test` locally also picks up the git-ignored archived `_workspace/tests/calculators.test.js`, which fails on a missing `../data/rates.js` import. In GitHub Actions CI, `_workspace/` is not present.)*

---

## 4. Strict Exclusions Confirmation

- **M-06 (`public/privacy.html:159`):** Completely untouched (remains pending Indian legal review).
- **`CALCULATORSHIP_COMPLIANCE_RISK_AUDIT.md`:** Untouched.
- **`CALCULATORSHIP_POST_IMPLEMENTATION_QA.md`:** Untouched.
- **Other pre-existing working-tree files** (`about.html`, `calculators.html`, `cookies.html`, `fd-calculator.html`, `gold-jewellery-*`, `income-tax-calculator.html`, `privacy.html`, `scss-calculator.html`, `ssy-calculator.html`, `tests/calculators.test.js`, `tests/gold-jewellery-calc.test.js`): Preserved untouched in the working tree and **not** staged in this follow-up commit.

---

## 5. Remaining Professional / Legal Review Items

- **M-06:** DPDP Act 2023 child-age threshold (`13` vs `18`) and ad/analytics cookie compliance on `public/privacy.html`.
- **H-02:** Current CBIC SAC/GST rate treatment for unregistered retail customer old-gold remaking.
- **Gratuity `< 5` year continuous-service edge cases:** 240-day judicial interpretation and statutory exceptions under the Payment of Gratuity Act, 1972 (and any updates under labour codes).

---

## 6. Git & PR Details

- **Branch:** `fix/final-compliance-followup`
- **Commit Hash & PR URL:** Reported in the final assistant response after commit, push, and PR creation (this file is included inside that commit).
