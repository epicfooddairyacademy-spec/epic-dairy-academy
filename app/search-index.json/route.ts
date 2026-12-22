/* Search index, generated at build time as /search-index.json (loaded only when search opens) */
import { PRODUCTS } from '@/lib/data/products';
import { COURSES, ARTICLES } from '@/lib/data/learn';
import { LEARN_STEPS, machineName } from '@/lib/helpers';

export const dynamic = 'force-static';

export function GET() {
  const k = (...parts: string[]) => parts.join(' ').toLowerCase();
  const index = [
    ...PRODUCTS.map(p => ({ h: `/product-${p.id}/`, l: p.name, s: 'Dairy product', i: p.icon, k: k(p.name, p.intro, p.what, ...p.machines.map(([m]) => machineName(m))) })),
    { h: '/manufacturing/', l: 'Manufacturing process', s: 'Step by step', i: 'phe', k: k('manufacturing process steps', ...LEARN_STEPS.flat()) },
    ...COURSES.map(c => ({ h: `/course-${c.id}/`, l: c.name, s: 'Course', i: c.icon, k: k(c.name, c.overview) })),
    ...ARTICLES.map(a => ({ h: `/article-${a.id}/`, l: a.title, s: a.type, i: 'book', k: k(a.title, ...a.body.flat()) }))
  ];
  return Response.json(index);
}
