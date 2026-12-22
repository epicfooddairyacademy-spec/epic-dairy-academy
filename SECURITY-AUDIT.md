# EPIC Dairy Academy – Security Audit Report

**Scope:** the complete website source in this folder: `index.html`, `css/`, `js/`, `images/`, `build.js`, `serve.js`, `security/`, `netlify.toml`, `package.json`.
**Date:** December 2026.
**Method:** code review, automated secret scan, production build checks, and browser tests against the production build with all security headers enabled (`tests/site-check.js`).

> No website can be guaranteed to be 100% secure. This report lists what was checked, what was fixed, what does not apply, and what the owner must still do. The live deployment has **not** been tested yet; repeat the checks in section 6 after going live.

## 1. Architecture – what can be attacked

| Item | Finding |
|---|---|
| Type of site | Static website: HTML, CSS, JavaScript and images. Each page is pre-built to its own URL by `build.js`. |
| Server code / API routes | **None.** No backend, no API, no serverless functions. |
| Database | **None.** No SQL and no Firebase/Firestore, so SQL injection and database rules do not apply. |
| Logins, sessions, admin panel | **None.** No user accounts and no admin area. The content is edited in the source files and redeployed, so there is no admin login to attack. |
| File uploads | **None.** The site accepts no files. |
| Forms | One contact form. It sends nothing to any server: after validation it opens WhatsApp with the message pre-filled. |
| Third-party code | **None.** No npm runtime dependencies, no analytics, no external scripts or fonts. The fonts (Inter and Outfit, SIL Open Font License) are hosted on the site itself. |

This design removes most common attack routes (injection, stolen sessions, insecure APIs, open databases, malicious uploads). Following the rule "do not add unnecessary security features", no admin panel, database or login was added.

## 2. Findings and fixes

| # | Area | Finding | Status |
|---|---|---|---|
| 1 | Secrets | Scanned all source files for API keys, passwords, tokens, private keys, Firebase and AWS/Google key patterns. **None found.** `build.js` repeats this scan on every build and fails if one appears. | ✅ Verified |
| 2 | Secrets | No `.gitignore` existed. Added one that excludes `.env`, `.env.*`, `dist/` and `node_modules/`. Added `.env.example` with placeholders only (the site needs no secrets). | ✅ Fixed |
| 3 | XSS | Every value written into the page goes through an HTML-escaping function (`esc()`). No untrusted HTML is rendered anywhere. | ✅ Verified |
| 4 | XSS – form | Form input is used only as text: control characters are removed, length is capped (name 80, email 120, message 1000), and the text is HTML-escaped when shown. Test: typing `<script>` into the form does not run it. | ✅ Fixed and tested |
| 5 | XSS – URL | The page address is only used to look up known page names. Unknown names show the 404 page; the address itself is never written into the page. | ✅ Verified |
| 6 | Inline scripts | Removed the inline `<script>` from `index.html` and every inline `onerror`/`onload` handler, so the strict Content-Security-Policy below can block injected scripts. `build.js` fails if an inline handler returns. | ✅ Fixed |
| 7 | Security headers | None were set before. Now set from one file, `security/headers.js`, written to Netlify `_headers` and Apache `.htaccess`. | ✅ Fixed and tested |
| 8 | External links | Every `target="_blank"` link has `rel="noopener"` (the NDC website link also has `noreferrer`). WhatsApp windows opened by script have `opener` cleared. | ✅ Fixed |
| 9 | Clickjacking | `X-Frame-Options: DENY` and `frame-ancestors 'none'` stop other sites from framing this site. | ✅ Fixed |
| 10 | Path traversal (local server) | `serve.js` rejects `..` paths and hidden files and allows only GET/HEAD. It is for local testing only, not for production. | ✅ Fixed |
| 11 | Hidden files on Apache | `.htaccess` denies `.env`, dotfiles (except `.well-known`), build scripts and config files, and turns off directory listings. | ✅ Fixed |
| 12 | Vulnerable packages | No runtime dependencies. The only development tool is Playwright, used for tests and never shipped to visitors. | ✅ Nothing to patch |
| 13 | Security contact | Added `/.well-known/security.txt` with the official email (renewed on every build). | ✅ Added |
| 14 | `'unsafe-inline'` for styles | Kept because the pages use `style=""` attributes. This allows inline CSS only, not scripts; the risk is low. | ⚠️ Accepted |
| 15 | Google Fonts | Fonts were loaded from Google. They are now hosted on the site, so the website loads nothing from other servers. | ✅ Fixed |

## 3. Security headers (tested)

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
  font-src 'self'; img-src 'self' data:; connect-src 'self'; manifest-src 'self';
  object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()
Cross-Origin-Opener-Policy: same-origin
```

With these headers enabled, the tests found **no console or CSP errors on any of the 73 pages**. Images, fonts, WhatsApp, call, email, Instagram, Google Maps and the NDC website link all still work.

## 4. Items that do not apply

The following items were requested but do not apply, because the site has no such part:
- Firebase / Firestore / Storage rules
- SQL injection
- Authentication and sessions
- Role-based access and admin panel
- CSRF (no state-changing requests)
- Rate limiting and CORS (no API)
- File-upload validation

**If you add any of these later** (for example an online admission form that stores data, or an admin panel):
- Keep secrets in hosting environment variables only, never in `js/`.
- Use server-side validation and parameterised queries.
- Use deny-by-default database rules.
- Use proper authentication: not hidden URLs. Hash passwords and use role checks.
- Rate-limit sensitive endpoints.

## 5. Owner actions (outside the code)

1. **Hosting and domain accounts:** turn on two-factor authentication for Netlify/Hostinger, GitHub, the domain registrar and the academy Gmail account.
2. **Domain:** turn on the registrar lock (transfer lock). Keep the registrar's contact email current.
3. **HTTPS:** after connecting the domain, confirm the certificate is active and HTTP redirects to HTTPS.
4. **HSTS preload (optional):** only after HTTPS has run on every subdomain for a while. Then add `; preload` to `Strict-Transport-Security` and submit to hstspreload.org.
5. **Access:** share hosting access with named accounts, not one shared password.

## 6. Re-test after deployment

- **Security headers:** check them at securityheaders.com (expected grade A).
- **HTTPS:** run ssllabs.com/ssltest (expected grade A).
- **Site checks:** open the site on a phone and check that the WhatsApp button, the contact form, the NDC website button and the call link all work.
- **Automated checks:** run `node tests/site-check.js` against the build before each deployment.
