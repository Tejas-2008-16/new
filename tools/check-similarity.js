#!/usr/bin/env node
/**
 * check-similarity.js — Computes 5-word-shingle Jaccard similarity across public/*.html.
 */
'use strict';

const fs = require('fs');
const path = require('path');

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getShingles(text, k = 5) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - k; i++) {
    set.add(words.slice(i, i + k).join(' '));
  }
  return set;
}

const files = fs.readdirSync('public').filter((f) => f.endsWith('.html') && f !== '404.html' && f !== 'google26cdd0addde17fce.html').sort();
const shingles = {};
for (const f of files) {
  const raw = fs.readFileSync(path.join('public', f), 'utf8');
  const main = (raw.match(/<main[\s\S]*?<\/main>/i) || [raw])[0];
  shingles[f] = getShingles(stripTags(main), 5);
}

const highPairs = [];
for (let i = 0; i < files.length; i++) {
  for (let j = i + 1; j < files.length; j++) {
    const a = shingles[files[i]];
    const b = shingles[files[j]];
    let inter = 0;
    for (const s of a) if (b.has(s)) inter++;
    const union = a.size + b.size - inter;
    const pct = union > 0 ? (inter / union) * 100 : 0;
    if (pct > 15) {
      highPairs.push({ a: files[i], b: files[j], pct: pct.toFixed(1) });
    }
  }
}

console.log(`check-similarity: checked ${files.length} files, ${highPairs.length} pair(s) > 15%.`);
for (const p of highPairs) {
  console.log(`- ${p.a} <-> ${p.b}: ${p.pct}%`);
}
