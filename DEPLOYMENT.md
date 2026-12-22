# EPIC Dairy Academy – Deployment Guide

The website is static. `node build.js` creates the finished site in `dist/`: 73 pre-built pages, a 404 page, sitemap, robots.txt, security headers and all images. Node.js 18 or newer is enough; no `npm install` is needed to build.

## Option A – Netlify (recommended)

1. Put this folder in a Git repository (GitHub). `.gitignore` already excludes `dist/` and `.env`.
2. In Netlify, choose **Add new site → Import an existing project**, then pick the repository.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `node build.js`
   - Publish directory: `dist`
4. **Environment variables:** none are required. Netlify passes its `URL` (your primary domain) to the build. To set it yourself, add `SITE_URL = https://www.your-domain.com` under Site configuration → Environment variables.
5. Deploy. Security headers and caching come from `dist/_headers`. Unknown URLs show `dist/404.html`.
6. Every page has its own URL, for example `/product-paneer/`. A direct visit or browser refresh on any page works, so no SPA redirect is needed. Old links like `/#product-paneer` are redirected to the new URL.

**Manual upload instead of Git:** run `SITE_URL=https://www.your-domain.com node build.js`, then drag the `dist` folder onto Netlify's deploy page.

## Option B – Hostinger or any Apache/LiteSpeed host

1. Run `SITE_URL=https://www.your-domain.com node build.js`.
2. Upload the **contents** of `dist/` into `public_html/`. Include the hidden files `.htaccess` and `.well-known/`; turn on "show hidden files" in the file manager.
3. `.htaccess` sets the security headers, forces HTTPS, shows the 404 page and blocks hidden or config files.

## Environment variable checklist

| Variable | Required | Value | Notes |
|---|---|---|---|
| `SITE_URL` | Recommended | `https://www.your-domain.com` | Used for canonical URLs, sitemap.xml and robots.txt. Netlify fills it in from `URL`. |
| *(secrets)* | **None** | – | The site uses no API keys or passwords. Never put secrets in `js/` or `index.html`. |

## Domain setup

1. Netlify → **Domain management → Add a domain**, then enter your domain.
2. At your registrar:
   - Either point the nameservers to Netlify DNS,
   - Or add the records Netlify shows: an `A` record for the apex domain pointing to Netlify's load balancer IP, and a `CNAME` for `www` pointing to `<your-site>.netlify.app`.
3. Choose `www` or the bare domain as primary; the other redirects to it.
4. Redeploy once after the domain is primary, so `URL` and `SITE_URL` (canonical links and sitemap) use the real domain.

## HTTPS verification checklist

- [ ] Netlify → Domain management → HTTPS shows the certificate as **active** (Let's Encrypt, automatic).
- [ ] `http://your-domain.com` redirects to `https://…`.
- [ ] The browser shows the padlock and no mixed-content warnings.
- [ ] securityheaders.com shows Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy.
- [ ] `https://your-domain.com/sitemap.xml` and `/robots.txt` load and use the real domain.
- [ ] Submit the sitemap in Google Search Console.

## Before every deployment

```bash
node build.js                         # fails if a link, image or inline handler is broken, or a secret is found
npm i -D playwright && node tests/site-check.js   # optional full browser test of the build
node serve.js                         # preview at http://localhost:8080 with the production headers
```

## After going live – manual checks

- [ ] Logo, Mr. Sanjay Patel's photo and the product photos load.
- [ ] The floating WhatsApp button and every "Enquire" button open WhatsApp to +91 9328868261.
- [ ] The contact form opens WhatsApp with the filled-in message.
- [ ] "Visit Official NDC Website" opens https://nirvidairyconsultantncy.com in a new tab.
- [ ] The call button dials, the email link opens mail, and Instagram opens.
- [ ] The site has been checked on a phone, a tablet and a computer.
