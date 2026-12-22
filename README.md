# EPIC Dairy Academy – website (Next.js + Tailwind CSS)

**EPIC DAIRY ACADEMY – By NDC – Nirvi Dairy Consultancy**
Learn the Science. Master the Process. Create Dairy Products.

This is the EPIC Dairy Academy website, built with **Next.js 16 (App Router, TypeScript)** and **Tailwind CSS 4**.
`npm run build` makes a complete **static website** in `out/` (58 pages, plus a 404 page), so it runs on any host – Netlify, Hostinger or any other – with no Node.js server.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install the packages (Node.js 20.9 or newer) |
| `npm run dev` | Development server with live reload at http://localhost:3000 |
| `npm run build` | Production build into `out/`, then writes security headers and redirects and checks every link, image and heading, and scans for secrets |
| `npm run serve` | Preview `out/` at http://localhost:8080 with the production headers and redirects |
| `npm run check` | TypeScript and ESLint |

## Where things are

```
app/                         pages (one folder per address)
  layout.tsx                 fonts, header, footer, site-wide SEO
  page.tsx                   home page
  [slug]/page.tsx            /product-…/, /course-…/, /article-…/ (built from the data files)
  about/ products/ manufacturing/ courses/ learning/ contact/ partners/
  nirvi-dairy-consultancy/   NDC page (NDC's own green, gold and serif branding)
  credits/                   photo credits
  sitemap.ts robots.ts       sitemap.xml and robots.txt
  search-index.json/         search data, built at build time
  globals.css                Tailwind theme: brand colours, fonts, shared styles
  fonts/                     self-hosted fonts (SIL Open Font License – licenses/)
components/                  Header (menu, search), Footer, ContactForm, filters, shared UI
lib/data/                    ALL CONTENT – edit here
  site.ts                    contact details, WhatsApp number, partners, NDC, photos, credits
  products.ts                the 30 product lessons
  learn.ts                   courses, articles, FAQs, learning areas
  machines.ts                equipment names used in the product lessons
lib/helpers.ts               WhatsApp messages, navigation, homepage lists
lib/seo.ts                   page titles, descriptions, structured data
public/images/               photos and logos (.jpg + .webp, with -sm half-size copies)
security/headers.js          security headers (one place for Netlify and Apache)
scripts/postbuild.mjs        writes _headers, _redirects, .htaccess, security.txt; checks the build
```

## Editing content

- **Contact details, WhatsApp, Instagram, address:** `lib/data/site.ts`. Every WhatsApp button and the floating button use `whatsapp` there.
- **A product lesson:** `lib/data/products.ts`. Each product has its introduction, ingredients, steps, flow diagram, equipment, temperatures, tests, packaging, storage, mistakes, and small and commercial setup.
- **Courses, articles, FAQs:** `lib/data/learn.ts`.
- **Photos:** put the file in `public/images/products/<product-id>.jpg` (4:3, about 1000×750) with a `.webp` copy and `-sm` half-size copies, or point `productPhotos` in `site.ts` to another file. Add its credit to `photoCredits`.
- **Colours and fonts:** the `@theme` block in `app/globals.css`.

After editing, run `npm run build` – it stops with an error if a link or image is broken.

## Rules kept in the content

- English only.
- Mr. Sanjay Patel's photograph (`public/images/partners/sanjay-patel.jpg`) is the original file, unchanged. Mr. Amit Bhagat and Mr. Rohit Sharma are shown by name only, with no photo.
- No invented statistics, testimonials, certificates or partner details.
- Every enquiry goes to WhatsApp +91 9328868261 with a pre-filled message.
- Temperatures and times are marked as learning values, not a factory SOP.

## Addresses

The addresses are the same as the previous version (`/product-paneer/`, `/manufacturing/`, `/nirvi-dairy-consultancy/` …).
Old addresses redirect: `/ndc/` → NDC page; `/machinery/`, `/plant-setup/` and the old plant pages → Manufacturing or the matching product.
Links from the first single-page version (`/#product-paneer`) are forwarded in the browser.

See `DEPLOYMENT.md` to go live and `SECURITY-AUDIT.md` for the security review.
