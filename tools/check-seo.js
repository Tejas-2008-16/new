/* check-seo.js — Zero-dependency SEO, AEO & JSON-LD checker */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const errors = [];
const titles = new Set();
const descs = new Set();
const htmlFiles = fs.readdirSync(PUBLIC_DIR).filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html');

for (const file of htmlFiles) {
  const c = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8');

  if (!/<html[^>]+lang=["']en-IN["']/i.test(c)) errors.push(`${file}: missing lang="en-IN"`);

  const titleM = c.match(/<title>([^<]+)<\/title>/i);
  if (!titleM) errors.push(`${file}: missing <title>`);
  else {
    const t = titleM[1].trim();
    if (titles.has(t)) errors.push(`${file}: duplicate title "${t}"`);
    titles.add(t);
  }

  const descM = c.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!descM) errors.push(`${file}: missing meta description`);
  else {
    const d = descM[1].trim();
    if (descs.has(d)) errors.push(`${file}: duplicate description`);
    descs.add(d);
  }

  const canM = c.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  const ogUrlM = c.match(/<meta\s+property=["']og:url["']\s+content=["']([^"']+)["']/i);
  if (!canM || !canM[1].startsWith('https://www.calculatorship.in/')) {
    errors.push(`${file}: canonical must start with https://www.calculatorship.in/`);
  } else if (canM[1].endsWith('.html')) {
    errors.push(`${file}: canonical must not end with .html`);
  }
  if (!ogUrlM || (canM && ogUrlM[1] !== canM[1])) {
    errors.push(`${file}: og:url must match canonical`);
  }

  const h1Count = (c.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) errors.push(`${file}: expected 1 <h1>, found ${h1Count}`);

  for (const jm of c.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(jm[1]);
    } catch (e) {
      errors.push(`${file}: invalid JSON-LD (${e.message})`);
    }
  }

  for (const im of c.matchAll(/<img\b[^>]*>/gi)) {
    const tag = im[0];
    if (!/\balt=["'][^"']*["']/i.test(tag) || !/\bwidth=/i.test(tag) || !/\bheight=/i.test(tag)) {
      errors.push(`${file}: <img> missing alt, width, or height`);
    }
  }

  if (/href=["']\/blog\b/i.test(c)) errors.push(`${file}: contains link to /blog`);
  if (/\bTODO\b|\bNo\. 1\b|\bmost accurate\b/i.test(c)) errors.push(`${file}: contains disallowed claim/TODO`);
}

if (errors.length > 0) {
  console.error('SEO check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log(`check-seo: ${htmlFiles.length} HTML files passed.`);
