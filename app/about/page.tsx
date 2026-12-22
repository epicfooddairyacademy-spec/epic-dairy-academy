import { WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { Box, Crumbs, EnquireBand, Lead, Ticks } from '@/components/ui';

export const metadata = pageMeta('about', 'About EPIC Dairy Academy | EPIC Dairy Academy', 'About EPIC Dairy Academy – a dairy education platform by NDC – Nirvi Dairy Consultancy for students, dairy farmers, plant operators and dairy entrepreneurs.');

export default function About() {
  return (
    <>
      <JsonLd data={pageLd('about')} />
      <section className="bg-gradient-to-b from-brand-xlight to-white"><div className="wrap grid items-center gap-6 py-6 md:grid-cols-2 md:gap-12 md:py-14">
        <div><Crumbs items={[['/', 'Home'], ['', 'About Academy']]} /><h1 className="mb-3 text-[clamp(28px,4.4vw,52px)] font-bold tracking-tight">About EPIC Dairy Academy</h1>
          <Lead>An educational platform that teaches how to make every dairy product from milk – step by step. Everything is written so that a small dairy farmer can understand it.</Lead></div>
        <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-6 text-white md:p-10"><p className="mb-2 font-display text-[15px] font-semibold opacity-90">Our mission</p><p className="m-0 font-display text-xl leading-tight font-semibold md:text-3xl">To make dairy technology easy and accessible for every student, dairy farmer and dairy entrepreneur.</p></div>
      </div></section>
      <section className="band"><div className="wrap">
        <h2 className="mb-5 text-[clamp(24px,3vw,36px)] font-bold">Who the academy is for and what it provides</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <Box title="Who is it for?"><Ticks items={['Dairy technology students', 'Small dairy farmers', 'New dairy entrepreneurs', 'Dairy plant operators', 'People who want to start a dairy processing business', 'Anyone interested in dairy products']} /></Box>
          <Box title="Questions we answer"><Ticks items={['What can we manufacture from milk?', 'How is each dairy product manufactured?', 'Which ingredients and formulations does each product need?', 'Which temperatures, timings and quality tests matter?', 'How can someone start making dairy products commercially?', 'What are the production processes and quality standards?']} /></Box>
          <Box title="What the academy provides"><Ticks items={['Knowledge of dairy processing and manufacturing', 'Ingredients, formulations, temperatures and timings', 'Quality testing, packaging and storage', 'Product troubleshooting and commercial production knowledge', 'Courses and training']} /></Box>
        </div>
        <div className="mt-4"><Box title="Presented by NDC – Nirvi Dairy Consultancy"><p>EPIC Dairy Academy is the educational platform presented by NDC – Nirvi Dairy Consultancy, based in Dantali, Kalol, Gandhinagar, Gujarat. NDC offers dairy consultancy; the academy focuses on teaching dairy product manufacturing.</p><p className="mt-2.5 font-semibold">EPIC DAIRY ACADEMY – Learn the Science. Master the Process. Create Dairy Products.</p></Box></div>
      </div></section>
      <EnquireBand title="Want to know more about the academy?" href={WA.info()} label="Request More Information" />
    </>
  );
}
