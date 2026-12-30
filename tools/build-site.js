/* build-site.js — builds the calculator pages, the hub, the landing page, the
 * sitemap page, sitemap.xml and the shared header / footer / strip partials
 * from tools/data/*.js.
 *
 *   node tools/build-site.js
 *
 * Run it after changing any file in tools/data/. Everything it writes is
 * deterministic apart from the build date, which is today's date.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const SITE = 'https://www.calculatorship.in';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const core = require(path.join(PUBLIC, 'assets/js/calc-core.js'));

/* The data modules use these helpers inside their compute / working / render
 * functions. The page script defines the same names, so one function body
 * works in both places. */
global.core = core;
global.inr = function (n) { return '\u20B9' + Math.round(n).toLocaleString('en-IN'); };
global.num = function (n) { return Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 }); };
global.dateFmt = function (iso) {
  var d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};

const GROUPS = [
  { name: 'Everyday', anchor: 'everyday' },
  { name: 'Health & study', anchor: 'health-study' },
  { name: 'Loans', anchor: 'loans' },
  { name: 'Savings', anchor: 'savings' },
  { name: 'Tax & salary', anchor: 'tax-salary' }
];

const CALCS = []
  .concat(require('./data/everyday.js'))
  .concat(require('./data/health-study.js'))
  .concat(require('./data/loans.js'))
  .concat(require('./data/savings.js'))
  .concat(require('./data/tax.js'));

/* ---------- helpers ------------------------------------------------------- */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const bySlug = new Map(CALCS.map((c) => [c.slug, c]));

function fail(msg) {
  console.error('build-site: ' + msg);
  process.exit(1);
}

/* Every related slug must exist, and every slug must be unique. */
const seen = new Set();
for (const c of CALCS) {
  if (seen.has(c.slug)) fail('duplicate slug ' + c.slug);
  seen.add(c.slug);
  for (const r of c.related || []) if (!bySlug.has(r)) fail(c.slug + ': related slug ' + r + ' does not exist');
  if (!c.title || c.title.length > 65) fail(c.slug + ': title missing or over 65 chars');
  if (!c.desc || c.desc.length < 100 || c.desc.length > 165) fail(c.slug + ': description should be 100-165 chars (' + (c.desc || '').length + ')');
}

function defaultsOf(c) {
  const v = {};
  for (const i of c.inputs) v[i.id] = i.type === 'number' ? i.value : i.value;
  return v;
}

/* The default result HTML, computed by the same function the page runs. */
function defaultResultHtml(c) {
  const out = c.compute(defaultsOf(c));
  if (c.render) return c.render(out, global.inr);
  return (c.rows || []).map(([label, field, kind]) => {
    let val;
    if (kind === 'money') val = global.inr(out[field]);
    else if (kind === 'pct') val = global.num(out[field]) + '%';
    else if (kind === 'kg') val = global.num(out[field]) + ' kg';
    else if (kind === 'litres') val = global.num(out[field]) + ' L';
    else if (kind === 'text') val = out[field];
    else val = global.num(out[field]);
    return '<div class="stat-row"><span>' + esc(label) + '</span><strong>' + val + '</strong></div>';
  }).join('');
}

/* ---------- field markup -------------------------------------------------- */

function fieldHtml(i) {
  const id = 'inp-' + i.id;
  if (i.type === 'number') {
    const min = i.min !== undefined ? ` min="${i.min}"` : '';
    const max = i.max !== undefined ? ` max="${i.max}"` : '';
    const step = i.step !== undefined ? ` step="${i.step}"` : '';
    const range = (i.min !== undefined && i.max !== undefined)
      ? `<input type="range" class="range-slider" data-sync="${id}" aria-label="${esc(i.label)} slider" value="${i.value}" min="${i.min}" max="${i.max}" step="${i.step || 1}"><div class="field-limits"><span>${i.min}</span><span>${i.max}</span></div>`
      : '';
    return `        <div class="field"><label for="${id}">${esc(i.label)}</label><input id="${id}" name="${i.id}" type="number" inputmode="decimal" value="${i.value}"${min}${max}${step} aria-describedby="calc-error" required>${range}</div>\n`;
  }
  if (i.type === 'date') {
    const today = i.today ? ' data-today="1"' : '';
    return `        <div class="field"><label for="${id}">${esc(i.label)}</label><input id="${id}" name="${i.id}" type="date" value="${i.value}"${today} aria-describedby="calc-error" required></div>\n`;
  }
  if (i.type === 'checkbox') {
    return `        <div class="field"><label class="toggle-card" for="${id}"><input id="${id}" name="${i.id}" type="checkbox"${i.value ? ' checked' : ''}><span class="toggle-card-text">${esc(i.label)}</span></label></div>\n`;
  }
  if (i.type === 'select') {
    const opts = i.options.map(([v, label]) => `<option value="${esc(v)}"${String(v) === String(i.value) ? ' selected' : ''}>${esc(label)}</option>`).join('');
    return `        <div class="field"><label for="${id}">${esc(i.label)}</label><select id="${id}" name="${i.id}">${opts}</select></div>\n`;
  }
  fail('unknown input type ' + i.type);
}

function readInputsExpr(c) {
  const parts = c.inputs.map((i) => {
    const el = `form.elements['${i.id}']`;
    if (i.type === 'number') return `${i.id}: parseFloat(${el}.value)`;
    if (i.type === 'checkbox') return `${i.id}: ${el}.checked`;
    return `${i.id}: ${el}.value`;
  });
  return `function (form) { return { ${parts.join(', ')} }; }`;
}

function renderResultsExpr(c) {
  if (c.render) return c.render.toString();
  const parts = (c.rows || []).map(([label, field, kind]) => {
    let expr;
    if (kind === 'money') expr = `fmt(out.${field})`;
    else if (kind === 'pct') expr = `num(out.${field}) + '%'`;
    else if (kind === 'kg') expr = `num(out.${field}) + ' kg'`;
    else if (kind === 'litres') expr = `num(out.${field}) + ' L'`;
    else if (kind === 'text') expr = `out.${field}`;
    else expr = `num(out.${field})`;
    return `'<div class="stat-row"><span>${esc(label)}</span><strong>' + ${expr} + '</strong></div>'`;
  });
  return `function (out, fmt) { return ${parts.join(' +\n      ')}; }`;
}

/* ---------- page script --------------------------------------------------- */

function pageScript(c) {
  const todayInput = c.inputs.find((i) => i.today);
  const todayLine = todayInput
    ? `\n  /* "As of date" starts on today's date unless the URL asks for another. */\n  var todayInput = document.getElementById('inp-${todayInput.id}');\n  if (todayInput && !window.location.search) todayInput.value = new Date().toISOString().slice(0, 10);\n`
    : '';

  return `/* pages/${c.slug}.js — ${c.name} page controller.
 * Generated by tools/build-site.js from tools/data/*.js. Edit the data, not this. */
'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var core = window.CalculatorshipCore;
  var inr = function (n) { return '\\u20B9' + Math.round(n).toLocaleString('en-IN'); };
  var num = function (n) { return Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 }); };
  var dateFmt = function (iso) {
    var d = new Date(iso + 'T00:00:00Z');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  };
${todayLine}
  window.CalculatorshipUI.init({
    id: '${c.slug}',
    readInputs: ${readInputsExpr(c)},
    compute: ${c.compute.toString()},
    renderResults: ${renderResultsExpr(c)},
    working: ${c.working.toString()}
  });
});
`;
}

/* ---------- calculator page ----------------------------------------------- */

function jsonLd(c) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication', name: c.name, url: SITE + '/' + c.slug,
        applicationCategory: 'FinanceApplication', operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }
      },
      { '@type': 'WebPage', name: c.name, url: SITE + '/' + c.slug, description: c.desc, dateModified: BUILD_DATE },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Calculators', item: SITE + '/calculators' },
          { '@type': 'ListItem', position: 3, name: c.name, item: SITE + '/' + c.slug }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faqs.map(([q, a]) => ({
          '@type': 'Question', name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    ]
  });
}

function pageHtml(c) {
  const url = SITE + '/' + c.slug;
  const keywords = [c.name, c.name + ' India', 'free ' + c.name.toLowerCase(), c.group.toLowerCase() + ' calculator'].join(', ');
  const related = (c.related || []).map((slug) => {
    const r = bySlug.get(slug);
    return `        <a class="card calc-card" href="/${slug}"><span class="calc-card-title">${esc(r.name)}</span></a>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(c.title)}</title>
  <meta name="description" content="${esc(c.desc)}">
  <meta name="keywords" content="${esc(keywords)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <meta property="og:title" content="${esc(c.title)}">
  <meta property="og:description" content="${esc(c.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="${SITE}/og-image.jpg">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:description" content="${esc(c.desc)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">${jsonLd(c)}</script>
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->
  <!-- @partial:calc-strip -->
  <!-- @endpartial:calc-strip -->
  <main id="main-content" class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo; <a href="/calculators">Calculators</a> &rsaquo; <span aria-current="page">${esc(c.name)}</span>
    </nav>
    <h1>${esc(c.name)}</h1>
    <p class="byline-strip">Built by <a href="/about">Tejas Waghmare</a> &middot; Last updated ${dateLong()}</p>
    <div class="callout direct-answer">${esc(c.answer)}</div>

    <noscript><p class="callout">JavaScript is required to run this interactive calculator. Please enable JavaScript in your browser.</p></noscript>

    <p class="calc-disclaimer" role="note"><strong>Disclaimer:</strong> Results are estimates for educational purposes only. Actual returns, taxes, and charges depend on market conditions, official rates, and institutional rules. <a href="/disclaimer">Read full disclaimer</a>.</p>

    <section class="calc-layout" aria-label="${esc(c.name)}">
      <form id="calc-form" class="card">
        <h2>Inputs</h2>
${c.inputs.map(fieldHtml).join('')}        <p id="calc-error" class="field-error" role="alert" hidden></p>
        <button type="button" id="calc-reset" class="btn btn-secondary">Reset</button>
      </form>
      <div class="card calc-results-card">
        <h2>Your result</h2>
        <div id="calc-results" class="stat-grid" aria-live="polite">${defaultResultHtml(c)}</div>
      </div>
    </section>

    <!-- The working paper: paper.js writes the calculation onto it -->
    <section class="paper-wrap" aria-label="Worked calculation">
      <div class="paper" id="calc-paper">
        <div class="paper-head">
          <span class="paper-kicker">The working</span>
          <button type="button" class="paper-replay" id="paper-replay" hidden>Replay</button>
        </div>
        <ol class="paper-lines" id="paper-lines"></ol>
      </div>
    </section>

    <section class="prose">
      <h2>What this calculator works out</h2>
      <p>${esc(c.intro)}</p>

      <h2>How to use the ${esc(c.name)}</h2>
      <ol>
${c.howto.map((s) => '        <li>' + esc(s) + '</li>').join('\n')}
      </ol>

      <h2>How the calculation works</h2>
      <div class="formula-box">${esc(c.formula)}</div>
      <p>${esc(c.formulaNote)}</p>

      <h2>Worked example</h2>
      <p>${esc(c.example)}</p>

      <h2>Reading your result</h2>
      <p>${esc(c.readResult)}</p>

      <h2>Assumptions &amp; limitations</h2>
      <ul>
${c.assumptions.map((s) => '        <li>' + esc(s) + '</li>').join('\n')}
      </ul>

      <h2>Common mistakes</h2>
      <ul>
${c.mistakes.map((s) => '        <li>' + esc(s) + '</li>').join('\n')}
      </ul>

      <h2>Frequently asked questions</h2>
      <div class="faq-list">
${c.faqs.map(([q, a]) => `        <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      </div>
    </section>

    <section class="section">
      <h2>Related calculators</h2>
      <div class="grid grid-3">
${related}
      </div>
    </section>

    <p class="disclaimer-note">Calculated returns and results are estimates for educational use only, are not assured, and may vary with market performance or statutory changes. Read the full <a href="/disclaimer">Disclaimer</a>.</p>

    <section class="author-box" aria-label="About the creator">
      <img class="author-box-img" src="/assets/img/author-400.jpg" alt="Portrait of Tejas Waghmare, creator of Calculatorship" width="72" height="72">
      <div class="author-box-body">
        <h3>About the creator</h3>
        <p>Built by Tejas Waghmare, an independent web developer creating simple and useful online calculators for everyday tasks.</p>
        <div class="author-box-links">
          <a href="/about">About the creator</a>
          <a href="mailto:tejascopywrites@gmail.com?subject=Calculatorship%20mistake%20report">Report a mistake</a>
        </div>
      </div>
    </section>
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/calc-core.js" defer></script>
  <script src="/assets/js/calc-ui.js" defer></script>
  <script src="/assets/js/paper.js" defer></script>
  <script src="/assets/js/pages/${c.slug}.js" defer></script>
</body>
</html>
`;
}

function dateLong() {
  const d = new Date(BUILD_DATE + 'T00:00:00Z');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/* ---------- shared partials ------------------------------------------------ */

function headerPartial() {
  const groups = GROUPS.map((g) => {
    const items = CALCS.filter((c) => c.group === g.name);
    const shown = items.slice(0, 5);
    const more = items.length > shown.length
      ? `\n              <a class="nav-dropdown-more" href="/calculators#${g.anchor}">All ${items.length} ${g.name.toLowerCase()} calculators &rarr;</a>`
      : '';
    return `            <div class="nav-dropdown-group">
              <p class="nav-dropdown-title">${esc(g.name)}</p>
${shown.map((c) => `              <a href="/${c.slug}">${esc(c.name.replace(/ Calculator$/, ''))}</a>`).join('\n')}${more}
            </div>`;
  }).join('\n');

  return `<!-- header.html — Shared site header -->
<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="/" aria-label="Calculatorship Home">
      <img src="/logo.svg" alt="Calculatorship" width="160" height="29">
    </a>
    <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-wrap">Menu</button>
    <nav class="nav-wrap" id="nav-wrap" aria-label="Primary navigation">
      <ul class="nav-links">
        <li class="nav-dropdown">
          <a href="/calculators">Calculators</a>
          <div class="nav-dropdown-menu" aria-label="Calculator categories">
${groups}
          </div>
        </li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <a class="btn btn-primary" href="/calculators">All ${CALCS.length} calculators</a>
    </nav>
  </div>
</header>`;
}

function stripPartial() {
  return `<nav class="calc-strip" aria-label="Calculators">
  <div class="container calc-strip-inner">
    <a class="calc-strip-link" href="/calculators">All</a>
${CALCS.map((c) => `    <a class="calc-strip-link" href="/${c.slug}">${esc(c.name.replace(/ Calculator$/, ''))}</a>`).join('\n')}
  </div>
</nav>`;
}

function footerPartial() {
  const cols = GROUPS.map((g) => {
    const items = CALCS.filter((c) => c.group === g.name);
    return `      <div class="footer-col">
        <h3>${esc(g.name)}</h3>
        <ul>
${items.map((c) => `          <li><a href="/${c.slug}">${esc(c.name)}</a></li>`).join('\n')}
        </ul>
      </div>`;
  }).join('\n');

  return `<!-- footer.html — Shared site footer -->
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <img src="/logo-white.svg" alt="Calculatorship" width="160" height="29">
      <p>${CALCS.length} free calculators for India. Every one shows its formula and its working. Estimates only, not advice.</p>
    </div>
    <div class="footer-grid">
${cols}
      <div class="footer-col">
        <h3>Company</h3>
        <ul>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/editorial-policy">Editorial Policy</a></li>
          <li><a href="/corrections">Corrections</a></li>
          <li><a href="/sitemap">Sitemap</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Legal</h3>
        <ul>
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms</a></li>
          <li><a href="/disclaimer">Disclaimer</a></li>
          <li><a href="/cookies">Cookie Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date(BUILD_DATE).getFullYear()} Calculatorship. All rights reserved.</span>
      <span>Results are estimates for educational purposes only, not investment, tax, or legal advice. Calculatorship is not a SEBI-registered investment adviser.</span>
    </div>
  </div>
</footer>`;
}

/* ---------- hub page ------------------------------------------------------- */

function hubHtml() {
  const sections = GROUPS.map((g) => {
    const items = CALCS.filter((c) => c.group === g.name);
    const cards = items.map((c) => `        <a class="card calc-card" href="/${c.slug}"><span class="calc-card-title">${esc(c.name)}</span><span class="calc-card-desc">Open &rarr;</span></a>`).join('\n');
    return `    <section class="section" id="${g.anchor}">
      <h2>${esc(g.name)}</h2>
      <div class="grid grid-3">
${cards}
      </div>
    </section>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All ${CALCS.length} Free Calculators | Calculatorship</title>
  <meta name="description" content="Every calculator on Calculatorship: EMI, SIP, FD, PPF, income tax, GST, age, percentage, BMI and more. Each one shows its formula, its working and its assumptions.">
  <meta name="keywords" content="calculators india, free calculators, emi calculator, sip calculator, income tax calculator, gst calculator, age calculator">
  <link rel="canonical" href="${SITE}/calculators">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <meta property="og:title" content="All ${CALCS.length} Free Calculators | Calculatorship">
  <meta property="og:description" content="Every calculator on Calculatorship, in one list.">
  <meta property="og:url" content="${SITE}/calculators">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="${SITE}/og-image.jpg">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","name":"All calculators","url":"${SITE}/calculators","description":"Every calculator on Calculatorship."},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"${SITE}/"},{"@type":"ListItem","position":2,"name":"Calculators","item":"${SITE}/calculators"}]}]}</script>
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->
  <main id="main-content" class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo; <span aria-current="page">Calculators</span>
    </nav>
    <h1>All ${CALCS.length} calculators</h1>
    <p class="lead">${CALCS.length} free calculators for India. Every one shows its formula, its working and its assumptions.</p>
${sections}
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

/* ---------- landing page --------------------------------------------------- */

function landingHtml() {
  const sections = GROUPS.map((g) => {
    const items = CALCS.filter((c) => c.group === g.name);
    const cards = items.map((c) => `        <a class="card home-card" href="/${c.slug}">
          <span class="home-card-tag">${esc(g.name)}</span>
          <span class="home-card-title">${esc(c.name)}</span>
          <p class="home-card-q">${esc(c.question)}</p>
          <span class="home-card-go">Open &rarr;</span>
        </a>`).join('\n');
    return `    <section class="section" id="${g.anchor}">
      <h2>${esc(g.name)}</h2>
      <div class="home-cards">
${cards}
      </div>
    </section>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Calculatorship: Free Calculators That Show the Working</title>
  <meta name="description" content="${CALCS.length} free calculators for India — EMI, SIP, FD, PPF, income tax, GST, age, percentage, BMI. Put your numbers in and the page writes the whole sum out on paper.">
  <meta name="keywords" content="free calculators india, emi calculator, sip calculator, fd calculator, income tax calculator, gst calculator, age calculator, percentage calculator">
  <link rel="canonical" href="${SITE}/">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <meta property="og:title" content="Calculatorship: Free Calculators That Show the Working">
  <meta property="og:description" content="${CALCS.length} free calculators for India. Every one shows its formula, its working and its assumptions.">
  <meta property="og:url" content="${SITE}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="${SITE}/og-image.jpg">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
  <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","name":"Calculatorship","url":"${SITE}/"},{"@type":"WebSite","name":"Calculatorship","url":"${SITE}/"},{"@type":"WebPage","name":"Calculatorship: Free Calculators That Show the Working","url":"${SITE}/","description":"${CALCS.length} free calculators for India."}]}</script>
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->
  <main id="main-content" class="container">
    <section class="home-hero">
      <div class="home-hero-copy">
        <p class="home-kicker">Free calculators for India</p>
        <h1>Free calculators that show the working</h1>
        <p class="hero-lead">${CALCS.length} calculators. Put your numbers in and the page writes the whole sum out on a sheet of paper — the formula, your numbers in it, and the answer.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/calculators">Browse the calculators</a>
          <a class="btn btn-secondary" href="/emi-calculator">Open the EMI calculator</a>
        </div>
      </div>

      <figure class="home-hero-paper">
        <div class="paper" aria-hidden="true">
          <div class="paper-head">
            <span class="paper-kicker">Calculatorship</span>
            <span class="paper-which" id="hero-paper-name">Free calculators for India</span>
          </div>
          <ol class="paper-lines" id="paper-lines">
            <li class="paper-line is-shown is-done"><span class="paper-step">1</span><span class="paper-text">Calculatorship</span></li>
            <li class="paper-line is-shown is-done"><span class="paper-step">2</span><span class="paper-text">27 free calculators for India</span></li>
            <li class="paper-line is-shown is-done"><span class="paper-step">3</span><span class="paper-text">EMI · SIP · FD · PPF · tax · age · BMI</span></li>
            <li class="paper-line is-shown is-done"><span class="paper-step">4</span><span class="paper-text">Every answer written out, step by step</span></li>
            <li class="paper-line is-shown is-done"><span class="paper-step">5</span><span class="paper-text">Built by Tejas Waghmare</span></li>
          </ol>
        </div>
        <figcaption id="hero-paper-caption">Free calculators for India — every answer shown step by step. <a href="/calculators">Browse the 27 calculators &rarr;</a></figcaption>
      </figure>
    </section>

    <section class="section" id="how-it-works">
      <h2>How it works</h2>
      <div class="home-points">
        <div class="home-point">
          <h3>1. Pick a calculator</h3>
          <p>${CALCS.length} calculators, each on its own page — EMI, SIP, FD, income tax, age, percentage, BMI and the rest.</p>
        </div>
        <div class="home-point">
          <h3>2. Put your numbers in</h3>
          <p>Type a figure or move a slider. The result and the working update as you go.</p>
        </div>
        <div class="home-point">
          <h3>3. Read the working</h3>
          <p>The page writes the formula, your numbers in it and the answer on the sheet of paper — then explains the sum below it.</p>
        </div>
      </div>
    </section>

${sections}

    <section class="section" id="learn">
      <h2>Every calculator is a short lesson</h2>
      <p class="lead">Each page is written to teach the sum, not just hand over a number. Under the calculator you will find the formula it uses, a worked example, the assumptions behind it, the mistakes people make and the questions readers ask.</p>
      <div class="home-points">
        <div class="home-point">
          <h3>The formula, then your numbers</h3>
          <p>The page prints the formula it uses, then the same formula with your numbers put in, line by line on the working paper. The last line is the answer.</p>
        </div>
        <div class="home-point">
          <h3>A worked example, then more</h3>
          <p>Every calculator walks through one example in full and lists two or three more, so you can check the method before trusting a number.</p>
        </div>
        <div class="home-point">
          <h3>Assumptions, written down</h3>
          <p>Every calculator lists what it assumes and what it leaves out, so you can tell whether the answer fits your case.</p>
        </div>
      </div>
      <div class="home-points">
        <div class="home-point">
          <h3>Common mistakes</h3>
          <p>The errors that change the answer — a monthly rate entered as a yearly one, a stacked discount added instead of multiplied.</p>
        </div>
        <div class="home-point">
          <h3>Questions readers ask</h3>
          <p>Five or six answers under every calculator, on the questions people actually search for.</p>
        </div>
        <div class="home-point">
          <h3>Rates from the source</h3>
          <p>Where a number comes from the government — a PPF rate, a tax rule — the page says where it came from and when it was last checked.</p>
        </div>
      </div>
      <p class="home-learn-links"><a href="/calculators">Browse all ${CALCS.length} calculators</a> &middot; <a href="/about">About the creator</a> &middot; <a href="/editorial-policy">Editorial policy</a></p>
    </section>

    <section class="author-box" aria-label="About the creator">
      <img class="author-box-img" src="/assets/img/author-400.jpg" alt="Portrait of Tejas Waghmare, creator of Calculatorship" width="72" height="72">
      <div class="author-box-body">
        <h3>About the creator</h3>
        <p>Built by Tejas Waghmare, an independent web developer creating simple and useful online calculators for everyday tasks.</p>
        <div class="author-box-links">
          <a href="/about">About the creator</a>
          <a href="mailto:tejascopywrites@gmail.com?subject=Calculatorship%20mistake%20report">Report a mistake</a>
        </div>
      </div>
    </section>
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/paper.js" defer></script>
  <script src="/assets/js/pages/home.js" defer></script>
</body>
</html>
`;
}

/* ---------- sitemap page --------------------------------------------------- */

function sitemapPageHtml() {
  const cards = GROUPS.map((g) => {
    const items = CALCS.filter((c) => c.group === g.name);
    return `    <section class="sitemap-card">
      <h2>${esc(g.name)}</h2>
      <ul>
${items.map((c) => `        <li><a href="/${c.slug}">${esc(c.name)}</a></li>`).join('\n')}
      </ul>
    </section>`;
  }).join('\n');

  const company = `    <section class="sitemap-card">
      <h2>Company</h2>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/calculators">All calculators</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/editorial-policy">Editorial Policy</a></li>
        <li><a href="/corrections">Corrections</a></li>
      </ul>
    </section>
    <section class="sitemap-card">
      <h2>Legal</h2>
      <ul>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms</a></li>
        <li><a href="/disclaimer">Disclaimer</a></li>
        <li><a href="/cookies">Cookie Policy</a></li>
      </ul>
    </section>`;

  /* count the links actually listed, so the number can never drift */
  const total = ((cards + '\n' + company).match(/<li>/g) || []).length;

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sitemap: All Calculators &amp; Pages | Calculatorship</title>
  <meta name="description" content="Every page on Calculatorship in one list: all ${CALCS.length} calculators, the company pages and the legal policies.">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <link rel="canonical" href="${SITE}/sitemap">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Sitemap: All Calculators &amp; Pages | Calculatorship">
  <meta property="og:description" content="Every page on Calculatorship in one list.">
  <meta property="og:url" content="${SITE}/sitemap">
  <meta property="og:site_name" content="Calculatorship">
  <meta property="og:image" content="${SITE}/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <!-- @partial:snippets-ads -->
  <!-- @endpartial:snippets-ads -->
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <!-- @partial:header -->
  <!-- @endpartial:header -->

  <main id="main-content" class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo; <span aria-current="page">Sitemap</span>
    </nav>
    <h1>Sitemap</h1>
    <p class="lead">Every calculator, company page and legal policy on Calculatorship.</p>
    <div class="sitemap-meta-links">
      <span>For search engines:</span>
      <a href="/sitemap.xml">sitemap.xml</a>
      <a href="/robots.txt">robots.txt</a>
    </div>

    <div class="sitemap-filter-bar">
      <input type="search" id="sitemap-filter" class="sitemap-filter-input" placeholder="Filter pages (press / to focus)" aria-label="Filter pages">
      <span id="sitemap-count" class="sitemap-count" aria-live="polite">${total} pages</span>
    </div>
    <p id="sitemap-empty" class="sitemap-empty" hidden>No pages match your filter.</p>

    <div class="sitemap-grid">
${cards}
${company}
    </div>
  </main>
  <!-- @partial:footer -->
  <!-- @endpartial:footer -->
  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/pages/sitemap.js" defer></script>
</body>
</html>
`;
}

/* ---------- sitemap.xml + llms.txt ----------------------------------------- */

const STATIC_PAGES = ['/', '/calculators', '/about', '/contact', '/privacy', '/terms', '/disclaimer', '/cookies', '/editorial-policy', '/corrections', '/sitemap'];

function sitemapXml() {
  const urls = STATIC_PAGES.concat(CALCS.map((c) => '/' + c.slug));
  const body = urls.map((u) => `  <url>\n    <loc>${SITE}${u === '/' ? '/' : u}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function llmsTxt() {
  return `# Calculatorship\n\n> Free calculators for India. Every calculator shows its formula, its working and its assumptions.\n\n## Calculators\n\n` +
    CALCS.map((c) => `- [${c.name}](${SITE}/${c.slug}): ${c.question}`).join('\n') + '\n';
}

/* ---------- write everything ----------------------------------------------- */

const out = [];

for (const c of CALCS) {
  fs.writeFileSync(path.join(PUBLIC, c.slug + '.html'), pageHtml(c), 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'assets/js/pages', c.slug + '.js'), pageScript(c), 'utf8');
  out.push(c.slug);
}

/* remove page scripts for calculators that are no longer in the list */
for (const f of fs.readdirSync(path.join(PUBLIC, 'assets/js/pages'))) {
  if (f === 'sitemap.js' || f === 'home.js') continue;   /* page scripts that are not calculators */
  const slug = f.replace(/\.js$/, '');
  if (!bySlug.has(slug)) { fs.unlinkSync(path.join(PUBLIC, 'assets/js/pages', f)); out.push('removed script ' + f); }
}
/* remove calculator pages that are no longer in the list */
for (const f of fs.readdirSync(PUBLIC)) {
  if (!f.endsWith('.html')) continue;
  const slug = f.replace(/\.html$/, '');
  if (bySlug.has(slug)) continue;
  /* static pages that are not calculators — and the Google Search Console
     verification file, which is an .html file and must never be deleted */
  if (['index', 'calculators', 'about', 'contact', 'privacy', 'terms', 'disclaimer', 'cookies', 'editorial-policy', 'corrections', 'sitemap', '404', 'blog', 'google26cdd0addde17fce'].includes(slug)) continue;
  fs.unlinkSync(path.join(PUBLIC, f)); out.push('removed page ' + f);
}
/* no articles yet: the guides page and its links are gone */
for (const f of ['blog.html']) {
  const p = path.join(PUBLIC, f);
  if (fs.existsSync(p)) { fs.unlinkSync(p); out.push('removed ' + f); }
}

fs.writeFileSync(path.join(PUBLIC, 'index.html'), landingHtml(), 'utf8');
fs.writeFileSync(path.join(PUBLIC, 'calculators.html'), hubHtml(), 'utf8');
fs.writeFileSync(path.join(PUBLIC, 'sitemap.html'), sitemapPageHtml(), 'utf8');
fs.writeFileSync(path.join(PUBLIC, 'sitemap.xml'), sitemapXml(), 'utf8');
fs.writeFileSync(path.join(PUBLIC, 'llms.txt'), llmsTxt(), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src/partials/header.html'), headerPartial(), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src/partials/footer.html'), footerPartial(), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src/partials/calc-strip.html'), stripPartial(), 'utf8');

/* Fill the <!-- @partial:name --> markers in every page, so one command
   (node tools/build-site.js) always leaves the site complete. tools/sync-partials.js
   does the same thing on its own and stays for manual use. */
function inlinePartials() {
  const dir = path.join(ROOT, 'src', 'partials');
  const partials = new Map();
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.html')) partials.set(f.slice(0, -5), fs.readFileSync(path.join(dir, f), 'utf8').trim());
  }
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
  for (const file of walk(PUBLIC)) {
    const orig = fs.readFileSync(file, 'utf8');
    const next = orig.replace(/<!--\s*@partial:([a-zA-Z0-9_-]+)\s*-->[\s\S]*?<!--\s*@endpartial:\1\s*-->/g,
      (match, name) => partials.has(name) ? `<!-- @partial:${name} -->\n${partials.get(name)}\n<!-- @endpartial:${name} -->` : match);
    if (next !== orig) fs.writeFileSync(file, next, 'utf8');
  }
}
inlinePartials();

console.log('build-site: ' + CALCS.length + ' calculator pages, hub, landing page, sitemap.xml, partials and page scripts written.');
