/* Local preview of out/ with the production headers and redirects:  npm run serve  ->  http://localhost:8080 */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { createRequire } from 'node:module';
const { SECURITY } = createRequire(import.meta.url)('../security/headers.js');
const ROOT = path.resolve('out'), PORT = Number(process.env.PORT) || 8080;
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const moved = Object.fromEntries((fs.existsSync(path.join(ROOT, '_redirects')) ? fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8') : '').split('\n').filter(Boolean).map(l => l.trim().split(/\s+/)));
http.createServer((req, res) => {
  for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v);
  let u; try { u = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  if (moved[u]) { res.writeHead(301, { Location: moved[u] }); return res.end(); }
  let f = path.normalize(path.join(ROOT, u));
  if (!f.startsWith(ROOT) || /\/\.(?!well-known)/.test(u)) { res.writeHead(404); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!u.endsWith('/')) { res.writeHead(301, { Location: u + '/' }); return res.end(); } f = path.join(f, 'index.html'); }
  const ok = fs.existsSync(f) && fs.statSync(f).isFile(), file = ok ? f : path.join(ROOT, '404.html'), type = T[path.extname(file)] || 'application/octet-stream';
  const gz = /text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '');
  res.writeHead(ok ? 200 : 404, { 'Content-Type': type, ...(gz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}) });
  const st = fs.createReadStream(file); (gz ? st.pipe(zlib.createGzip()) : st).pipe(res);
}).listen(PORT, () => console.log(`EPIC Dairy Academy (Next.js build): http://localhost:${PORT}`));
