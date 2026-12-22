import { SITE } from '@/lib/data/site';
import { NDC_DESC, NDC_SERVICES, WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { Crumbs, ExtLink, Icon, NdcLogo, Picture, Ticks, WaButton } from '@/components/ui';

export const metadata = pageMeta('nirvi-dairy-consultancy', 'Nirvi Dairy Consultancy – Dairy Consultant in Gujarat | EPIC Dairy Academy',
  'Nirvi Dairy Consultancy (NDC): dairy consultancy for plant planning, product manufacturing, machinery selection, processing and dairy business development.', '/images/ndc/ndc-logo-320.png');

const N = SITE.ndc;
const serif = 'font-[family-name:var(--font-ndc-serif)] font-semibold text-nf9';
const Num = ({ n }: { n: number }) => <span className="mb-2.5 inline-block rounded-full bg-nmint px-3 py-1 text-sm font-semibold text-nf6">{String(n).padStart(2, '0')}</span>;
const NLead = ({ children }: { children: React.ReactNode }) => <p className="max-w-[62ch] text-base text-nmuted md:text-lg">{children}</p>;

/* the detail sections (content from the official NDC website) */
const SECTIONS: { id: string; title: string; lead: string; points: string[]; img?: string; icon?: string; alt?: string }[] = [
  { id: 'farm-setup', title: 'Dairy Farm Setup & Planning', lead: 'Farm concept, capacity, location assessment and scientific shed design – followed by herd and farm management.', icon: 'room',
    points: ['Farm concept, capacity and location assessment', 'Scientific cattle housing and shed design', 'Cattle selection, breeding protocol and herd health planning', 'Fodder & TMR planning, farm SOPs and staffing'] },
  { id: 'processing-plant', title: 'Dairy Processing Plant Consultancy', lead: 'End-to-end techno-commercial guidance – from feasibility studies and Detailed Project Reports (DPR) to commissioning and go-to-market.', img: '/' + SITE.photos.processing, alt: 'Dairy processing plant with stainless steel tanks (illustration)',
    points: ['Raw milk reception dock (RMRD) planning', 'Sizing pasteurization and homogenization lines', 'Utility infrastructure: steam boiler, chilling, water treatment, ETP', 'Automated CIP systems and statutory food safety clearances', 'Machinery vendor evaluation, installation supervision, trial batch commissioning and staff training'] },
  { id: 'product-development', title: 'Dairy Product Development', lead: 'Developing a new dairy product starts with its nutritional, sensory and shelf-life profile.', img: '/' + SITE.photos.products, alt: 'Assortment of dairy products (illustration)',
    points: ['Milk fat and SNF standardization', 'Selection of starter cultures or coagulants', 'Thermal processing parameters and trial batch testing', 'Yield optimization and barrier packaging selection', 'Liquid milk, fresh & vacuum-packed paneer, malai paneer, set curd, chaas, lassi, shrikhand, table butter, desi makhan, bilona ghee'] },
  { id: 'machinery-selection', title: 'Dairy Machinery Selection', lead: 'Machinery selection with utilities, CIP, packing and storage solutions, using food-grade SS304 / SS316 equipment.', img: '/images/plants/curd-plant.jpg', alt: 'Stainless steel dairy processing tanks (illustration)',
    points: ['Bulk milk coolers (BMC) and storage silos / tanks', 'Plate heat exchanger (PHE) / HTST pasteurizers and homogenizers', 'Cream separators, processing kettles and vats', 'Pouch and cup packaging machines', 'CIP systems and steam / refrigeration utilities'] },
  { id: 'plant-layout', title: 'Dairy Plant Layout & Engineering', lead: 'Civil layout engineering with strict hygienic zoning, planned for today and for future expansion.', img: '/' + SITE.photos.plantExterior, alt: 'Modern dairy plant building (illustration)',
    points: ['Hygienic zoning: raw, process, cleanroom packaging and cold stores', 'Hygienic flooring and drainage slopes', 'Sanitary process piping and valve matrix design', 'Utility load balancing and environmental compliance (ETP)', 'Modular expansion planning'] },
  { id: 'formulation-sop', title: 'Product Formulation & SOP', lead: 'Product recipes and standardization, with production SOPs and trained staff to run them.', img: '/' + SITE.photos.manufacturing, alt: 'Paneer, butter, cheese and cream (illustration)',
    points: ['Batch recipes for paneer, ghee, curd, lassi, shrikhand and new products', 'Texture enhancement and yield optimization', 'Production SOPs and operator training', 'Dairy staff planning'] },
  { id: 'quality-safety', title: 'Quality Testing & Food Safety', lead: 'Lab testing and quality systems that protect the product from milk procurement to the customer.', icon: 'flask',
    points: ['Fat/SNF, MBRT, acidity, alcohol and adulteration screening', 'QA/QC lab manuals', 'Precise temperature and holding-time control during pasteurization', 'Unbroken cold chain (2 °C to 4 °C) and automated CIP sanitation', 'FSSAI / HACCP food safety compliance'] }
];

export default function Ndc() {
  return (
    <div data-ndc-page className="bg-nmilk font-[family-name:var(--font-ndc-sans)] text-nink">
      <JsonLd data={pageLd('nirvi-dairy-consultancy')} />
      <section className="bg-[radial-gradient(900px_500px_at_85%_20%,rgba(52,195,116,.22),transparent_60%),linear-gradient(135deg,var(--color-nf9),var(--color-nf8)_60%,var(--color-nf7))] text-white">
        <div className="wrap grid items-center gap-6 py-7 md:gap-14 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
          <div>
            <div className="[&_a]:text-ngold-2 [&_nav]:text-[#cfe5d7]"><Crumbs items={[['/', 'Home'], ['', 'Nirvi Dairy Consultancy']]} /></div>
            <p className="m-0 text-[13px] font-bold tracking-[.06em] text-ngold-2 uppercase">{N.tagline}</p>
            <h1 className="mt-1.5 mb-2.5 font-[family-name:var(--font-ndc-serif)] text-[clamp(32px,4.4vw,58px)] leading-[1.05] font-semibold text-white">NIRVI DAIRY CONSULTANCY</h1>
            <p className="mb-3 font-[family-name:var(--font-ndc-serif)] text-[clamp(19px,2vw,26px)] text-white">{N.promise}</p>
            <p className="max-w-[62ch] text-[#d6eadd] md:text-lg">{N.about} {N.serving}</p>
            <div className="mt-5 flex flex-wrap gap-3"><ExtLink href={SITE.ndcWebsite} label="VISIT OFFICIAL NDC WEBSITE" variant="gold" className="min-h-[52px] px-6 tracking-wide" /><WaButton href={WA.consult()} label="Consultancy Enquiry" variant="outline-w" /></div>
            <p className="mt-4 max-w-[62ch] text-[13.5px] text-[#bfe6cd]">NDC and EPIC Dairy Academy are separate: NDC is the dairy consultancy; EPIC Dairy Academy is the education and training platform it presents.</p>
          </div>
          <div className="order-first w-36 justify-self-start lg:order-none lg:w-full lg:max-w-[340px] lg:justify-self-center"><NdcLogo size={320} priority className="h-auto w-full shadow-[0_30px_70px_-30px_rgba(0,0,0,.6),0_0_0_8px_rgba(255,255,255,.12)]" /></div>
        </div>
      </section>

      <section className="py-9 md:py-20"><div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div><Num n={1} /><h2 className={serif + ' mb-3 text-[clamp(26px,3vw,40px)]'}>About Nirvi Dairy Consultancy</h2><NLead>{NDC_DESC}</NLead><p className="mt-3">{N.about} {N.promise} {N.serving}</p></div>
        <div className="overflow-hidden rounded-3xl border border-[#e3f1e8] bg-white shadow-[0_20px_50px_-30px_rgba(10,119,70,.5)]">
          <picture><source type="image/webp" srcSet="/images/partners/sanjay-patel.webp" /><img src="/images/partners/sanjay-patel.jpg" width={1280} height={854} alt={`${N.founder.name}, ${N.founder.role}`} loading="lazy" decoding="async" className="aspect-[1280/854] w-full object-cover" /></picture>
          <div className="p-5 md:px-6"><span className="inline-block rounded-full bg-ncream px-2.5 py-0.5 text-[12.5px] font-bold text-[#8a5a00]">Founder</span>
            <h3 className={serif + ' mt-2 text-2xl'}>{N.founder.name}</h3><p className="m-0 mb-1.5 font-bold text-nf6">{N.founder.role}</p><p>{N.founder.note}</p><p className="mt-1.5 text-sm text-nmuted">{N.founder.focus}</p></div>
        </div>
      </div></section>

      <section className="bg-nmint-2 py-9 md:py-20"><div className="wrap">
        <Num n={2} /><h2 className={serif + ' mb-2 text-[clamp(26px,3vw,40px)]'}>Dairy Consultancy Services</h2><NLead>Complete consultancy across the dairy value chain – from the farm to the dairy brand.</NLead>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {NDC_SERVICES.map(([i, t, d]) => <div key={t} className="rounded-3xl border border-[#dcefe3] bg-white p-5 shadow-[0_10px_40px_-20px_rgba(13,31,22,.25)] md:p-6"><span className="mb-3 grid size-[52px] place-items-center rounded-2xl bg-gradient-to-br from-nf6 to-nleaf text-white"><Icon name={i} className="size-[26px]" /></span><h3 className={serif + ' mb-1.5 text-[19px]'}>{t}</h3><p className="m-0 text-[15px] text-nmuted">{d}</p></div>)}
        </div>
      </div></section>

      {SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={(i % 2 ? 'bg-nmint-2' : 'bg-nmilk') + ' py-9 md:py-20'}><div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className={i % 2 ? 'lg:order-2' : ''}><Num n={i + 3} /><h2 className={serif + ' mb-3 text-[clamp(26px,3vw,40px)]'}>{s.title}</h2><NLead>{s.lead}</NLead><div className="mt-3.5"><Ticks items={s.points} ndc /></div></div>
          {s.img ? <figure className="m-0 aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_20px_50px_-30px_rgba(10,119,70,.55)]"><Picture src={s.img} alt={s.alt!} sizes="(max-width: 1023px) 92vw, 46vw" /></figure>
            : <div aria-hidden="true" className="grid aspect-[4/3] place-items-center rounded-3xl border border-[#d5ecdd] bg-gradient-to-br from-nmint to-white"><Icon name={s.icon!} className="size-1/3 text-nf6 [stroke-width:1.2]" /></div>}
        </div></section>
      ))}

      <section id="contact-ndc" className="py-9 md:py-20"><div className="wrap">
        <Num n={10} /><h2 className={serif + ' mb-2 text-[clamp(26px,3vw,40px)]'}>Contact NDC</h2><NLead>Talk to Nirvi Dairy Consultancy about your dairy farm, plant or product.</NLead>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {([[WA.consult(), 'wa', 'Consultancy enquiry on WhatsApp', `${SITE.phone} · via EPIC Dairy Academy`, true], [N.phoneLink, 'call', 'NDC office (call)', `${N.phone} · ${N.hours}`, false], [`mailto:${N.email}`, 'mail', 'NDC email', N.email, false], [N.instagram, 'instagram', 'NDC Instagram', '@nirvi_dairy_consultancy', true]] as const).map(([h, i, t, d, ext]) => (
            <a key={t} href={h} {...(ext ? { target: '_blank', rel: 'noopener' } : {})} className="flex items-start gap-3 rounded-[18px] border border-[#dcefe3] bg-white p-4 text-nink no-underline hover:border-nf6"><Icon name={i} className="mt-0.5 size-6 text-nf6" /><div className="min-w-0"><b className="block">{t}</b><span className="block text-sm break-all text-nmuted">{d}</span></div></a>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-3xl bg-gradient-to-br from-nf9 to-nf7 px-5 py-4 text-white">
          <NdcLogo size={96} className="size-16" /><div className="min-w-[240px] flex-1"><b className="block font-[family-name:var(--font-ndc-serif)] text-[19px] font-semibold">Visit the official Nirvi Dairy Consultancy website</b><span className="text-sm text-[#cfe5d7]">{SITE.ndcWebsite.replace(/^https?:\/\//, '')}</span></div>
          <ExtLink href={SITE.ndcWebsite} label="VISIT OFFICIAL NDC WEBSITE" variant="gold" className="w-full sm:w-auto" />
        </div>
        <p className="mt-3 text-sm text-nmuted">NDC details on this page are taken from the official NDC website.</p>
      </div></section>
    </div>
  );
}
