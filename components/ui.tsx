import Link from 'next/link';
import type { ReactNode } from 'react';
import { IC } from '@/lib/icons';
import { SITE } from '@/lib/data/site';
import { COURSES } from '@/lib/data/learn';
import { P, WA, catName, coursePhoto, firstSentence, productPhoto, shortName, LEARN_STEPS, NDC_DESC, NDC_SERVICES } from '@/lib/helpers';
import type { Course } from '@/lib/types';

const cx = (...c: unknown[]) => c.filter(x => typeof x === 'string' && x).join(' ');

/* ---------- icon (static SVG paths only) ---------- */
export function Icon({ name, className = 'size-5' }: { name: string; className?: string }) {
  return <svg className={cx('flex-none fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]', className)} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[name] || IC.bottle }} />;
}

/* ---------- responsive photo: WebP + JPG, half-size copy for phones ---------- */
export function Picture({ src, alt, sizes, priority = false, className = '' }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const [w, h] = /\/images\/site\//.test(src) ? [1600, 900] : [1000, 750];
  const sm = src.replace(/\.jpg$/, '-sm.jpg'), wp = (f: string) => f.replace(/\.jpg$/, '.webp');
  return (
    <picture>
      <source type="image/webp" srcSet={`${wp(sm)} ${w / 2}w, ${wp(src)} ${w}w`} sizes={sizes} />
      <img src={src} srcSet={`${sm} ${w / 2}w, ${src} ${w}w`} sizes={sizes} width={w} height={h} alt={alt}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" className={cx('size-full object-cover', className)} />
    </picture>
  );
}
export function Photo({ src, alt, wide = false, priority = false, className = '' }: { src: string; alt: string; wide?: boolean; priority?: boolean; className?: string }) {
  return (
    <figure className={cx('relative m-0 overflow-hidden bg-gradient-to-br from-[#fff4e8] to-[#ffe2c4]', wide ? 'aspect-video' : 'aspect-[4/3]', className)}>
      <Picture src={src} alt={alt} priority={priority} sizes={wide ? '(max-width: 820px) 92vw, 560px' : '(max-width: 640px) 46vw, 360px'} />
    </figure>
  );
}

export const Ticks = ({ items, ndc = false }: { items: string[]; ndc?: boolean }) => <ul className={cx('ticks', ndc && 'ticks-ndc')}>{items.map(x => <li key={x}>{x}</li>)}</ul>;
export function Flow({ items, small = false }: { items: string[]; small?: boolean }) {
  return <div className={cx('flow', small && 'sm')} role="list">{items.flatMap((x, i) => [i ? <span key={'a' + i} className="a" aria-hidden="true" /> : null, <span key={'n' + i} className="n" role="listitem">{x}</span>])}</div>;
}
export const Kicker = ({ children }: { children: ReactNode }) => <span className="mb-2.5 inline-block text-sm font-semibold text-brand-dark">{children}</span>;
export const Lead = ({ children, className = '' }: { children: ReactNode; className?: string }) => <p className={cx('max-w-[62ch] text-[16px] text-mute md:text-[19px]', className)}>{children}</p>;
export function SectionHead({ kicker, title, lead, action }: { kicker?: string; title: string; lead?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-7">
      <div className="max-w-3xl">{kicker && <Kicker>{kicker}</Kicker>}<h2 className="mb-2 text-[clamp(24px,3.6vw,42px)] font-bold tracking-tight">{title}</h2>{lead && <Lead>{lead}</Lead>}</div>
      {action}
    </div>
  );
}

export function WaButton({ href, label, variant = 'pri', className = '' }: { href: string; label: string; variant?: string; className?: string }) {
  return <a className={cx('btn', 'btn-' + variant, className)} href={href} target="_blank" rel="noopener"><Icon name="wa" className="size-[18px]" /> {label}</a>;
}
export const ExtLink = ({ href, label, variant = 'pri', className = '' }: { href: string; label: string; variant?: string; className?: string }) =>
  <a className={cx('btn', 'btn-' + variant, className)} href={href} target="_blank" rel="noopener noreferrer">{label} <Icon name="ext" className="size-[18px]" /></a>;

export function Crumbs({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap gap-1.5 text-sm text-mute">
      {items.map(([href, label], i) => href ? <span key={i} className="flex gap-1.5"><Link className="text-brand-dark no-underline" href={href}>{label}</Link><span>›</span></span> : <span key={i}>{label}</span>)}
    </nav>
  );
}

/** Page header band with breadcrumb, title, lead and optional photo */
export function PageHead({ crumbs, title, lead, children, side }: { crumbs: [string, string][]; title: string; lead?: string; children?: ReactNode; side?: ReactNode }) {
  return (
    <section className="bg-gradient-to-b from-brand-xlight to-white">
      <div className={cx('wrap grid items-center gap-5 py-6 md:gap-12 md:py-14', side && 'md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]')}>
        <div><Crumbs items={[['/', 'Home'], ...crumbs]} /><h1 className="mb-3 text-[clamp(28px,4.4vw,52px)] font-bold tracking-tight">{title}</h1>{lead && <Lead>{lead}</Lead>}{children}</div>
        {side && <div className="overflow-hidden rounded-3xl shadow-card">{side}</div>}
      </div>
    </section>
  );
}

/** numbered content section on detail pages */
export function DSec({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-[90px] gap-4 border-b border-line py-5 md:scroll-mt-[200px] md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 md:py-8">
      <h2 className="flex items-start gap-2.5 text-[19px] font-bold md:text-[22px]"><i className="grid size-[30px] flex-none place-items-center rounded-[9px] bg-brand font-display text-sm not-italic text-ink">{n}</i>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export function Toc({ items }: { items: [string, string][] }) {
  return (
    <div className="border-b border-line bg-white md:sticky md:top-[139px] md:z-10">
      <nav aria-label="On this page" className="wrap flex gap-1.5 overflow-x-auto py-2">
        {items.map(([id, l]) => <a key={id} href={'#' + id} className="flex-none rounded-full bg-soft px-3 py-2 text-[13.5px] font-medium text-ink-2 no-underline hover:bg-brand-light hover:text-brand-dark">{l}</a>)}
      </nav>
    </div>
  );
}
export const Notice = () => (
  <div className="flex items-start gap-3 rounded-2xl border border-[#f5dca0] bg-[#fff8e8] p-4 text-[14.5px] text-[#5c4710]">
    <Icon name="info" className="mt-0.5 size-[22px] text-[#b07d00]" />
    <div><b>Learning values, not a factory SOP.</b> Temperatures, times and other numbers here are illustrative teaching values from standard dairy-technology practice. A commercial plant must follow FSSAI regulations, the equipment maker&apos;s instructions and a validated SOP prepared by a qualified dairy technologist.</div>
  </div>
);
export const Box = ({ title, children, warn = false }: { title?: string; children: ReactNode; warn?: boolean }) =>
  <div className={cx('rounded-2xl border p-5', warn ? 'border-[#ffd2b0] bg-[#fff6f0]' : 'border-line bg-white')}>{title && <h3 className="mb-2 text-[17px] font-semibold">{title}</h3>}{children}</div>;

export function EnquireBand({ title, lead, href, label }: { title: string; lead?: string; href: string; label: string }) {
  return (
    <section className="band bg-brand-xlight"><div className="wrap flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl"><h2 className="mb-2 text-[clamp(24px,3.4vw,40px)] font-bold tracking-tight">{title}</h2>{lead && <Lead>{lead}</Lead>}</div>
      <div className="flex flex-wrap gap-3"><WaButton href={href} label={label} /><a className="btn btn-sec" href={SITE.phoneLink}><Icon name="call" className="size-[18px]" /> Call {SITE.phone}</a></div>
    </div></section>
  );
}

/* ---------- cards ---------- */
const cardBase = 'group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-inherit no-underline shadow-card transition duration-200 hover:-translate-y-1 hover:border-[#ffc999] hover:shadow-lift';
const More = ({ label }: { label: string }) => <span className="mt-auto flex items-center gap-1.5 pt-2 text-[13px] font-semibold text-brand-dark sm:text-sm">{label} <Icon name="arrow" className="size-4" /></span>;
const Tag = ({ children }: { children: ReactNode }) => <span className="self-start rounded-full bg-brand-light px-2 py-0.5 text-[11.5px] font-semibold text-brand-dark sm:px-2.5 sm:text-[12.5px]">{children}</span>;

export function ProductCard({ id }: { id: string }) {
  const p = P[id];
  return (
    <Link href={`/product-${id}/`} className={cardBase}>
      <Photo src={productPhoto(id)} alt={p.name} />
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4"><Tag>{catName(p.cat)}</Tag><h3 className="text-[15.5px] font-semibold sm:text-lg">{p.name}</h3>
        <p className="line-clamp-3 text-[13.5px] text-mute sm:text-[15px]">{firstSentence(p.intro)}</p><More label="Open learning page" /></div>
    </Link>
  );
}
export function MakeCard({ id }: { id: string }) {
  const p = P[id];
  return (
    <article data-make className={cardBase + ' animate-rise'}>
      <Photo src={productPhoto(id)} alt={`${p.name} – ${firstSentence(p.intro)}`} />
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h3 className="text-[15.5px] font-semibold sm:text-[19px]">{shortName(p.name)} Manufacturing</h3>
        <p className="line-clamp-3 flex-1 text-[13.5px] text-mute sm:text-[15px]">{firstSentence(p.intro)}</p>
        <Link href={`/product-${id}/`} className="btn btn-pri mt-1 min-h-[42px] w-full rounded-2xl px-2 py-2 text-center text-[12.5px] leading-tight whitespace-normal sm:text-[13.5px]">Explore Manufacturing Process <Icon name="arrow" className="hidden size-4 sm:block" /></Link>
      </div>
    </article>
  );
}
export function CourseCard({ c }: { c: Course }) {
  return (
    <Link href={`/course-${c.id}/`} className={cardBase}>
      <Photo src={coursePhoto(c.id)} alt={c.name} wide />
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4"><h3 className="text-[15.5px] font-semibold sm:text-lg">{c.name}</h3><p className="line-clamp-3 text-[13.5px] text-mute sm:text-[15px]">{c.overview}</p><More label="View course" /></div>
    </Link>
  );
}
export function AreaCard({ href, icon, title, text }: { href?: string; icon: string; title: string; text: ReactNode }) {
  const inner = <><span className="grid size-11 place-items-center rounded-[14px] bg-gradient-to-br from-brand to-brand-2 text-white sm:size-[52px]"><Icon name={icon} className="size-6 sm:size-7" /></span>
    <h3 className="text-[15.5px] font-semibold sm:text-lg">{title}</h3><div className="text-[13.5px] text-mute sm:text-[15px]">{text}</div>{href && <More label="View" />}</>;
  return href ? <Link href={href} className={cardBase + ' gap-2.5 p-4 sm:p-5'}>{inner}</Link> : <div className={cardBase + ' gap-2.5 p-4 sm:p-5'}>{inner}</div>;
}
export const RelCard = ({ href, kicker, title, text }: { href: string; kicker: string; title: string; text: string }) =>
  <Link href={href} className={cardBase + ' gap-1.5 p-5'}><Tag>{kicker}</Tag><h3 className="text-lg font-semibold">{title}</h3><p className="text-[15px] text-mute">{text}</p><More label="Open" /></Link>;

export const Grid = ({ children, cols = 4, className = '' }: { children: ReactNode; cols?: 3 | 4 | 5; className?: string }) =>
  <div className={cx('grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-4 lg:grid-cols-3', cols === 4 && 'xl:grid-cols-4', cols === 5 && 'xl:grid-cols-5', className)}>{children}</div>;

export function StepsGrid() {
  return (
    <ol data-lsteps className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {LEARN_STEPS.map(([t, d], i) => (
        <li key={t} className="relative overflow-hidden rounded-[20px] border border-line bg-white p-4 shadow-card before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-brand before:to-brand-2 sm:p-5">
          <span className="mb-2 inline-grid h-[38px] min-w-[38px] place-items-center rounded-[14px] bg-ink px-2.5 font-display text-[15px] font-extrabold text-white sm:mb-3 sm:h-[46px] sm:min-w-[46px] sm:text-lg">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mb-1.5 text-lg font-semibold">{t}</h3><p className="m-0 text-[15px] text-mute">{d}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- partners (only Mr. Sanjay Patel has a photo) ---------- */
export function PartnersBlock() {
  const [a, ...rest] = SITE.partners;
  return (
    <div className="grid gap-5">
      <article data-pfeat className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-card md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <figure className="relative m-0 aspect-[1280/854] bg-gradient-to-br from-brand to-brand-2">
          <span className="absolute inset-0 grid place-items-center font-display text-[clamp(64px,9vw,110px)] font-extrabold text-white">SP</span>
          <picture><source type="image/webp" srcSet="/images/partners/sanjay-patel.webp" /><img src={'/' + ('photo' in a ? a.photo : '')} width={1280} height={854} alt={`${a.name}, Partner, EPIC Dairy Academy`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" /></picture>
        </figure>
        <div className="flex flex-col justify-center gap-2 p-5 md:p-9">
          <Tag>Featured Partner</Tag><h3 className="text-[clamp(26px,3vw,36px)] font-semibold">{a.name}</h3>
          <p className="font-semibold">Partner, EPIC Dairy Academy</p>
          <p className="text-mute">EPIC Dairy Academy is presented by NDC – Nirvi Dairy Consultancy, and teaches students, farmers and entrepreneurs how to make dairy products from milk – step by step.</p>
          <div className="mt-2"><WaButton href={WA.info()} label="Contact the Academy" /></div>
        </div>
      </article>
      <div className="grid gap-5 sm:grid-cols-2">
        {rest.map(p => <article data-pname key={p.name} className="rounded-2xl border border-line bg-white p-6 shadow-card"><Tag>Partner</Tag><h3 className="mt-2 text-2xl font-semibold">{p.name}</h3><p className="text-mute">Partner, EPIC Dairy Academy</p></article>)}
      </div>
    </div>
  );
}

/* ---------- NDC ---------- */
export function NdcLogo({ size, className = '', priority = false }: { size: number; className?: string; priority?: boolean }) {
  const f = SITE.ndc.logo + '-' + (size <= 96 ? 96 : size <= 192 ? 192 : 320);
  return <picture><source type="image/webp" srcSet={`/${f}.webp`} /><img src={`/${f}.png`} width={size} height={size} alt="NDC – Nirvi Dairy Consultancy logo" loading={priority ? 'eager' : 'lazy'} decoding="async" className={cx('rounded-full bg-white', className)} /></picture>;
}
export function NdcBand() {
  return (
    <section data-ndc-band aria-labelledby="ndc-band-h" className="band border-t-4 border-brand bg-gradient-to-br from-nf9 via-nf8 to-nf7 font-[family-name:var(--font-ndc-sans)] text-white">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-4 flex items-center gap-3.5"><NdcLogo size={96} className="size-[76px] shadow-[0_0_0_4px_rgba(255,255,255,.18)]" />
            <div><span className="block text-xs font-bold tracking-[.08em] text-[#bfe6cd] uppercase">Presented by</span><b className="block font-[family-name:var(--font-ndc-serif)] text-xl font-semibold">Nirvi Dairy Consultancy</b><small className="block text-[13.5px] font-semibold text-ngold-2">{SITE.ndc.tagline}</small></div></div>
          <h2 id="ndc-band-h" className="mb-2 font-[family-name:var(--font-ndc-serif)] text-[clamp(26px,3.4vw,44px)] font-semibold text-white">Explore Nirvi Dairy Consultancy</h2>
          <p className="mb-3 font-[family-name:var(--font-ndc-serif)] text-[clamp(17px,1.6vw,20px)] text-ngold-2">Professional Dairy Consultancy, Technology and Plant Development Solutions.</p>
          <p className="max-w-[60ch] text-[#d6eadd]">{NDC_DESC}</p>
          <div className="mt-5 flex flex-wrap gap-3"><ExtLink href={SITE.ndcWebsite} label="Visit Official Website" variant="gold" /><Link className="btn btn-outline-w" href="/nirvi-dairy-consultancy/">Explore NDC <Icon name="arrow" className="size-[18px]" /></Link></div>
        </div>
        <ul aria-label="NDC consultancy services" className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {NDC_SERVICES.slice(0, 6).map(([i, t, d]) => <li key={t} className="flex items-start gap-3 rounded-[18px] border border-white/15 bg-white/[.07] p-4"><Icon name={i} className="mt-0.5 size-[26px] text-ngold" /><div><b className="block text-[15px]">{t}</b><span className="block text-[13.5px] text-[#cfe5d7]">{d}</span></div></li>)}
        </ul>
      </div>
    </section>
  );
}

export const HOME_COURSES = COURSES.slice(0, 4);
export { cx };
