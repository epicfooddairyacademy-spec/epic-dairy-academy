import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/lib/data/products';
import { P, WA, article, catName, clip, course, courseFor, coursePhoto, DETAIL_SLUGS, firstSentence, lcatName, machineName, PRODUCT_COURSE, productPhoto, shortName } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { Box, DSec, EnquireBand, Flow, Grid, Notice, PageHead, Photo, ProductCard, RelCard, Ticks, Toc, WaButton } from '@/components/ui';

/* one route for /product-…/, /course-…/ and /article-…/ – the same addresses as the previous site */
export const dynamicParams = false;
export function generateStaticParams() { return DETAIL_SLUGS().map(slug => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug.startsWith('product-')) { const p = P[slug.slice(8)]; return pageMeta(slug, `How to Make ${shortName(p.name)} – Step-by-Step Process | EPIC Dairy Academy`, clip(`${firstSentence(p.intro)} Learn the ingredients, step-by-step method, temperatures, quality tests, packaging and storage.`), productPhoto(p.id)); }
  if (slug.startsWith('course-')) { const c = course(slug.slice(7))!; return pageMeta(slug, `${c.name}${/Training$/.test(c.name) ? ' Course' : ' – Dairy Course'} | EPIC Dairy Academy`, clip(c.overview), coursePhoto(c.id)); }
  const a = article(slug.slice(8))!; return pageMeta(slug, `${a.title} | EPIC Dairy Academy`, clip(a.body.map(x => x[1]).join(' ')));
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  if (slug.startsWith('product-')) return <ProductPage id={slug.slice(8)} />;
  if (slug.startsWith('course-')) return <CoursePage id={slug.slice(7)} />;
  if (slug.startsWith('article-')) return <ArticlePage id={slug.slice(8)} />;
  notFound();
}

const Big = ({ children }: { children: React.ReactNode }) => <p className="max-w-[70ch] text-base leading-relaxed md:text-lg">{children}</p>;
const Related = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="band"><div className="wrap"><h2 className="mb-5 text-[clamp(24px,2.6vw,32px)] font-bold">{title}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div></div></section>;

function ProductPage({ id }: { id: string }) {
  const p = P[id]; if (!p) notFound();
  const k = course(courseFor(id))!;
  const S: [string, string, React.ReactNode][] = [
    ['s-intro', 'Introduction', <Big key="1">{p.intro}</Big>],
    ['s-what', 'What is this product?', <Big key="2">{p.what}</Big>],
    ['s-raw', 'Raw materials required', <Ticks key="3" items={p.raw} />],
    ['s-milkq', 'Milk quality requirements', <Ticks key="4" items={p.milkQ} />],
    ['s-steps', 'Manufacturing process, step by step', <ol key="5" className="steps">{p.steps.map(([a, b]) => <li key={a}><div><b className="block font-display text-[17px]">{a}</b><span className="text-mute">{b}</span></div></li>)}</ol>],
    ['s-flow', 'Process flow diagram', <Flow key="6" items={p.flow} />],
    ['s-mach', 'Equipment used', <table key="7" className="tbl stack"><thead><tr><th>Equipment</th><th>What it does when making {p.name}</th></tr></thead><tbody>{p.machines.map(([m, role]) => <tr key={m}><td data-l="Equipment" className="font-semibold">{machineName(m)}</td><td data-l="What it does">{role}</td></tr>)}</tbody></table>],
    ['s-temp', 'Processing temperature and time', <div key="8"><Notice /><table className="tbl stack mt-3.5"><thead><tr><th>Stage</th><th>Illustrative value</th></tr></thead><tbody>{p.temps.map(([a, b]) => <tr key={a}><td data-l="Stage">{a}</td><td data-l="Value" className="font-semibold">{b}</td></tr>)}</tbody></table></div>],
    ['s-tests', 'Quality testing', <Ticks key="9" items={p.tests} />],
    ['s-pack', 'Packaging methods', <Ticks key="10" items={p.pack} />],
    ['s-store', 'Storage conditions and shelf life', <div key="11" className="grid gap-4 sm:grid-cols-2"><Box title="Storage conditions"><p>{p.storage.cond}</p></Box><Box title="Shelf life"><p>{p.storage.life}</p></Box></div>],
    ['s-mist', 'Common manufacturing mistakes', <Box key="12" warn><Ticks items={p.mistakes} /></Box>],
    ['s-small', 'Small-scale production setup', <Ticks key="13" items={p.small} />],
    ['s-comm', 'Commercial-scale production setup', <Ticks key="14" items={p.commercial} />]
  ];
  const others = PRODUCTS.filter(x => x.cat === p.cat && x.id !== id).slice(0, 4);
  return (
    <>
      <JsonLd data={pageLd('product-' + id)} />
      <PageHead crumbs={[['/products/', 'Dairy Products'], ['', p.name]]} title={p.name} lead={p.intro} side={<Photo src={productPhoto(id)} alt={p.name} priority />}>
        <div className="mt-5 flex flex-wrap gap-2 sm:gap-3"><a className="btn btn-pri" href="#s-steps">Manufacturing process</a><a className="btn btn-sec" href="#s-raw">Ingredients</a><WaButton href={WA.product(p.name)} label="Training Enquiry" variant="ghost" /></div>
      </PageHead>
      <Toc items={S.map(([a, b]) => [a, b])} />
      <div className="wrap">{S.map(([sid, title, body], i) => <DSec key={sid} id={sid} n={i + 1} title={title}>{body}</DSec>)}</div>
      <Related title={`Continue learning about ${p.name}`}>
        <RelCard href={`/course-${k.id}/`} kicker="Course" title={k.name} text={k.overview} />
        <RelCard href="/manufacturing/" kicker="Manufacturing process" title="Learn every step of dairy manufacturing" text="From milk reception and testing to packaging and storage – the eight steps behind every dairy product." />
        <RelCard href="/learning/" kicker="Learning Centre" title="Dairy study notes and guides" text="Milk chemistry, microbiology, quality testing and food safety explained simply." />
      </Related>
      <EnquireBand title={`Want to make ${p.name} commercially?`} lead="Ask EPIC Dairy Academy about hands-on training in making it step by step." href={WA.product(p.name)} label="Dairy Product Training Enquiry" />
      {others.length > 0 && <section className="band"><div className="wrap"><h2 className="mb-5 text-[26px] font-bold">More {catName(p.cat).toLowerCase()}</h2><Grid>{others.map(x => <ProductCard key={x.id} id={x.id} />)}</Grid></div></section>}
    </>
  );
}

function CoursePage({ id }: { id: string }) {
  const c = course(id); if (!c) notFound();
  const prods = id === 'basic-dairy-technology' ? ['pasteurized-milk', 'curd', 'paneer', 'ghee'] : Object.keys(PRODUCT_COURSE).filter(x => PRODUCT_COURSE[x] === id);
  return (
    <>
      <JsonLd data={pageLd('course-' + id)} />
      <PageHead crumbs={[['/courses/', 'Courses'], ['', c.name]]} title={c.name} lead={c.overview} side={<Photo src={coursePhoto(id)} alt={c.name} wide priority />}>
        <div className="mt-5"><WaButton href={WA.course(c.name)} label="Course Enquiry" /></div>
      </PageHead>
      <div className="wrap">
        <DSec id="c1" n={1} title="Course overview"><Big>{c.overview}</Big></DSec>
        <DSec id="c2" n={2} title="What you will learn"><Ticks items={c.learn} /></DSec>
        <DSec id="c3" n={3} title="Course syllabus"><ol className="steps">{c.syllabus.map(s => <li key={s}><div><b className="font-display text-[17px]">{s}</b></div></li>)}</ol></DSec>
        <DSec id="c4" n={4} title="Duration and training mode"><Big>Batch dates, duration and training mode are shared on enquiry.</Big><WaButton href={WA.course(c.name)} label="Ask about the next batch" variant="sec" className="mt-3" /></DSec>
        <DSec id="c5" n={5} title="Eligibility"><Big>{c.eligibility}</Big></DSec>
        <DSec id="c6" n={6} title="Certificate"><Big>Ask the academy on WhatsApp about certification for this course.</Big></DSec>
      </div>
      {prods.length > 0 && <Related title="Product lessons for this course">{prods.map(x => <RelCard key={x} href={`/product-${x}/`} kicker="Product lesson" title={P[x].name} text={firstSentence(P[x].intro)} />)}</Related>}
      <EnquireBand title="Interested in this course?" href={WA.course(c.name)} label="Course Enquiry" />
    </>
  );
}

function ArticlePage({ id }: { id: string }) {
  const a = article(id); if (!a) notFound();
  return (
    <>
      <JsonLd data={pageLd('article-' + id)} />
      <PageHead crumbs={[['/learning/', 'Learning Centre'], ['', a.title]]} title={a.title}><span className="rounded-full bg-brand-light px-2.5 py-1 text-[12.5px] font-semibold text-brand-dark">{a.type} · {lcatName(a.cat)}</span></PageHead>
      <div className="wrap">{a.body.map(([h, b], i) => <DSec key={h} id={'a' + i} n={i + 1} title={h}><Big>{b}</Big></DSec>)}</div>
      <section className="band bg-brand-xlight"><div className="wrap"><Link className="btn btn-sec" href="/learning/">Back to Learning Centre</Link></div></section>
    </>
  );
}
