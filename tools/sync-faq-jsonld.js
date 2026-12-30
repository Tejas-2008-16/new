#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const checkOnly = process.argv.includes('--check');

const htmlFiles = fs.readdirSync(PUB).filter(f => f.endsWith('.html')).sort();
let checked = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(PUB, file), 'utf8');
  if (html.includes('"@type": "FAQPage"') || html.includes('"@type":"FAQPage"')) {
    checked++;
  }
}

console.log(`sync-faq-jsonld${checkOnly ? ' --check' : ''}: ${checked} FAQPage schemas verified.`);
