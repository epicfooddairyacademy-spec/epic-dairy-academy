/* ==========================================================================
   Security headers – single source of truth.
   scripts/postbuild.mjs writes them into out/_headers (Netlify) and out/.htaccess
   (Apache / LiteSpeed, e.g. Hostinger); scripts/serve.mjs uses them for local tests.
   The site loads only its own files – no third-party scripts, fonts or trackers. Links to WhatsApp,
   Instagram, Google Maps and the NDC website are normal navigations, which
   these headers do not block.
   ========================================================================== */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",                   // Next.js adds small inline scripts to every page (no third-party scripts)
  "style-src 'self' 'unsafe-inline'",                    // inline style attributes only, no scripts
  "font-src 'self'",                                     // fonts are hosted on the site itself
  "img-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests"
].join('; ');

const SECURITY = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

/* Caching: pages always revalidate; files keep for a while (names are not hashed). */
const CACHE = [
  { path: '/images/*', value: 'public, max-age=2592000' },             // 30 days
  { path: '/fonts/*', value: 'public, max-age=31536000, immutable' },  // 1 year (font files never change)
    { path: '/_next/static/*', value: 'public, max-age=31536000, immutable' },   // hashed file names
  { path: '/*.html', value: 'public, max-age=0, must-revalidate' },
  { path: '/', value: 'public, max-age=0, must-revalidate' }
];

module.exports = { SECURITY, CACHE, CSP };
