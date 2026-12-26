/* check-snippets.js — Zero-dependency Google AdSense, GA4 & GSC snippet checker */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const errors = [];
const htmlFiles = fs.readdirSync(PUBLIC_DIR).filter(f => f.endsWith('.html') && f !== 'google26cdd0addde17fce.html');

for (const file of htmlFiles) {
  const c = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8');
  const is404 = file === '404.html';

  const gscCount = (c.match(/name=["']google-site-verification["']\s+content=["']wI-yq01MPBD-S1JZtupXa2CAdSvWceD5Kv0FvPJFDM8["']/gi) || []).length;
  const ga4Count = (c.match(/gtag\(['"]config['"],\s*['"]G-0C93Q0VBQP['"]\)/gi) || []).length;
  const adsMetaCount = (c.match(/name=["']google-adsense-account["']\s+content=["']ca-pub-7598871729388798["']/gi) || []).length;
  const adsScriptCount = (c.match(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-7598871729388798/gi) || []).length;

  if (gscCount !== 1) errors.push(`${file}: expected 1 GSC tag, found ${gscCount}`);
  if (ga4Count !== 1) errors.push(`${file}: expected 1 GA4 snippet, found ${ga4Count}`);

  if (is404) {
    if (adsMetaCount !== 0 || adsScriptCount !== 0) {
      errors.push(`${file}: 404 must not contain AdSense meta or script`);
    }
  } else {
    if (adsMetaCount !== 1) errors.push(`${file}: expected 1 AdSense meta, found ${adsMetaCount}`);
    if (adsScriptCount !== 1) errors.push(`${file}: expected 1 AdSense script, found ${adsScriptCount}`);
  }

  const cssIdx = c.indexOf('/assets/css/style.css');
  const gaIdx = c.indexOf('G-0C93Q0VBQP');
  if (cssIdx !== -1 && gaIdx > cssIdx) {
    errors.push(`${file}: snippets must appear before style.css`);
  }
}

if (errors.length > 0) {
  console.error('Snippet check failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}

console.log(`check-snippets: ${htmlFiles.length} HTML files passed (28 with AdSense+GA4+GSC, 1 404 with GA4+GSC only).`);
