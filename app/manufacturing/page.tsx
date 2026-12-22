import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/lib/data/products';
import { SITE } from '@/lib/data/site';
import { LEARN_STEPS, WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { EnquireBand, Flow, Icon, Notice, PageHead, Photo, SectionHead, StepsGrid, WaButton } from '@/components/ui';

export const metadata = pageMeta('manufacturing', 'Dairy Manufacturing Process – Step by Step | EPIC Dairy Academy', 'Learn every step of dairy manufacturing – milk testing, standardization, pasteurization, ingredients, product making, quality testing, packaging and storage.', '/' + SITE.photos.manufacturing);

export default function Manufacturing() {
  return (
    <>
      <JsonLd data={pageLd('manufacturing')} />
      <PageHead crumbs={[['', 'Manufacturing Process']]} title="Learn Every Step of Dairy Manufacturing" lead="How milk becomes dairy products – the eight learning steps behind every product, and the step-by-step route for each one."
        side={<Photo src={'/' + SITE.photos.manufacturing} alt="Fresh paneer, butter, cheese and cream (illustration)" wide priority />}>
        <div className="mt-5 flex flex-wrap gap-3"><a className="btn btn-pri" href="#routes">Product process routes</a><WaButton href={WA.general()} label="Join a Course" variant="ghost" /></div>
      </PageHead>
      <section className="band pt-7"><div className="wrap">
        <h2 className="mb-4 text-[clamp(24px,3vw,36px)] font-bold">The eight steps of dairy product manufacturing</h2>
        <Flow items={LEARN_STEPS.map(x => x[0])} />
        <div className="mt-6"><StepsGrid /></div>
        <div className="mt-5"><Notice /></div>
      </div></section>
      <section id="routes" className="band scroll-mt-[150px] bg-soft"><div className="wrap">
        <SectionHead title="Process route for every product" lead="Open a product for the full step-by-step lesson with ingredients, temperatures, quality tests, packaging and troubleshooting." />
        {CATEGORIES.map(c => (
          <div key={c.id}><h3 className="mt-6 mb-3 text-[22px] font-semibold">{c.name}</h3>
            <div className="grid gap-3 lg:grid-cols-2">{PRODUCTS.filter(p => p.cat === c.id).map(p => (
              <Link key={p.id} href={`/product-${p.id}/`} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-3.5 text-inherit no-underline hover:border-brand">
                <b className="font-display text-lg">{p.name}</b><Flow items={p.flow} small /><span className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark">Full process <Icon name="arrow" className="size-4" /></span>
              </Link>))}</div></div>
        ))}
      </div></section>
      <EnquireBand title="Learn these processes hands-on" lead="Ask about our practical dairy training programmes." href={WA.general()} label="Course Enquiry" />
    </>
  );
}
