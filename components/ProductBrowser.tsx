'use client';
import { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '@/lib/data/products';
import { Grid, ProductCard } from './ui';

/* filter by category or text – fully rendered on the server first */
export default function ProductBrowser() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const items = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && (!query || (p.name + ' ' + p.intro).toLowerCase().includes(query)));
  const chip = 'min-h-10 flex-none rounded-full border px-4 text-[14.5px] font-medium';
  return (
    <>
      <input value={q} onChange={e => setQ(e.target.value.slice(0, 60))} type="search" placeholder="Filter products, e.g. paneer" aria-label="Filter products" className="mb-3.5 min-h-12 w-full rounded-xl border border-[#d3d3d3] px-3.5 text-base outline-none focus:border-brand" />
      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[['all', 'All'], ...CATEGORIES.map(c => [c.id, c.name])].map(([id, l]) => (
          <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)} className={chip + (cat === id ? ' border-ink bg-ink text-white' : ' border-line bg-white text-ink-2 hover:border-brand')}>{l}</button>
        ))}
      </div>
      {!items.length ? <p role="status" className="rounded-2xl border border-dashed border-line p-7 text-center text-mute">No product matches that search.</p>
        : CATEGORIES.filter(c => items.some(p => p.cat === c.id)).map(c => (
          <div key={c.id}><h2 className="mt-6 mb-3.5 text-2xl font-bold">{c.name}</h2><Grid>{items.filter(p => p.cat === c.id).map(p => <ProductCard key={p.id} id={p.id} />)}</Grid></div>
        ))}
    </>
  );
}
