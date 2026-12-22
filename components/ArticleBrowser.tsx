'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ARTICLES, LEARN_CATS } from '@/lib/data/learn';
import { WA } from '@/lib/helpers';
import { Icon } from './ui';

export default function ArticleBrowser() {
  const [cat, setCat] = useState('all');
  const items = ARTICLES.filter(a => cat === 'all' || a.cat === cat);
  const name = (id: string) => LEARN_CATS.find(c => c.id === id)!.name;
  return (
    <>
      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[['all', 'All'], ...LEARN_CATS.map(c => [c.id, c.name])].map(([id, l]) => (
          <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)} className={'min-h-10 flex-none rounded-full border px-4 text-[14.5px] font-medium ' + (cat === id ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-2 hover:border-brand')}>{l}</button>
        ))}
      </div>
      <h2 className="sr-only">Articles, study notes and practical guides</h2>
      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(a => (
            <Link key={a.id} href={`/article-${a.id}/`} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-white p-5 text-inherit no-underline shadow-card transition hover:-translate-y-1 hover:border-[#ffc999]">
              <span className="self-start rounded-full bg-brand-light px-2.5 py-0.5 text-[12.5px] font-semibold text-brand-dark">{a.type}</span>
              <h3 className="text-lg font-semibold">{a.title}</h3><p className="text-[15px] text-mute">{name(a.cat)}</p>
              <span className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-brand-dark">Read <Icon name="arrow" className="size-4" /></span>
            </Link>
          ))}
        </div>
      ) : <p className="rounded-2xl border border-dashed border-line p-7 text-center text-mute">More material for this category is shared in our courses. <a href={WA.info()} target="_blank" rel="noopener" className="text-brand-dark">Ask on WhatsApp</a>.</p>}
    </>
  );
}
