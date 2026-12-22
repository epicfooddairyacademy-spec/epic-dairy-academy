import Link from 'next/link';
import { SITE } from '@/lib/data/site';
import { LEARN_AREAS } from '@/lib/data/learn';
import { HERO_CHIPS, HOME_PRODUCTS, P, WA, shortName } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { AreaCard, CourseCard, EnquireBand, Grid, HOME_COURSES, Icon, Kicker, Lead, MakeCard, NdcBand, PartnersBlock, Picture, SectionHead, StepsGrid, Ticks, WaButton } from '@/components/ui';

export const metadata = pageMeta('', 'EPIC Dairy Academy – Learn Dairy Technology, Master Every Dairy Product',
  'Learn how to make paneer, ghee, curd, lassi, butter, cheese, ice cream and 30 dairy products from milk – step by step. Practical dairy courses in Gujarat.');

export default function Home() {
  return (
    <>
      <JsonLd data={pageLd('')} />
      {/* hero: text left, product photo right (stacked on phones) */}
      <section id="hero" className="overflow-hidden bg-gradient-to-b from-white to-brand-xlight">
        <div className="wrap grid items-center gap-6 py-6 md:grid-cols-2 md:gap-12 md:py-12 xl:min-h-[min(720px,calc(100svh-139px))] xl:gap-16">
          <div>
            <span className="mb-2.5 block max-w-[60ch] text-sm font-semibold text-brand-dark">EPIC DAIRY ACADEMY – Learn How to Make Every Dairy Product from Milk</span>
            <h1 className="mb-4 text-[clamp(29px,4.1vw,68px)] leading-[1.04] font-bold tracking-tight">Learn Dairy Technology. Master Every Dairy Product.</h1>
            <p className="my-4 border-l-4 border-brand pl-3.5 text-base font-medium text-ink-2 md:text-xl">Learn how to transform milk into high-quality dairy products with practical manufacturing knowledge, formulations, processes and expert guidance.</p>
            <Lead>From milk processing to finished products, discover how every dairy product is made – explained step by step.</Lead>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link className="btn btn-pri" href="/products/">Explore Dairy Products</Link>
              <Link className="btn btn-sec" href="/manufacturing/">Learn Manufacturing Process</Link>
              <WaButton href={WA.admission()} label="Join Our Academy" variant="ghost" />
            </div>
            <div data-quick className="mt-4 flex flex-wrap gap-2 md:mt-6">
              {HERO_CHIPS.map(id => <Link key={id} href={`/product-${id}/`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white py-0 pr-4 pl-2 text-sm font-semibold no-underline hover:border-brand md:min-h-11 md:text-[15px]"><span className="grid size-[30px] place-items-center rounded-full bg-brand-light text-brand-dark"><Icon name={P[id].icon} className="size-4" /></span>{shortName(P[id].name)}</Link>)}
            </div>
          </div>
          <div data-hero-art className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgba(200,90,0,.45)] md:aspect-[4/3] md:rounded-[32px]">
            <Picture src={'/' + SITE.photos.hero} alt="Fresh paneer, butter, cheese and cream prepared on a stainless steel table (illustration)" sizes="(max-width: 767px) 92vw, 50vw" priority className="absolute inset-0" />
          </div>
        </div>
      </section>

      <section className="band"><div className="wrap">
        <SectionHead kicker="Dairy Products" title="Discover What You Can Make from Milk" lead="Choose a product and learn exactly how it is made – ingredients, step-by-step method, temperatures, quality tests, packaging and storage." action={<Link className="btn btn-sec" href="/products/">All 30 dairy products</Link>} />
        <Grid cols={5}>{HOME_PRODUCTS.map(id => <MakeCard key={id} id={id} />)}</Grid>
      </div></section>

      <section className="band bg-brand-xlight"><div className="wrap">
        <SectionHead kicker="Manufacturing Process" title="Learn Every Step of Dairy Manufacturing" lead="Every dairy product follows the same learning path – from the first test of raw milk to the finished product on the shelf." action={<Link className="btn btn-pri" href="/manufacturing/">Learn Manufacturing Process</Link>} />
        <StepsGrid />
      </div></section>

      <section className="band"><div className="wrap grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <div><Kicker>About Academy</Kicker><h2 className="mb-3 text-[clamp(24px,3.6vw,42px)] font-bold tracking-tight">About EPIC Dairy Academy</h2>
          <Lead className="mb-4">EPIC Dairy Academy teaches people how to make every dairy product from milk – step by step. It is the educational platform presented by NDC – Nirvi Dairy Consultancy.</Lead>
          <Ticks items={['30 dairy products, each with a full step-by-step manufacturing lesson', 'Ingredients, formulations, temperatures and timings', 'Quality testing, packaging, storage and troubleshooting', 'Courses for students, farmers, dairy workers and entrepreneurs']} />
          <Link className="btn btn-sec mt-5" href="/about/">About Academy</Link></div>
        <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-6 text-white md:p-10"><p className="mb-2 font-display text-[15px] font-semibold opacity-90">Our mission</p><p className="m-0 font-display text-xl leading-tight font-semibold md:text-3xl">To make dairy technology easy and accessible for every student, dairy farmer and dairy entrepreneur.</p></div>
      </div></section>

      <section className="band bg-soft"><div className="wrap">
        <SectionHead title="What will you learn?" lead="Everything you need to turn milk into high-quality dairy products." />
        <Grid>{LEARN_AREAS.map(a => <AreaCard key={a.name} href={a.go === 'home' ? '/' : `/${a.go}/`} icon={a.icon} title={a.name} text={a.d} />)}</Grid>
      </div></section>

      <section className="band bg-brand-xlight"><div className="wrap">
        <SectionHead title="Courses and training" action={<Link className="btn btn-sec" href="/courses/">Explore Courses</Link>} />
        <Grid>{HOME_COURSES.map(c => <CourseCard key={c.id} c={c} />)}</Grid>
      </div></section>

      <section className="band"><div className="wrap"><SectionHead kicker="Our Partners" title="The people behind the academy" /><PartnersBlock /></div></section>
      <NdcBand />
      <EnquireBand title="Learn the Science. Master the Process. Create Dairy Products." lead="Send us a message on WhatsApp – we reply with course details, batch dates and fees." href={WA.general()} label="Enquire on WhatsApp" />
    </>
  );
}
