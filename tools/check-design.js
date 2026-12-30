/* check-design.js — Zero-dependency design & CSS consistency checker */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const EXPECTED_CSS = path.join(PUBLIC_DIR, 'assets', 'css', 'style.css');
const errors = [];

function walkCss(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walkCss(full));
    else if (entry.name.endsWith('.css')) results.push(full);
  }
  return results;
}

const cssFiles = walkCss(PUBLIC_DIR);
for (const f of cssFiles) {
  if (path.resolve(f) !== path.resolve(EXPECTED_CSS)) {
    errors.push(`Unexpected CSS file in public/: ${path.relative(PUBLIC_DIR, f)}`);
  }
}

if (!fs.existsSync(EXPECTED_CSS)) {
  errors.push('Missing public/assets/css/style.css');
} else {
  const cssContent = fs.readFileSync(EXPECTED_CSS, 'utf8');
  const sizeKb = (Buffer.byteLength(cssContent, 'utf8') / 1024).toFixed(2);
  console.log(`style.css size: ${sizeKb} KB`);
  if (/@import\b/i.test(cssContent)) errors.push('style.css contains @import');
  if (/url\(\s*['"]?https?:/i.test(cssContent)) errors.push('style.css contains external url(http...)');
}

const htmlFiles = fs.readdirSync(PUBLIC_DIR).filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html');
for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8');
  const links = [...content.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi)];
  if (links.length !== 1 || !/href=["']\/assets\/css\/style\.css["']/i.test(links[0][0])) {
    errors.push(`${file}: must have exactly one stylesheet link to /assets/css/style.css (found ${links.length})`);
  }
  if (/<style\b/i.test(content)) errors.push(`${file}: contains <style> block`);
  if (/\sstyle=["']/i.test(content)) errors.push(`${file}: contains inline style="" attribute`);
}

if (errors.length > 0) {
  console.error('Design check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log(`check-design: ${htmlFiles.length} HTML files passed, 1 CSS file (style.css).`);
