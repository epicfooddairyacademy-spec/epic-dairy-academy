# Deployment – EPIC Dairy Academy (Next.js static export)

The build is a static website in `out/`. No server, database or secret is needed.

## Before deploying

1. `npm install`
2. `SITE_URL=https://your-domain npm run build` – set your real domain (without a trailing slash). It is needed for canonical links, the sitemap and share images. On Netlify you can leave it out: Netlify's own URL is used.

## Option A – Netlify (recommended)

`netlify.toml` is ready: build command `npm run build`, publish folder `out`, Node 22.

1. Put the project in a Git repository (GitHub) and choose **Add new site → Import an existing project** in Netlify, or drag the `out/` folder into Netlify Drop.
2. Netlify uses `out/_headers` (security headers, caching), `out/_redirects` (moved addresses) and `out/404.html` automatically.
3. **Domain:** Site configuration → Domain management → Add a domain. Follow Netlify's DNS steps. HTTPS is issued automatically.

## Option B – Hostinger (or any Apache / LiteSpeed host)

1. Build with your domain: `SITE_URL=https://your-domain npm run build`.
2. Upload **the contents of `out/`**, including the hidden files `.htaccess` and `.well-known/`, into `public_html/`. Use the File Manager's upload, or the Hostinger CLI: `hostinger up out --domain your-domain`.
3. `.htaccess` sets the security headers, caching, HTTPS redirect, the 404 page and the redirects for moved addresses.
4. In hPanel, connect the domain and install the free SSL certificate.

Do **not** deploy it as a Node.js app – it is a static site.

## Environment variables

| Name | Needed | Purpose |
|---|---|---|
| `SITE_URL` | Yes, except on Netlify | Live address, e.g. `https://www.example.com` |

There are no secret keys. Never put passwords or API keys in this project (see `.env.example`).

## Checklist after going live

- [ ] `https://your-domain` opens with a padlock; `http://` redirects to `https://`
- [ ] Home, a product page (e.g. `/product-paneer/`) and the NDC page open directly, and refresh works
- [ ] `/no-such-page/` shows the 404 page
- [ ] `/ndc/` redirects to `/nirvi-dairy-consultancy/`
- [ ] WhatsApp button, contact form, call link, email and Instagram work on a phone
- [ ] "Visit Official NDC Website" opens the NDC website in a new tab
- [ ] securityheaders.com shows the headers (expected grade A)
- [ ] `https://your-domain/sitemap.xml` lists the pages; submit it in Google Search Console
