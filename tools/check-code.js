#!/usr/bin/env node
/**
 * check-code.js — Zero-dependency code quality checker for shipped files.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const errors = [];
const htmlFiles = fs.readdirSync('public').filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html').sort();

for (const f of htmlFiles) {
  const p = path.join('public', f);
  const raw = fs.readFileSync(p, 'utf8');
  const lines = raw.split(/\r?\n/);

  if (!lines[0].trim().startsWith('<!DOCTYPE html>')) {
    errors.push(`${f}: content found before <!DOCTYPE html>`);
  }
  if (/<style[\s>]/i.test(raw)) {
    errors.push(`${f}: contains <style> block`);
  }
  if (/\sstyle="/i.test(raw)) {
    errors.push(`${f}: contains inline style="" attribute`);
  }
  if (/\bTODO\b/.test(raw)) {
    errors.push(`${f}: contains TODO`);
  }

  // Check for inline <script> blocks that are not JSON-LD or GA4
  const scripts = raw.match(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi) || [];
  for (const s of scripts) {
    if (!s.includes('gtag(')) {
      errors.push(`${f}: contains non-JSON-LD inline <script>`);
    }
  }
}

if (errors.length) {
  console.error('check-code failed:');
  for (const e of errors) console.error('- ' + e);
  process.exit(1);
}

console.log(`check-code: ${htmlFiles.length} HTML files passed.`);
