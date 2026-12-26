# Calculatorship Code Style Standard

- **Encoding & Whitespace:** UTF-8, 2-space indentation, no tabs, no trailing spaces, final newline.
- **Line Length:** <= 100 characters in JS and CSS; <= 160 characters in HTML where practical (excluding long URLs).
- **HTML:**
  - `<!DOCTYPE html>` is always the first line.
  - Plain-English structural comments only; never name internal files or build tools in shipped HTML.
  - No `<style>` blocks, no `style=""` attributes, and no inline `<script>` blocks other than JSON-LD and the approved GA4 snippet.
  - Pretty-printed JSON-LD with 2-space indentation.
- **Head Order:** `charset`, `viewport`, `title`, `description`, `canonical`, `robots`, `theme-color`, `icons`, `Open Graph`, `Twitter`, `snippets partial`, `style.css`, `JSON-LD`.
- **CSS:** Single stylesheet (`public/assets/css/style.css`), numbered section banners, no dead selectors, no `transition: all`.
- **JS:** `"use strict"` or IIFE, file header comment, JSDoc for exported/engine functions, named constants, per-page init configs in `public/assets/js/pages/<slug>.js` loaded with `defer`.
