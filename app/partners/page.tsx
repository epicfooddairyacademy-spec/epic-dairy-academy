import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { NdcBand, PageHead, PartnersBlock } from '@/components/ui';

export const metadata = pageMeta('partners', 'Our Partners | EPIC Dairy Academy', 'Meet the partners of EPIC Dairy Academy: Mr. Sanjay Patel, Mr. Amit Bhagat and Mr. Rohit Sharma.', '/images/partners/sanjay-patel.jpg');

export default function Partners() {
  return (
    <>
      <JsonLd data={pageLd('partners')} />
      <PageHead crumbs={[['', 'Our Partners']]} title="Our Partners" lead="The people behind EPIC Dairy Academy." />
      <section className="band"><div className="wrap"><h2 className="sr-only">Partners of EPIC Dairy Academy</h2><PartnersBlock /></div></section>
      <NdcBand />
    </>
  );
}
