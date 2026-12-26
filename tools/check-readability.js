/* check-readability.js — Zero-dependency readability & font checker for style.css */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const CSS_PATH = path.join(PUBLIC_DIR, 'assets', 'css', 'style.css');
const css = fs.readFileSync(CSS_PATH, 'utf8');
const errors = [];

if (/@import\b/i.test(css)) errors.push('style.css contains @import');
if (/url\(\s*['"]?https?:/i.test(css)) errors.push('style.css contains external url(http...)');

// Check @font-face files exist
for (const m of css.matchAll(/url\(["']?(\/assets\/fonts\/[^"')]+)["']?\)/gi)) {
  const fontFile = path.join(PUBLIC_DIR, m[1]);
  if (!fs.existsSync(fontFile)) errors.push(`Missing font file: ${m[1]}`);
}

// Check body font-size >= 17px
const bodyMatch = css.match(/body\s*\{[^}]*font-size:\s*([\d.]+)px/i);
if (!bodyMatch || parseFloat(bodyMatch[1]) < 17) {
  errors.push(`body font-size must be >= 17px (found ${bodyMatch ? bodyMatch[1] : 'none'})`);
}

// Check all font-size declarations >= 14px
const vars = {};
for (const vm of css.matchAll(/(--text-[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
  vars[vm[1]] = vm[2].trim();
}

function toPx(val) {
  val = val.trim();
  if (val.startsWith('var(')) {
    const key = val.slice(4, -1).trim();
    if (vars[key]) return toPx(vars[key]);
  }
  if (val.startsWith('clamp(')) {
    const minPart = val.slice(6).split(',')[0].trim();
    return toPx(minPart);
  }
  if (val.endsWith('px')) return parseFloat(val);
  if (val.endsWith('rem')) return parseFloat(val) * 16;
  return null;
}

for (const fm of css.matchAll(/font-size:\s*([^;]+);/gi)) {
  const px = toPx(fm[1]);
  if (px !== null && px < 14) {
    errors.push(`font-size below 14px: "${fm[1]}" (${px}px)`);
  }
}

if (errors.length > 0) {
  console.error('Readability check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log('check-readability: body >= 17px, all font-sizes >= 14px, all @font-face files present.');
