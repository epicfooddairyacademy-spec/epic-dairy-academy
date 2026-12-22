# EPIC Dairy Academy – Security Audit Report

**Scope:** the complete Next.js + Tailwind CSS source in this folder: `app/`, `components/`, `lib/`, `public/`, `scripts/`, `security/`, `next.config.ts`, `netlify.toml`, `package.json`, `package-lock.json`.
**Date:** December 2026.
**Method:** code review, automated secret scan, production build checks, and `npm audit`, ESLint.

> No website can be guaranteed to be 100% secure. This report lists what was checked, what was fixed, what does not apply, and what the owner must still do. The live deployment has **not** been tested yet; repeat the checks in section 6 after going live.

## 1. Architecture – what can be attacked

| Item | Finding |
|---|---|
| Type of site | Next.js static export: every page is pre-built to HTML in `out/` at build time (`output: 'export'`). Nothing runs on a server. |
| Server code / API routes | **None.** No backend, API, Server Actions, middleware or serverless functions (`search-index.json` is a static file made at build time). |
| Database | **None.** No SQL and no Firebase/Firestore, so SQL injection and database rules do not apply. |
| Logins, sessions, admin panel | **None.** No user accounts and no admin area. The content is edited in the source files and redeployed, so there is no admin login to attack. |
| File uploads | **None.** The site accepts no files. |
| Forms | One contact form. It sends nothing to any server: after validation it opens WhatsApp with the message pre-filled. |
| Third-party code | Next.js and React only (shipped as hashed static files). No analytics, no external scripts or fonts. All fonts (SIL Open Font License) are hosted on the site itself. |

This design removes most common attack routes (injection, stolen sessions, insecure APIs, open databases, malicious uploads). Following the rule "do not add unnecessary security features", no admin panel, database or login was added.

## 2. Findings and fixes

| # | Area | Finding | Status |
|---|---|---|---|
| 1 | Secrets | Scanned all source files and the build for API keys, passwords, tokens, private keys, Firebase and AWS/Google key patterns. **None found.** `scripts/postbuild.mjs` repeats this scan on every build and fails if one appears. | ✅ Verified |
| 2 | Secrets | `.gitignore` excludes `.env*` (except `.env.example`), `out/`, `.next/` and `node_modules/`. `.env.example` has placeholders only (the site needs no secrets). | ✅ Verified |
| 3 | XSS | React escapes every value it shows. `dangerouslySetInnerHTML` is used only for fixed icon SVGs and JSON-LD (escaped so it cannot close the script tag) – never for user input. | ✅ Verified |
| 4 | XSS – form | Form input is used only as text: control characters are removed, length is capped (name 80, email 120, message 1000), and React escapes it when shown. Test: typing `<script>` into the form does not run it. | ✅ Fixed and tested |
| 5 | XSS – URL | Only pre-built addresses exist (`dynamicParams = false`); unknown addresses get the 404 page. Old `/#…` links are matched against a fixed pattern before forwarding. | ✅ Verified |
| 6 | Inline scripts | Next.js puts small inline scripts in every page (page data for React). The CSP therefore allows `'unsafe-inline'` for scripts, while still blocking scripts from any other website. See item 16. | ⚠️ Accepted |
| 7 | Security headers | None were set before. Now set from one file, `security/headers.js`, written to Netlify `_headers` and Apache `.htaccess`. | ✅ Fixed and tested |
| 8 | External links | Every `target="_blank"` link has `rel="noopener"` (the NDC website link also has `noreferrer`). WhatsApp windows opened by script have `opener` cleared. | ✅ Fixed |
| 9 | Clickjacking | `X-Frame-Options: DENY` and `frame-ancestors 'none'` stop other sites from framing this site. | ✅ Fixed |
| 10 | Path traversal (local server) | `scripts/serve.mjs` rejects `..` paths and hidden files and allows only GET/HEAD. It is for local testing only, not for production. | ✅ Fixed |
| 11 | Hidden files on Apache | `.htaccess` denies `.env`, dotfiles (except `.well-known`), build scripts and config files, and turns off directory listings. | ✅ Fixed |
| 12 | Vulnerable packages | `npm audit` (December 2026): **0 vulnerabilities**. Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.3 – current versions. Run `npm audit` before each release. | ✅ Verified |
| 13 | Security contact | Added `/.well-known/security.txt` with the official email (renewed on every build). | ✅ Added |
| 14 | `'unsafe-inline'` for styles | Kept because the pages use `style=""` attributes. This allows inline CSS only, not scripts; the risk is low. | ⚠️ Accepted |
| 15 | Google Fonts | Fonts are hosted on the site with `next/font/local`, so the website loads nothing from other servers. | ✅ Verified |
| 16 | Stricter CSP (optional) | A nonce-based CSP would remove `'unsafe-inline'` for scripts, but Next.js nonces need a server for every request, which a static site does not have. Because the site shows no user content and has no login or data to steal, the remaining risk is low. | ⚠️ Accepted |

## 3. Security headers (tested)

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
  font-src 'self'; img-src 'self' data:; connect-src 'self'; manifest-src 'self';
  object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()
Cross-Origin-Opener-Policy: same-origin
```

With these headers enabled, the tests found **no console or CSP errors on any of the 58 pages**. Images, fonts, WhatsApp, call, email, Instagram, Google Maps and the NDC website link all still work.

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
- Keep secrets in hosting environment variables only, never in `app/`, `components/`, `lib/` or any `NEXT_PUBLIC_` variable (those are sent to visitors).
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
- **Automated checks:** run `npm run build` before each deployment; it fails on any broken link, image or heading, or a leaked secret.
