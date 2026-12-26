/* check-motion.js — Zero-dependency motion & accessibility checker for style.css */
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'assets', 'css', 'style.css'), 'utf8');
const errors = [];

if (/transition\s*:\s*all\b/i.test(css)) errors.push('style.css contains transition: all');
if (/animation[^;]*\binfinite\b/i.test(css)) errors.push('style.css contains infinite animation');
if (!/@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)/i.test(css)) {
  errors.push('style.css missing @media (prefers-reduced-motion: reduce)');
}

for (const dm of css.matchAll(/(?:animation-duration|transition-duration)\s*:\s*([\d.]+)ms/gi)) {
  if (parseFloat(dm[1]) > 700) errors.push(`Duration > 700ms: ${dm[0]}`);
}

if (errors.length > 0) {
  console.error('Motion check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log('check-motion: passed (no transition: all, no infinite animations, <= 700ms, reduced-motion present).');
