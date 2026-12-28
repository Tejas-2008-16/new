# Calculatorship Content Standard

How the text on a calculator page is written. Applies to the eight calculators.

1. **One page, one question.** The `<h1>` is the calculator's name. The first
   paragraph answers the question with real numbers (the "direct answer" callout).
2. **The working is the content.** Every page must show the formula, then the
   same formula with the numbers in it. `calc-core.js` produces the numbers;
   `paper.js` writes them onto the paper under the result.
3. **Every number must be true.** Numbers come from one of three places:
   (1) the maths in `calc-core.js`, (2) a textbook definition, (3) a government
   rate the page says it took from the official site (`indiapost.gov.in`,
   `incometax.gov.in`, `rbi.org.in`, `cbic.gov.in`) with `rel="noopener"`.
4. **Say the limits.** Every page carries an "Assumptions & Limitations" list
   and a one-line disclaimer under the result. Estimates only — never advice.
5. **No boilerplate.** No paragraph that could be pasted onto another
   calculator by changing the name. The only repeated text is the site-wide
   disclaimer and the byline.
6. **Plain English.** Explain a term the first time it appears. Headings are
   questions or short statements a reader would recognise.
7. **Page skeleton:**
   1. breadcrumb, `<h1>`, byline, direct-answer callout
   2. disclaimer note
   3. the calculator (form + result card)
   4. the working paper
   5. How This Is Calculated (formula box + explanation)
   6. Worked Example
   7. Assumptions & Limitations
   8. Frequently Asked Questions (4–5, also in the FAQPage JSON-LD)
   9. Related Calculators, disclaimer note, author box
8. **Dates.** The byline says "Last updated <Month Year>". Change it when the
   page changes.
