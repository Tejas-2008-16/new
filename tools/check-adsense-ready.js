#!/usr/bin/env node
/**
 * check-adsense-ready.js — Verifies AdSense, GA4, GSC, ads.txt, and clean HTML readiness.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ALLOWED_EXTERNAL_HOSTS = new Set([
  'pagead2.googlesyndication.com',
  'googleads.g.doubleclick.net',
  'tpc.googlesyndication.com',
  'www.googletagmanager.com'
]);

const errors = [];
const adsTxt = fs.readFileSync('public/ads.txt', 'utf8');
if (!adsTxt.includes('pub-7598871729388798')) {
  errors.push('public/ads.txt missing pub-7598871729388798');
}

const htmlFiles = fs.readdirSync('public').filter((f) => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html').sort();
for (const f of htmlFiles) {
  const raw = fs.readFileSync(path.join('public', f), 'utf8');
  const is404 = f === '404.html';

  if (/class="ad-slot"/i.test(raw)) {
    errors.push(`${f}: contains empty .ad-slot placeholder`);
  }
  if (/(coming soon|under construction|lorem ipsum|\bTODO\b)/i.test(raw)) {
    errors.push(`${f}: contains placeholder text (coming soon / under construction / lorem ipsum / TODO)`);
  }

  // Check external script/iframe hosts
  const srcs = raw.match(/<(?:script|iframe)[^>]+src="https?:\/\/([^/"']+)/gi) || [];
  for (const tag of srcs) {
    const m = tag.match(/src="https?:\/\/([^/"']+)/i);
    if (m && !ALLOWED_EXTERNAL_HOSTS.has(m[1])) {
      errors.push(`${f}: disallowed external host ${m[1]}`);
    }
  }

  const hasAdsense = raw.includes('ca-pub-7598871729388798');
  if (!is404 && !hasAdsense) errors.push(`${f}: missing AdSense publisher ID`);
  if (is404 && hasAdsense) errors.push(`${f}: 404.html must not include AdSense`);
  if (!raw.includes('G-0C93Q0VBQP')) errors.push(`${f}: missing GA4 ID`);
  if (!raw.includes('google-site-verification')) errors.push(`${f}: missing google-site-verification`);
}

if (errors.length) {
  console.error('check-adsense-ready failed:');
  for (const e of errors) console.error('- ' + e);
  process.exit(1);
}

console.log(`check-adsense-ready: ${htmlFiles.length} HTML files passed.`);
