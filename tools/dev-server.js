/* dev-server.js — Zero-dependency local preview server mimicking Vercel cleanUrls, 404, and redirects */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORT = 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
};

let redirects = [];
try {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  redirects = vercel.redirects || [];
} catch (_) {}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/sip' || urlPath === '/sip.html') {
    res.writeHead(301, { Location: '/' });
    res.end();
    return;
  }

  if (urlPath.endsWith('.html') && urlPath !== '/404.html') {
    const clean = urlPath.slice(0, -5) || '/';
    res.writeHead(308, { Location: clean });
    res.end();
    process.stdout.write(`308 ${urlPath} -> ${clean}\n`);
    return;
  }

  for (const r of redirects) {
    if (r.source === urlPath && r.destination && !r.has) {
      const code = r.statusCode || (r.permanent ? 308 : 307);
      res.writeHead(code, { Location: r.destination });
      res.end();
      process.stdout.write(`${code} ${urlPath} -> ${r.destination}\n`);
      return;
    }
  }

  let filePath = path.join(PUBLIC_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const htmlCandidate = filePath + '.html';
    if (fs.existsSync(htmlCandidate)) filePath = htmlCandidate;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
    process.stdout.write(`200 ${urlPath}\n`);
    return;
  }

  const notFound = path.join(PUBLIC_DIR, '404.html');
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  if (fs.existsSync(notFound)) fs.createReadStream(notFound).pipe(res);
  else res.end('404 Not Found');
  process.stdout.write(`404 ${urlPath}\n`);
});

server.listen(PORT, () => {
  process.stdout.write(`Calculatorship dev server running at http://localhost:${PORT}\n`);
});
