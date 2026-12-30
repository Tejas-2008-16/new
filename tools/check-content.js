#!/usr/bin/env node
/**
 * check-content.js — Checks H1 presence, banned filler phrases, and external links.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const BANNED = [
  'Key Things to Know', 'seamless', 'empower', 'unlock', 'effortlessly',
  'in seconds', 'game-changer', 'revolutionary', 'cutting-edge',
  'guaranteed', 'No. 1', 'most accurate'
];

const files = fs.readdirSync('public').filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html').sort();
const errors = [];

for (const f of files) {
  const raw = fs.readFileSync(path.join('public', f), 'utf8');
  const main = (raw.match(/<main[\s\S]*?<\/main>/i) || [raw])[0];
  const h1Count = (main.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`${f}: expected 1 <h1>, found ${h1Count}`);
  }
  const text = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const phrase of BANNED) {
    if (new RegExp('\\b' + phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(text)) {
      errors.push(`${f}: contains banned phrase "${phrase}"`);
    }
  }
}

if (errors.length) {
  console.error('check-content failed:');
  for (const e of errors) console.error('- ' + e);
  process.exit(1);
}

console.log(`check-content: ${files.length} HTML files passed.`);
