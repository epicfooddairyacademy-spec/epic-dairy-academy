#!/usr/bin/env node
/* Local preview of the production build with the same security headers.
   node build.js && node serve.js   ->  http://localhost:8080  */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { SECURITY } = require('./security/headers.js');
const ROOT = path.join(__dirname, 'dist'), PORT = Number(process.env.PORT) || 8080;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const zlib = require('zlib');
http.createServer((req, res) => {
  for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v);
  let u;
  try { u = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end('Bad request'); }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  const file = path.normalize(path.join(ROOT, u));
  if (!file.startsWith(ROOT) || /\/\.(?!well-known)/.test(u)) { res.writeHead(404); return res.end(); }   // no path traversal, no dotfiles
  const moved = { '/ndc': '/nirvi-dairy-consultancy/', '/ndc/': '/nirvi-dairy-consultancy/', '/machinery': '/manufacturing/', '/machinery/': '/manufacturing/' };
  if (moved[u]) { res.writeHead(301, { Location: moved[u] }); return res.end(); }
  let f = file;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!u.endsWith('/')) { res.writeHead(301, { Location: u + '/' }); return res.end(); }
    f = path.join(f, 'index.html');
  }
  const send = (code, p) => {
    const type = TYPES[path.extname(p)] || 'application/octet-stream', gz = /text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '');
    res.writeHead(code, { 'Content-Type': type, ...(gz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}) });
    const st = fs.createReadStream(p); (gz ? st.pipe(zlib.createGzip()) : st).pipe(res);
  };
  if (fs.existsSync(f) && fs.statSync(f).isFile()) send(200, f); else send(404, path.join(ROOT, '404.html'));
}).listen(PORT, () => console.log(`EPIC Dairy Academy preview: http://localhost:${PORT}`));
