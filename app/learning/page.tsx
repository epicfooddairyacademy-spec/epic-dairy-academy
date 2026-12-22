import Link from 'next/link';
import { FAQS, RESOURCES } from '@/lib/data/learn';
import { PRODUCTS } from '@/lib/data/products';
import { SITE } from '@/lib/data/site';
import { WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import ArticleBrowser from '@/components/ArticleBrowser';
import { Icon, PageHead, Photo, SectionHead } from '@/components/ui';

export const metadata = pageMeta('learning', 'Dairy Learning Centre | EPIC Dairy Academy', 'Dairy study notes, practical guides, process flowcharts and FAQs on milk chemistry, microbiology, processing, quality testing, food safety and dairy business.', '/' + SITE.photos.learning);

const res = 'flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-3 text-inherit no-underline hover:border-brand';
export default function Learning() {
  return (
    <>
      <JsonLd data={pageLd('learning')} />
      <PageHead crumbs={[['', 'Learning Centre']]} title="Learning centre" lead="Articles, study notes, practical guides, process flowcharts and answers to common questions – written for beginners." side={<Photo src={'/' + SITE.photos.learning} alt="Dairy products" wide priority />} />
      <section className="band pt-7"><div className="wrap"><ArticleBrowser /></div></section>
      <section className="band bg-soft"><div className="wrap">
        <SectionHead title="Process flowcharts" lead="Every product page has a flow diagram. Jump straight to one:" />
        <div className="flex flex-wrap gap-2">{PRODUCTS.map(p => <Link key={p.id} href={`/product-${p.id}/#s-flow`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white py-0 pr-4 pl-2 text-sm font-semibold no-underline hover:border-brand"><span className="grid size-[30px] place-items-center rounded-full bg-brand-light text-brand-dark"><Icon name={p.icon} className="size-4" /></span>{p.name}</Link>)}</div>
      </div></section>
      <section className="band"><div className="wrap grid gap-8 md:grid-cols-2">
        <div><h2 className="mb-1 text-[26px] font-bold">Study material on request</h2><p className="mb-3 text-sm text-mute">Tap any item to request it on WhatsApp.</p>
          <div className="grid gap-2.5">{RESOURCES.pdfs.map(v => <a key={v} className={res} href={WA.material(v)} target="_blank" rel="noopener"><Icon name="doc" className="size-[22px] text-brand" /><span>{v}</span><em className="ml-auto rounded-full bg-brand-light px-2.5 py-0.5 text-[12.5px] not-italic text-brand-dark">Request</em></a>)}</div></div>
        <div><h2 className="mb-1 text-[26px] font-bold">Dairy videos</h2><p className="mb-3 text-sm text-mute">Follow the academy on Instagram for dairy process videos and updates.</p>
          <div className="grid gap-2.5">{RESOURCES.videos.map(v => <a key={v} className={res} href={SITE.instagram} target="_blank" rel="noopener"><Icon name="play" className="size-[22px] text-brand" /><span>{v}</span><em className="ml-auto rounded-full bg-brand-light px-2.5 py-0.5 text-[12.5px] not-italic text-brand-dark">Instagram</em></a>)}</div></div>
      </div></section>
      <section className="band bg-brand-xlight"><div className="wrap"><h2 className="mb-5 text-[clamp(24px,3vw,36px)] font-bold">Frequently asked questions</h2>
        {FAQS.map(([q, a]) => <details key={q} className="faq mb-2.5 rounded-2xl border border-line bg-white px-5"><summary className="flex cursor-pointer justify-between gap-3 py-4 font-semibold">{q}</summary><p className="pb-4 text-mute">{a}</p></details>)}
      </div></section>
    </>
  );
}
