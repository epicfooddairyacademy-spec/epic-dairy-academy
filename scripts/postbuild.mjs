/* ==========================================================================
   Runs after `next build` (static export in out/):
   - security headers + caching for Netlify (_headers) and Apache/LiteSpeed (.htaccess)
   - redirects for addresses that moved (old plant setup pages, /ndc, /machinery)
   - /.well-known/security.txt
   - checks every internal link and image, and scans for secrets
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { SECURITY, CACHE } = require('../security/headers.js');

const OUT = path.resolve('out');
const SITE_URL = (process.env.SITE_URL || process.env.URL || '').replace(/\/+$/, '');
let failed = 0; const fail = m => { failed++; console.error('[postbuild] ERROR:', m); };

/* moved addresses */
const OLD_PLANTS = ['500-lpd', '1000-lpd', '2000-lpd', '5000-lpd', '10000-lpd', '15000-lpd', '20000-lpd', 'paneer-plant', 'ghee-plant', 'curd-plant', 'lassi-plant', 'ice-cream-plant', 'cheese-plant', 'chilling-centre'];
const PLANT_TO = { 'paneer-plant': 'product-paneer', 'ghee-plant': 'product-ghee', 'curd-plant': 'product-curd', 'lassi-plant': 'product-lassi', 'ice-cream-plant': 'product-ice-cream', 'cheese-plant': 'product-cheese' };
const MOVED = [['/ndc', '/nirvi-dairy-consultancy/'], ['/machinery', '/manufacturing/'], ['/plant-setup', '/manufacturing/'], ...OLD_PLANTS.map(id => ['/plant-' + id, '/' + (PLANT_TO[id] || 'manufacturing') + '/'])];
fs.writeFileSync(path.join(OUT, '_redirects'), MOVED.flatMap(([a, b]) => [`${a}  ${b}  301`, `${a}/  ${b}  301`]).join('\n') + '\n');

/* headers */
const sec = Object.entries(SECURITY);
fs.writeFileSync(path.join(OUT, '_headers'), '/*\n' + sec.map(([k, v]) => `  ${k}: ${v}`).join('\n') + '\n\n' + CACHE.map(c => `${c.path}\n  Cache-Control: ${c.value}`).join('\n\n') + '\n');
fs.writeFileSync(path.join(OUT, '.htaccess'), `# EPIC Dairy Academy – Apache / LiteSpeed (e.g. Hostinger)
Options -Indexes
ErrorDocument 404 /404.html
DirectoryIndex index.html
${MOVED.map(([a, b]) => `RedirectMatch 301 ^${a}/?$ ${b}`).join('\n')}

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json application/manifest+json application/xml image/svg+xml text/plain text/x-component
</IfModule>
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest
<IfModule mod_headers.c>
${sec.map(([k, v]) => `  Header always set ${k} "${v}"`).join('\n')}
  <FilesMatch "\\.(jpg|jpeg|png|webp|ico|svg)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
<IfModule mod_headers.c>
  <If "%{REQUEST_URI} =~ m#^/_next/static/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
</IfModule>
<FilesMatch "^\\.(?!well-known)|\\.(env|ini|log|sh|bak|sql)$">
  Require all denied
</FilesMatch>
`);
fs.mkdirSync(path.join(OUT, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.well-known', 'security.txt'), `Contact: mailto:epicfooddairyacademy@gmail.com\nExpires: ${new Date(Date.now() + 365 * 864e5).toISOString()}\nPreferred-Languages: en\n${SITE_URL ? `Canonical: ${SITE_URL}/.well-known/security.txt\n` : ''}`);

/* checks */
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(OUT);
const exists = u => { u = decodeURIComponent(u.split(/[?#]/)[0]); const p = path.join(OUT, u.replace(/^\//, '')); return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html'))); };
let refs = 0;
for (const f of files.filter(f => f.endsWith('.html'))) {
  const h = fs.readFileSync(f, 'utf8');
  const list = [...h.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(m => m[1]).concat([...h.matchAll(/srcSet="([^"]+)"|srcset="([^"]+)"/g)].flatMap(m => (m[1] || m[2]).split(',').map(s => s.trim().split(/\s+/)[0])));
  for (const r of list) { if (/^(https?:|mailto:|tel:|data:|#)/.test(r)) continue; refs++; if (r.startsWith('/') && !exists(r)) fail(`${path.relative(OUT, f)} → broken reference ${r}`); }
  if ((h.match(/<h1[\s>]/g) || []).length !== 1 && !/404/.test(f) && !/_not-found/.test(f)) fail(`${path.relative(OUT, f)}: expected exactly one <h1>`);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(h)) fail(`${path.relative(OUT, f)}: image without alt text`);
}
/* secrets: real key formats anywhere in the build; broader words in our own source code */
const KEYS = /(BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|sk_live_[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{36}|xox[bp]-[0-9A-Za-z-]{20,})/;
for (const f of files.filter(f => /\.(html|js|css|json|txt|xml|webmanifest)$/.test(f))) { const m = fs.readFileSync(f, 'utf8').match(KEYS); if (m) fail(`possible secret key in ${path.relative(OUT, f)}`); }
const WORDS = /(api[_-]?key|secret[_-]?key|client[_-]?secret|passw(or)?d\s*[:=]\s*['"][^'"]+['"]|private[_-]?key)/i;
for (const f of ['app', 'components', 'lib'].flatMap(d => walk(path.resolve(d))).filter(f => /\.(tsx?|jsx?|css)$/.test(f))) { const m = fs.readFileSync(f, 'utf8').match(WORDS); if (m) fail(`possible secret "${m[0]}" in ${path.relative('.', f)}`); }
if (!SITE_URL) console.log('[postbuild] NOTE: SITE_URL is not set – canonical URLs, sitemap entries and absolute share images are left out. Netlify sets URL automatically.');
console.log(`[postbuild] ${files.filter(f => f.endsWith('.html')).length} HTML files, ${refs} internal references checked${failed ? `, ${failed} problem(s)` : ', all OK'}`);
process.exit(failed ? 1 : 0);
