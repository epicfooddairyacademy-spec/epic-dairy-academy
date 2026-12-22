#!/usr/bin/env node
/* ==========================================================================
   EPIC DAIRY ACADEMY – production build (Node 18+, no dependencies)
   node build.js            -> dist/
   SITE_URL=https://www.example.com node build.js   (Netlify sets URL itself)

   - Pre-renders every page to its own URL (/product-paneer/ …) so search
     engines and visitors without JavaScript get the full content.
   - Writes sitemap.xml, robots.txt, 404.html, .well-known/security.txt
   - Writes security headers for Netlify (_headers) and Apache (.htaccess).
   - Fails if any internal link or file reference is broken.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SECURITY, CACHE } = require('./security/headers.js');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const SITE_URL = (process.env.SITE_URL || process.env.URL || '').replace(/\/+$/, '');
const COPY = ['css', 'js', 'images', 'fonts', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', 'site.webmanifest'];
const SKIP = /(?<!LICENSE-\w+)\.(txt|md)$|logo-original\.webp$/;   // working files that are not served

const log = (...a) => console.log('[build]', ...a);
const fail = msg => { console.error('[build] ERROR:', msg); process.exitCode = 1; };
const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* 1. clean output and copy static files */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const copy = (src, dst) => {
  const st = fs.statSync(src);
  if (st.isDirectory()) { fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src)) copy(path.join(src, f), path.join(dst, f)); }
  else if (!SKIP.test(src)) fs.copyFileSync(src, dst);
};
for (const f of COPY) copy(path.join(ROOT, f), path.join(OUT, f));

/* 2. load the site's own data and page code (same files the browser uses) */
const ctx = { console, EDA_MODE: 'path' };
vm.createContext(ctx);
for (const f of ['config.js', 'data-products.js', 'data-machines.js', 'data-plants.js', 'data-learn.js', 'app.js']) {
  let code = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
  if (f !== 'app.js') code = code.replace(/^const (\w+) =/gm, 'var $1 =');   // share top-level data between scripts
  vm.runInContext(code, ctx, { filename: f });
}
const { render, ROUTES } = ctx.EDA;

/* 3. page template */
const ROUTE_NAMES = new Set(ROUTES());
const pathFor = r => (r === 'home' ? '/' : '/' + r + '/');
let tpl = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
  .replace('<html lang="en">', '<html lang="en" data-mode="path">')
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">')
  .replace(/<meta name="claude:search"[^>]*>\n?/, '')
  .replace(/href="#([a-z][a-z0-9-]*)"/g, (m, r) => ROUTE_NAMES.has(r) ? `href="${pathFor(r)}"` : m)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '')
  .replace('<meta property="og:type" content="website">', '<meta property="og:type" content="website">\n<meta property="og:locale" content="en_IN">\n<meta name="robots" content="index, follow, max-image-preview:large">');
const abs = u => (SITE_URL || '') + (u.startsWith('/') ? u : '/' + u);
/* resolve the '@…' placeholders used in app.js structured data */
const ldFor = (r, p) => {
  const fix = v => typeof v === 'string' && v.startsWith('@') && !v.startsWith('@type') ? (
      v === '@img' ? abs(p.image) : v === '@logo' ? abs('images/brand/logo.png') : v === '@ndclogo' ? abs('images/ndc/ndc-logo-320.png') : v === '@self' ? abs(pathFor(r)) :
      v === '@home' ? abs('/') : ROUTE_NAMES.has(v.slice(1)) ? abs(pathFor(v.slice(1))) : v)
    : Array.isArray(v) ? v.map(fix) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === '@id' ? abs('/') + x : fix(x)])) : v;
  const graph = (p.ld || []).map(fix);
  if (r === 'home' && graph[0]) Object.assign(graph[0], { url: abs('/'), logo: abs('images/brand/logo.png'), image: abs('images/brand/og-image.jpg') });
  return graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>\n` : '';
};
if (!/<main id="app" tabindex="-1">[\s\S]*?<\/main>/.test(tpl)) throw new Error('index.html: <main id="app"> not found');

const page = (r, p, { noindex = false } = {}) => {
  let h = tpl
    .replace(/<main id="app" tabindex="-1">[\s\S]*?<\/main>/, () => `<main id="app" tabindex="-1" data-route="${escAttr(p.route)}">${p.html}</main>`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escAttr(p.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${escAttr(p.desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${escAttr(p.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${escAttr(p.desc)}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, () => `<meta property="og:image" content="${escAttr(abs(p.image || 'images/brand/og-image.jpg'))}">\n<meta property="og:image:alt" content="${escAttr(p.title.split(' | ')[0])}">`)
    .replace('</head>', () => (noindex ? '' : ldFor(r, p)) + '</head>');
  if (p.nav) h = h.replace(new RegExp(`(<a href="[^"]*" data-r="${p.nav}")>`), '$1 aria-current="page">');
  const extra = noindex ? '<meta name="robots" content="noindex">' :
    SITE_URL ? `<link rel="canonical" href="${SITE_URL}${pathFor(r)}">\n<meta property="og:url" content="${SITE_URL}${pathFor(r)}">` : '';
  if (noindex) h = h.replace(/<meta name="robots" content="[^"]*">\n?/, '');
  return h.replace('<meta name="theme-color"', `${extra}\n<meta name="theme-color"`);
};

/* 4. pre-render every page */
const routes = ROUTES();
for (const r of routes) {
  const p = render(r);
  if (!p.found) { fail(`route "${r}" did not render`); continue; }
  const file = r === 'home' ? path.join(OUT, 'index.html') : path.join(OUT, r, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(r, p));
}
fs.writeFileSync(path.join(OUT, '404.html'), page('404', render('page-not-found'), { noindex: true }));
log(`${routes.length} pages + 404.html`);

/* 5. sitemap, robots, security.txt */
const today = new Date();
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
if (SITE_URL) {
  const pri = r => r === 'home' ? '1.0' : /^(product-|products|courses|manufacturing)/.test(r) ? '0.8' : '0.6';
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    routes.filter(r => r !== 'credits').map(r => { const p = render(r);
      return `  <url><loc>${SITE_URL}${pathFor(r)}</loc><lastmod>${ymd(today)}</lastmod><priority>${pri(r)}</priority>${p.image ? `<image:image><image:loc>${abs(p.image)}</image:loc></image:image>` : ''}</url>`; }).join('\n') + '\n</urlset>\n');
} else log('WARNING: SITE_URL is not set – sitemap.xml, canonical URLs and absolute og:image were skipped. Set SITE_URL (Netlify sets URL automatically).');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n${SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
const expires = new Date(today.getTime() + 365 * 864e5).toISOString();
fs.mkdirSync(path.join(OUT, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.well-known', 'security.txt'), `Contact: mailto:epicfooddairyacademy@gmail.com\nExpires: ${expires}\nPreferred-Languages: en\n${SITE_URL ? `Canonical: ${SITE_URL}/.well-known/security.txt\n` : ''}`);

/* old addresses that moved */
const MOVED = [['/ndc', '/nirvi-dairy-consultancy/'], ['/ndc/', '/nirvi-dairy-consultancy/'], ['/machinery', '/manufacturing/'], ['/machinery/', '/manufacturing/']];
fs.writeFileSync(path.join(OUT, '_redirects'), MOVED.map(([a, b]) => `${a}  ${b}  301`).join('\n') + '\n');

/* 6. security headers for Netlify and Apache/LiteSpeed */
const sec = Object.entries(SECURITY);
fs.writeFileSync(path.join(OUT, '_headers'),
  '/*\n' + sec.map(([k, v]) => `  ${k}: ${v}`).join('\n') + '\n\n' + CACHE.map(c => `${c.path}\n  Cache-Control: ${c.value}`).join('\n\n') + '\n');
fs.writeFileSync(path.join(OUT, '.htaccess'), `# EPIC Dairy Academy – Apache / LiteSpeed (e.g. Hostinger) configuration
Options -Indexes
ErrorDocument 404 /404.html
DirectoryIndex index.html
RedirectMatch 301 ^/ndc/?$ /nirvi-dairy-consultancy/
RedirectMatch 301 ^/machinery/?$ /manufacturing/

<IfModule mod_rewrite.c>
  RewriteEngine On
  # force HTTPS
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json application/manifest+json application/xml image/svg+xml text/plain
</IfModule>
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest

<IfModule mod_headers.c>
${sec.map(([k, v]) => `  Header always set ${k} "${v}"`).join('\n')}
  <FilesMatch "\\.woff2$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(jpg|jpeg|png|webp|ico|svg)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.(css|js)$">
    Header set Cache-Control "public, max-age=86400, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>

# never serve hidden or configuration files
<FilesMatch "^\\.(?!well-known)|\\.(env|ini|log|sh|bak|sql)$|^(package(-lock)?\\.json|build\\.js|serve\\.js|netlify\\.toml)$">
  Require all denied
</FilesMatch>
`);

/* 7. verify every internal link and file reference */
let checked = 0;
const exists = u => {
  u = decodeURIComponent(u.split(/[?#]/)[0]);
  if (!u || u === '/') return fs.existsSync(path.join(OUT, 'index.html'));
  const p = path.join(OUT, u.replace(/^\//, ''));
  return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html')));
};
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
for (const f of walk(OUT)) {
  const h = fs.readFileSync(f, 'utf8');
  const refs = [...h.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(m => m[1])
    .concat([...h.matchAll(/srcset="([^"]+)"/g)].flatMap(m => m[1].split(',').map(s => s.trim().split(/\s+/)[0])));
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(ref) || ref === '/') { if (ref === '/') checked++; continue; }
    checked++;
    if (!exists(ref.startsWith('/') ? ref : '/' + ref)) fail(`${path.relative(OUT, f)} → broken reference "${ref}"`);
  }
  if (/\son[a-z]+="/i.test(h)) fail(`${path.relative(OUT, f)} contains an inline event handler (blocked by the Content-Security-Policy)`);
}
log(`checked ${checked} internal references`);

/* 8. SEO checks: unique titles and descriptions, sensible lengths, one H1, no skipped heading levels, alt text */
const seen = { title: new Map(), desc: new Map() }; let seoWarn = 0;
const warn = m => { seoWarn++; console.log('[build] SEO warning:', m); };
for (const r of routes) {
  const p = render(r), h = p.html;
  for (const [k, v, max] of [['title', p.title, 75], ['desc', p.desc, 165]]) {
    if (seen[k].has(v)) fail(`duplicate ${k} on "${r}" and "${seen[k].get(v)}"`); seen[k].set(v, r);
    if (v.length > max) warn(`${k} of "${r}" is ${v.length} characters`);
  }
  const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) fail(`"${r}" has ${h1} <h1> headings`);
  let last = 1; for (const m of h.matchAll(/<h([1-6])[\s>]/g)) { const n = +m[1]; if (n > last + 1) { warn(`"${r}" jumps from h${last} to h${n}`); break; } last = n; }
  const noAlt = (h.match(/<img(?![^>]*\balt=")[^>]*>/g) || []).length; if (noAlt) fail(`"${r}" has ${noAlt} image(s) without alt text`);
  try { for (const m of page(r, p).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]); } catch (e) { fail(`"${r}" structured data is not valid JSON`); }
}
log(`SEO checks done (${seoWarn} warning${seoWarn === 1 ? '' : 's'})`);

/* 9. no secrets in the published files */
const SECRET = /(api[_-]?key|secret|passw(or)?d|private[_-]?key|BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35})/i;
const all = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of all(OUT).filter(f => /\.(html|js|css|json|txt|webmanifest|xml)$|_headers$/.test(f))) {
  const m = fs.readFileSync(f, 'utf8').match(SECRET);
  if (m) fail(`possible secret "${m[0]}" in ${path.relative(OUT, f)}`);
}

log(process.exitCode ? 'FAILED' : `done → ${path.relative(ROOT, OUT)}/ ${SITE_URL ? '(' + SITE_URL + ')' : ''}`);
