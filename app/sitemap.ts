import type { MetadataRoute } from 'next';
import { DETAIL_SLUGS, PAGE_ROUTES, SITE_URL } from '@/lib/helpers';

export const dynamic = 'force-static';

/* needs the live domain: SITE_URL (or Netlify's URL) at build time */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const now = new Date();
  return [...PAGE_ROUTES.filter(r => r !== 'credits'), ...DETAIL_SLUGS()].map(r => ({
    url: `${SITE_URL}${r ? `/${r}/` : '/'}`, lastModified: now,
    priority: r === '' ? 1 : /^(product-|products|courses|manufacturing)/.test(r) ? 0.8 : 0.6,
    ...(r.startsWith('product-') ? { images: [`${SITE_URL}/images/products/${r.slice(8)}.jpg`] } : {})
  }));
}
