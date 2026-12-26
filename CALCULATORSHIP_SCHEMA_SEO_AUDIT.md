# Calculatorship — Website-Wide Schema SEO Audit

> **Date:** 2026-12-22
> **Scope:** All 40 HTML pages checked by `tools/check-site.js` (plus `google26cdd0addde17fce.html` verification file excluded intentionally).
> **Branch:** `fix/final-compliance-followup` (PR #32)

---

## 1. Baseline Findings

- All 40 HTML pages had syntactically valid JSON-LD, 1 `<h1>`, canonical URLs, and Open Graph tags.
- **No** fake ratings, reviews, `AggregateRating`, fabricated credentials, or invented addresses/phone numbers were found anywhere.
- Specific schema improvements identified:
  1. `public/index.html` lacked site-level `Organization` and `WebSite` entities.
  2. `public/about.html` used generic `WebPage` instead of `AboutPage`.
  3. `public/contact.html` used generic `WebPage` instead of `ContactPage`.
  4. `public/calculators.html` and `public/blog.html` used generic `WebPage` instead of `CollectionPage`.
  5. `public/sitemap.html` split JSON-LD across **2 separate `<script>` blocks** instead of 1 `@graph`.
  6. `public/percentage-calculator.html` declared `"applicationCategory": "FinanceApplication"` instead of `"UtilitiesApplication"`.

---

## 2. Implemented Schema Improvements

| File | Before | After | Reason |
|---|---|---|---|
| `public/index.html` | `WebApplication`, `WebPage`, `BreadcrumbList`, `FAQPage` | Added `@id`-linked `Organization` (`#organization`) and `WebSite` (`#website`) with `founder`, `email`, and `logo` verified from `about.html`/`contact.html` | Clean site-level entity identity with zero invented data |
| `public/about.html` | `WebPage` | `AboutPage` | Accurate semantic page type |
| `public/contact.html` | `WebPage` | `ContactPage` | Accurate semantic page type |
| `public/calculators.html` | `WebPage` | `CollectionPage` | Directory/hub page |
| `public/blog.html` | `WebPage` | `CollectionPage` | Article index page |
| `public/sitemap.html` | 2 separate JSON-LD blocks | Single `@graph` (`WebPage`, `BreadcrumbList`) | Cleaner structure, zero duplication |
| `public/percentage-calculator.html` | `FinanceApplication` | `UtilitiesApplication` | Everyday math utility (matches 4 new everyday calculators) |
| 4 new everyday calculator pages | N/A | `WebApplication` (`UtilitiesApplication`), `WebPage`, `BreadcrumbList` | Accurate schema matching visible content; intentionally omitted `FAQPage` markup (not chasing deprecated FAQ rich results) |

---

## 3. Validation Summary

- **40 / 40 HTML files:** Valid JSON-LD, exactly **1** `<script type="application/ld+json">` block per page.
- **Canonical URL consistency:** Every `@id`/`url`/`mainEntityOfPage` uses `https://www.calculatorship.in/...`.
- **Rich-result note:** Structured data validity does not guarantee Google rich results or higher rankings.

---

## 4. Items Left Unchanged / Recommendations

- `public/gold-jewellery-price-calculator.html` omits `WebPage` in its `@graph` (preserved as-is to avoid touching pre-existing uncommitted compliance changes). Recommended for future minor consistency update.
- Existing `FAQPage` blocks on older calculators/articles match visible FAQ content and were left unchanged.
- **M-06** (`public/privacy.html`) and all 3 prior audit/QA/follow-up reports were **not** modified.
