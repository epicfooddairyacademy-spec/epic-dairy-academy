import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/helpers';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/404.html' }, ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}) };
}
