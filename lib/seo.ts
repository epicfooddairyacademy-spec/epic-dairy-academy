import type { Metadata } from 'next';
import { SITE } from './data/site';
import { PRODUCTS } from './data/products';
import { COURSES, FAQS } from './data/learn';
import { P, course, article, machineName, NDC_DESC, SITE_URL } from './helpers';

/* absolute URL when the domain is known (SITE_URL, or Netlify's URL), otherwise a root path */
export const url = (path: string) => (SITE_URL || '') + (path.startsWith('/') ? path : '/' + path);
const routePath = (r: string) => (r === '' || r === 'home' ? '/' : '/' + r + '/');

/** Page metadata: title, description, canonical URL and social sharing tags. */
export function pageMeta(route: string, title: string, description: string, image = '/images/brand/og-image.jpg'): Metadata {
  const path = routePath(route);
  return {
    title: { absolute: title },
    description,
    ...(SITE_URL ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: 'website', locale: 'en_IN', siteName: 'EPIC Dairy Academy', title, description,
      ...(SITE_URL ? { url: path, images: [{ url: image, alt: title.split(' | ')[0] }] } : {})
    },
    twitter: { card: 'summary_large_image', title, description }
  };
}

const ORG = () => ({
  '@type': 'EducationalOrganization', '@id': url('/') + '#academy', name: 'EPIC Dairy Academy', url: url('/'), logo: url('/images/brand/logo.png'),
  slogan: 'LEARN | PROCESS | PRODUCE | GROW', description: 'Dairy technology education and practical training platform presented by NDC – Nirvi Dairy Consultancy.',
  email: SITE.email, telephone: SITE.phone.replace(/\s/g, ''), sameAs: [SITE.instagram.split('?')[0]],
  address: { '@type': 'PostalAddress', streetAddress: 'Plot No. 32/F, Near Dantali Talav, Dantali', addressLocality: 'Kalol', addressRegion: 'Gujarat', postalCode: '382721', addressCountry: 'IN' },
  parentOrganization: { '@type': 'Organization', name: 'NDC – Nirvi Dairy Consultancy', url: SITE.ndcWebsite }
});
const crumbs = (items: [string, string][]) => ({ '@type': 'BreadcrumbList', itemListElement: [['', 'Home'] as [string, string], ...items].map(([r, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(routePath(r)) })) });
const publisher = { '@type': 'Organization', name: 'EPIC Dairy Academy', logo: { '@type': 'ImageObject', url: url('/images/brand/logo.png') } };

/** schema.org structured data for a route */
export function pageLd(r: string): object[] {
  if (r === '') return [ORG(), { '@type': 'WebSite', name: 'EPIC Dairy Academy', url: url('/'), inLanguage: 'en', publisher: { '@id': url('/') + '#academy' } }];
  if (r.startsWith('product-')) { const p = P[r.slice(8)]; return [{ '@type': 'HowTo', name: `How ${p.name} is made`, description: p.intro, inLanguage: 'en', image: url('/images/products/' + p.id + '.jpg'),
    supply: p.raw.map(x => ({ '@type': 'HowToSupply', name: x })), tool: p.machines.map(([m]) => ({ '@type': 'HowToTool', name: machineName(m) })),
    step: p.steps.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: t })) }, crumbs([['products', 'Dairy Products'], [r, p.name]])]; }
  if (r.startsWith('course-')) { const k = course(r.slice(7))!; return [{ '@type': 'Course', name: k.name, description: k.overview, inLanguage: 'en',
    provider: { '@type': 'EducationalOrganization', name: 'EPIC Dairy Academy', sameAs: SITE.ndcWebsite }, syllabusSections: k.syllabus.map(x => ({ '@type': 'Syllabus', name: x })), teaches: k.learn }, crumbs([['courses', 'Courses'], [r, k.name]])]; }
  if (r.startsWith('article-')) { const a = article(r.slice(8))!; return [{ '@type': 'Article', headline: a.title, description: a.body[0][1], inLanguage: 'en', author: { '@type': 'Organization', name: 'EPIC Dairy Academy' }, publisher, mainEntityOfPage: url(routePath(r)) }, crumbs([['learning', 'Learning Centre'], [r, a.title]])]; }
  if (r === 'learning') return [{ '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, crumbs([[r, 'Learning Centre']])];
  if (r === 'products') return [{ '@type': 'ItemList', name: 'Dairy products', itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: url(routePath('product-' + p.id)) })) }, crumbs([[r, 'Dairy Products']])];
  if (r === 'courses') return [{ '@type': 'ItemList', name: 'Dairy courses', itemListElement: COURSES.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: k.name, url: url(routePath('course-' + k.id)) })) }, crumbs([[r, 'Courses']])];
  if (r === 'contact') return [{ '@type': 'ContactPage', name: 'Contact EPIC Dairy Academy', about: ORG() }, crumbs([[r, 'Contact Us']])];
  if (r === 'nirvi-dairy-consultancy') return [{ '@type': 'Organization', name: 'NDC – Nirvi Dairy Consultancy', alternateName: 'Nirvi Dairy Consultancy', url: SITE.ndcWebsite, logo: url('/images/ndc/ndc-logo-320.png'),
    slogan: SITE.ndc.tagline, description: NDC_DESC, email: SITE.ndc.email, telephone: SITE.ndc.phone.replace(/\s/g, ''), sameAs: [SITE.ndc.instagram],
    founder: { '@type': 'Person', name: 'Sanjay Patel', honorificPrefix: 'Er.', jobTitle: SITE.ndc.founder.role },
    address: { '@type': 'PostalAddress', addressLocality: 'Kalol', addressRegion: 'Gujarat', postalCode: '382721', addressCountry: 'IN' } }, crumbs([[r, 'Nirvi Dairy Consultancy']])];
  const names: Record<string, string> = { about: 'About Academy', manufacturing: 'Manufacturing Process', partners: 'Our Partners', credits: 'Photo credits' };
  return names[r] ? [crumbs([[r, names[r]]])] : [];
}
