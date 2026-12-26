# Calculatorship Content Standard

1. **Unique, Useful Text:** Every sentence must be true, useful to someone using the calculator, and specific to its page. No padding. No paragraph that could be pasted onto another calculator by changing the name.
2. **No Repeated Boilerplate:** Remove every instance of the repeated `"Use this ... Calculator to compare scenarios..."` paragraph and any other shared boilerplate except the one-line educational disclaimer.
3. **Plain English:** Explain jargon on first use. Use descriptive `<h2>` headings phrased as questions users ask.
4. **Sources of Truth:** Only state rules, rates, and limits that come from (1) the engine's real behaviour (`calc-core.js`), (2) textbook definitions, or (3) `rates.js`. Where a rule varies, say it varies and link to the official plain domain (`incometax.gov.in`, `epfindia.gov.in`, `indiapost.gov.in`, `npstrust.org.in`, `rbi.org.in`, `amfiindia.com`, `sebi.gov.in`, `gst.gov.in`) with `rel="noopener"`.
5. **Engine-Generated Numbers:** Worked examples in `<!-- BEGIN generated: worked-example --> ... <!-- END generated -->` are generated from `calc-core.js` via `tools/generate-examples.js` and verified by `tests/content-numbers.test.js`.
6. **11-Part Calculator Structure:**
   1. `<h1>` + one-sentence intro + 40–60 word direct answer
   2. Calculator with pre-rendered default result, short note, and Assumptions & risks box
   3. How to use this calculator (numbered, naming real fields, units, ranges)
   4. How the calculation works, step by step (formula, symbols table, conventions, engine-generated worked example)
   5. Reading your result
   6. More examples (2–3 engine-generated input sets)
   7. What this calculator does not include
   8. Common mistakes (4–6 specific mistakes)
   9. How this differs from related calculators
   10. FAQ (5–6 unique questions, 40–80 word answers, synced with `FAQPage` JSON-LD)
   11. Related calculators (3–4 genuinely related tools) + disclaimer line
