# EPIC Dairy Academy – SEO Report

## Results (Google Lighthouse 12, mobile test, production build)

| Page | SEO | Accessibility | Best practices | Performance |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 93 |
| Paneer lesson | 100 | 100 | 100 | 94 |
| Paneer plant | 100 | 100 | 100 | 94 |
| Article: What is milk made of? | 100 | 100 | 100 | 97 |
| Learning Centre | 100 | 100 | 100 | 95 |
| Courses | 100 | 100 | 100 | 90 |
| Contact | 100 | 100 | 100 | 96 |
| NDC | 100 | 100 | 100 | 94 |

After the full-width layout and NDC update (December 2026), the home page measured 89, Products 88 and the new NDC page 91 for performance, with SEO, accessibility and best practices still 100. These were measured on a local test server. The live scores depend on your hosting; re-check them after launch at pagespeed.web.dev. A Lighthouse SEO score of 100 means the technical basics are right. **It does not guarantee a Google ranking**: rankings also depend on time, links from other sites and your Google Business Profile (see "What you need to do" below).

## What was done

**1. Every page has its own address.** 73 pages are pre-built, for example `/product-paneer/`, `/course-ghee-training/` and `/plant-500-lpd/`. Google can read the full text of each page without running JavaScript.

**2. Titles and descriptions** are written for real searches and are unique on every page. The build checks their length and stops if any are duplicated. Examples:
- *Paneer Manufacturing Process & Machines | EPIC Dairy Academy*
- *Paneer Plant Setup – Layout & Machinery | EPIC Dairy Academy*
- *Ghee Manufacturing Training Course | EPIC Dairy Academy*

**3. Structured data (schema.org)**, so Google understands each page:

| Page type | Schema |
|---|---|
| Home | EducationalOrganization (address, phone, email, Instagram, parent NDC), WebSite |
| 30 product lessons | HowTo (raw materials, machines as tools, every manufacturing step) |
| 8 courses | Course (syllabus, what you will learn, provider) |
| 10 articles and 14 plant guides | Article |
| Learning Centre | FAQPage (10 questions) |
| Products and Courses lists | ItemList |
| NDC page | Organization (NDC, official website) |
| Contact | ContactPage |
| All inner pages | BreadcrumbList |

**4. Internal links.** Each product lesson links to its course, its plant setup guide and the manufacturing page. For example, Paneer links to the Paneer Training course and the Paneer Plant. Course and plant pages link back to their products.

**5. Images.**
- Every image has descriptive alt text; the build checks this.
- WebP versions cut image size by about 47%, with half-size copies for phones.
- The main image of each page loads first; the rest load as you scroll.
- The sitemap includes each page's image for Google Images.

**6. Social sharing.** Each page has Open Graph and Twitter tags. Product pages share their own product photo; other pages share the logo.

**7. Technical.**
- `sitemap.xml` and `robots.txt`.
- Canonical URLs (on each page, once the domain is set), a 404 page with `noindex`, and `lang="en"` with `og:locale en_IN`.
- One H1 per page, no skipped heading levels, readable colour contrast, and a "Skip to main content" link.

**8. Speed.**
- Fonts are hosted on the site (no Google Fonts delay).
- Text compression and caching headers for Netlify and Apache.
- Images are lazy-loaded; no third-party scripts.

## What you need to do (SEO cannot be finished from the code alone)

1. **Deploy with your domain.** On Netlify this is automatic; elsewhere use `SITE_URL=https://your-domain node build.js`. Without it, the canonical URLs and sitemap are left out.
2. **Google Search Console** (search.google.com/search-console):
   - Add the domain and verify it.
   - Submit `https://your-domain/sitemap.xml`.
   - Check "Pages" after 1–2 weeks.
3. **Bing Webmaster Tools:** import from Search Console and submit the sitemap.
4. **Google Business Profile.** This matters most for searches like "dairy training Gandhinagar".
   - Create or claim a profile for EPIC Dairy Academy at Plot No. 32/F, Dantali, Kalol, using the same name, phone and address as the website.
   - Add photos, and link the website and WhatsApp.
5. **Links from other sites:**
   - Link to the academy from nirvidairyconsultantncy.com, Instagram (bio link) and any dairy associations or partners.
   - Ask genuine students for Google reviews. Never buy or invent reviews.
6. **Fresh content:** add a new article to the Learning Centre now and then (`js/data-learn.js`), on questions dairy farmers really ask.
7. **Replace the illustration images with real photos over time.** Real photos of your training, lab and plant help both trust and Google Images.
