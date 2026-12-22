import { COURSES } from '@/lib/data/learn';
import { SITE } from '@/lib/data/site';
import { WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { CourseCard, PageHead, Photo, WaButton } from '@/components/ui';

export const metadata = pageMeta('courses', 'Dairy Courses and Training | EPIC Dairy Academy', 'Practical dairy courses: dairy technology basics, paneer, ghee, curd and lassi manufacturing, dairy plant operation and dairy entrepreneurship.', '/' + SITE.photos.processing);

export default function Courses() {
  return (
    <>
      <JsonLd data={pageLd('courses')} />
      <PageHead crumbs={[['', 'Courses']]} title="Courses and training" lead="Practical courses for students, farmers, dairy workers and entrepreneurs. Ask on WhatsApp for batch dates, duration, training mode and fees." side={<Photo src={'/' + SITE.photos.processing} alt="Dairy training" wide priority />}>
        <div className="mt-5"><WaButton href={WA.admission()} label="Admission Enquiry" /></div>
      </PageHead>
      <section className="band"><div className="wrap"><h2 className="mb-5 text-[clamp(24px,3vw,36px)] font-bold">All dairy courses</h2>
        <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:gap-4 lg:grid-cols-3">{COURSES.map(c => <CourseCard key={c.id} c={c} />)}</div></div></section>
    </>
  );
}
