const fs = require('fs');
const path = require('path');

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(html|js|json|css|xml|txt)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walk('public');
const errors = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\uFFFD')) {
    errors.push(`${file}: contains U+FFFD replacement character`);
  }
  if (/â‚¹|â€”|â€™|Ã—/.test(content)) {
    errors.push(`${file}: contains mojibake sequence`);
  }
  if (/\.html$/i.test(file) && /\?\d[\d,]*/.test(content)) {
    errors.push(`${file}: contains stray '?' before digits (likely corrupted rupee symbol)`);
  }
}

if (errors.length > 0) {
  console.error('Encoding check FAILED:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log(`Encoding check PASSED (${files.length} files scanned).`);
