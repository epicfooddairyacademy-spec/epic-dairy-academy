# EPIC DAIRY ACADEMY – website

**By NDC – Nirvi Dairy Consultancy · LEARN | PROCESS | PRODUCE | GROW**

The site is in English only and has a white and orange design. It is a static website with no server, database or secret keys. Every enquiry goes to WhatsApp (+91 9328868261).

## Quick start

```bash
node build.js        # builds the production site into dist/ (Node 18+, no npm install needed)
node serve.js        # preview the build at http://localhost:8080 with the production security headers
```

To preview without building, open `index.html` directly. That version uses `#page` addresses instead of real page URLs.

- **Deployment:** see `DEPLOYMENT.md` (Netlify, Hostinger/Apache, domain, HTTPS).
- **Security:** see `SECURITY-AUDIT.md`.
- **SEO:** see `SEO-REPORT.md`.

## Project structure

| Path | What it is |
|---|---|
| `index.html` | Page shell: header with logo, navigation, footer, search, floating WhatsApp button |
| `css/style.css` | All styles (brand colours in `:root`) |
| `js/config.js` | **Edit first:** contact details, partners, NDC website, WhatsApp greeting, which photo each page uses, photo credits |
| `js/data-products.js` | 30 dairy product lessons (15 sections each) |
| `js/data-machines.js` | Machine explanations shown inside product lessons and plant pages |
| `js/data-plants.js` | 7 capacity plants and 7 product units |
| `js/data-learn.js` | Courses, learning-centre articles, FAQs |
| `js/app.js` | Page building, search, contact form → WhatsApp. Runs in the browser and in `build.js` |
| `images/brand/` | The EPIC Dairy Academy logo (`logo-original.webp` exactly as supplied), header logo, icons, share image |
| `images/partners/` | Mr. Sanjay Patel's original photograph, unchanged |
| `images/products/`, `images/plants/`, `images/site/` | Photos; each has a half-size `-sm.jpg` copy for phones, and `.webp` copies of both |
| `fonts/` | Inter and Outfit (EPIC), Fraunces and Plus Jakarta Sans (NDC page) – hosted on the site, SIL Open Font License |
| `images/ndc/` | Official NDC logo (`ndc-logo-original.webp` as published on the NDC website, plus resized copies) |
| `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest` | Browser icons |
| `build.js` | Production build: pre-renders 73 pages, sitemap, robots, 404, security headers; checks links and secrets |
| `security/headers.js` | Security headers and caching – one source for Netlify `_headers` and Apache `.htaccess` |
| `serve.js` | Local preview server with the production headers |
| `tests/site-check.js` | Browser test of the whole site (needs `npm i -D playwright`) |
| `netlify.toml` | Netlify build settings |

## Pages

- **Main pages:** Home, About Academy, Our Partners, Dairy Products (30 lessons), Manufacturing Process, Dairy Plant Setup (14 plants), Courses (8), Learning Centre (10 articles and FAQ), Contact Us.
- **Nirvi Dairy Consultancy (NDC):** a dedicated page at `/nirvi-dairy-consultancy/` in NDC's own brand colours and fonts (green, gold, Fraunces + Plus Jakarta Sans – taken from the official NDC website), plus an NDC section directly below Mr. Sanjay Patel's profile on the home and partners pages. The official NDC logo is in `images/ndc/`, unchanged. Old `/ndc/` links redirect.
- **Photo credits:** lists every image and its source.

There is no separate machinery section. Machines are explained inside each product lesson and on the Manufacturing Process and Plant Setup pages.

## Editing

1. **Text and contacts:** edit `js/config.js` and the `js/data-*.js` files, then run `node build.js`.
2. **Adding or replacing a photo:**
   - Put a JPG in `images/products/` (1000 × 750) or `images/site/` (1600 × 900).
   - Also make a half-size `-sm.jpg` copy of it, and `.webp` copies of both.
   - Point to it in `js/config.js`.
   - Add a line to `photoCredits`.
3. **Logo:** do not edit the logo files. To replace the logo, replace `images/brand/logo-original.webp` and regenerate `logo-header.png` and the icons.

## Content rules followed

- Process temperatures and times are labelled **illustrative teaching values, not validated commercial SOPs**.
- There are no invented testimonials, statistics, accreditations, client names or partner biographies.
- Plant investment figures are shared on enquiry and are always indicative, subject to quotation.
- The dairy product, plant and processing images are **AI-generated illustrations supplied by the academy**, and are labelled that way on the Photo credits page. Mr. Sanjay Patel's photo is his original, unchanged.
