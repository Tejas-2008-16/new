// sync-partials.js — Replaces <!-- @partial:NAME --> ... <!-- @endpartial:NAME --> in public/**/*.html
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PARTIALS_DIR = path.join(ROOT, 'src', 'partials');
const PUBLIC_DIR = path.join(ROOT, 'public');
const CHECK_ONLY = process.argv.includes('--check');

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const partials = new Map();
if (fs.existsSync(PARTIALS_DIR)) {
  for (const f of fs.readdirSync(PARTIALS_DIR)) {
    if (f.endsWith('.html')) {
      partials.set(f.slice(0, -5), fs.readFileSync(path.join(PARTIALS_DIR, f), 'utf8').trim());
    }
  }
}

const files = walkHtml(PUBLIC_DIR);
let outOfSync = 0;

for (const file of files) {
  const orig = fs.readFileSync(file, 'utf8');
  const updated = orig.replace(
    /<!--\s*@partial:([a-zA-Z0-9_-]+)\s*-->[\s\S]*?<!--\s*@endpartial:\1\s*-->/g,
    (match, name) => {
      if (!partials.has(name)) return match;
      return `<!-- @partial:${name} -->\n${partials.get(name)}\n<!-- @endpartial:${name} -->`;
    }
  );
  if (updated !== orig) {
    outOfSync++;
    if (!CHECK_ONLY) {
      fs.writeFileSync(file, updated, 'utf8');
    }
  }
}

if (CHECK_ONLY && outOfSync > 0) {
  process.stderr.write(`${outOfSync} file(s) out of sync with partials.\n`);
  process.exit(1);
}
process.stdout.write(`sync-partials: checked ${files.length} file(s), ${outOfSync} updated.\n`);
