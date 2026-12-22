'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV, WA } from '@/lib/helpers';
import { SITE } from '@/lib/data/site';
import { Icon } from './ui';

type Hit = { h: string; l: string; s: string; i: string; k: string };

export default function Header() {
  const path = usePathname() || '/';
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const [index, setIndex] = useState<Hit[] | null>(null);
  const input = useRef<HTMLInputElement>(null);

  /* close the menu and search after navigating */
  const [seenPath, setSeenPath] = useState(path);
  if (seenPath !== path) { setSeenPath(path); setOpen(false); setSearch(false); }
  /* links from the old single-page site (/#product-paneer) still work */
  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (path === '/' && /^(product|course|article)-[a-z0-9-]+$|^(about|products|manufacturing|courses|learning|contact|partners|nirvi-dairy-consultancy|credits)$/.test(h)) router.replace('/' + h + '/');
    else if (path === '/' && (h === 'ndc')) router.replace('/nirvi-dairy-consultancy/');
  }, [path, router]);
  useEffect(() => {
    if (!search) return;
    input.current?.focus();
    if (!index) fetch('/search-index.json').then(r => r.json()).then(setIndex).catch(() => setIndex([]));
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSearch(false);
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc);
  }, [search, index]);

  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href) || (href === '/products/' && path.startsWith('/product-')) || (href === '/courses/' && path.startsWith('/course-')) || (href === '/learning/' && path.startsWith('/article-')));
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = !index || !words.length ? [] : index.filter(r => words.every(w => r.k.includes(w))).sort((a, b) => Number(b.l.toLowerCase().includes(q.toLowerCase())) - Number(a.l.toLowerCase().includes(q.toLowerCase()))).slice(0, 30);
  const btns = <><Link className="btn btn-sec" href="/courses/">Explore Courses</Link><a className="btn btn-pri" href={WA.general()} target="_blank" rel="noopener">Enquire Now</a></>;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex min-h-16 items-center gap-2 md:min-h-[88px] md:gap-3">
        <div className="mr-auto flex min-w-0 items-center gap-2.5 md:gap-3.5">
          <Link href="/" aria-label="EPIC Dairy Academy – home"><img data-brand src="/images/brand/logo-header.png" width={386} height={200} alt="EPIC Dairy Academy logo – Learn, Process, Produce, Grow" className="h-12 w-auto md:h-[72px]" /></Link>
          <Link href="/nirvi-dairy-consultancy/" aria-label="By NDC – Nirvi Dairy Consultancy" className="flex items-center gap-2.5 border-l-2 border-brand pl-2.5 text-mute no-underline md:pl-3.5">
            <picture><source type="image/webp" srcSet="/images/ndc/ndc-logo-96.webp" /><img data-brand src="/images/ndc/ndc-logo-96.png" width={96} height={96} alt="NDC – Nirvi Dairy Consultancy logo" className="size-9 rounded-full shadow-[0_2px_8px_rgba(6,61,36,.18)] md:size-[46px]" /></picture>
            <span className="hidden text-[12.5px] leading-tight font-medium xl:block">By NDC –<br />Nirvi Dairy Consultancy</span>
          </Link>
        </div>
        <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="grid size-[42px] place-items-center rounded-xl border border-line bg-white md:size-11"><Icon name="search" className="size-5" /></button>
        <a href={SITE.phoneLink} aria-label={`Call ${SITE.phone}`} className="grid size-[42px] place-items-center rounded-xl border border-line bg-white text-ink md:size-11"><Icon name="call" className="size-5" /></a>
        <div className="hidden gap-2 md:flex">{btns}</div>
        <button id="menuBtn" type="button" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open} aria-controls="nav" className="grid size-[42px] place-items-center rounded-xl border border-line bg-white lg:hidden"><Icon name={open ? 'x' : 'menu'} className="size-5" /></button>
      </div>
      <nav id="nav" aria-label="Main" className={(open ? 'block' : 'hidden') + ' border-t border-line lg:block'}>
        <div className="wrap flex flex-col py-2 lg:flex-row lg:justify-between lg:py-0">
          {NAV.map(([href, label], i) => (
            <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}
              className={'border-b border-line px-1 py-3.5 text-[15px] no-underline lg:border-b-[3px] lg:border-transparent lg:px-2.5 lg:py-3 lg:text-sm ' + (active(href) ? 'font-semibold text-brand-dark lg:border-brand' : i >= 7 ? 'text-mute' : 'text-ink-2 hover:text-brand-dark')}>{label}</Link>
          ))}
          <div className="flex gap-2 py-3 md:hidden">{btns}</div>
        </div>
      </nav>
      {search && (
        <div role="dialog" aria-modal="true" aria-label="Search" className="fixed inset-0 z-[100] bg-ink/45 px-3 pt-[6vh] pb-3" onClick={e => e.target === e.currentTarget && setSearch(false)}>
          <div className="mx-auto flex max-h-full max-w-2xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl">
            <div className="flex gap-2 border-b border-line p-3.5">
              <input ref={input} value={q} onChange={e => setQ(e.target.value.slice(0, 80))} type="search" autoComplete="off" placeholder="Search paneer, ghee, curd, ice cream…" aria-label="Search the academy" className="min-h-12 w-full rounded-xl border border-[#d3d3d3] px-3.5 text-base outline-none focus:border-brand" />
              <button type="button" onClick={() => setSearch(false)} aria-label="Close search" className="grid size-11 flex-none place-items-center rounded-xl border border-line"><Icon name="x" className="size-5" /></button>
            </div>
            <div className="overflow-auto p-2">
              {!words.length ? <p className="p-2.5 text-sm text-mute">Try: paneer, ghee, curd, ice cream, pasteurisation</p>
                : !index ? <p className="p-2.5 text-sm text-mute">Loading…</p>
                : !results.length ? <p className="p-2.5 text-sm text-mute">No results. Try a simpler word.</p>
                : results.map(r => <Link key={r.h} href={r.h} className="flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline hover:bg-brand-xlight"><span className="grid size-10 flex-none place-items-center rounded-[10px] bg-brand-light text-brand-dark"><Icon name={r.i} className="size-[22px]" /></span><span><b>{r.l}</b><small className="block text-[13px] text-mute">{r.s}</small></span></Link>)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
