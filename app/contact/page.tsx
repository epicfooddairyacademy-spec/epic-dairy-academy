import { SITE } from '@/lib/data/site';
import { WA } from '@/lib/helpers';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/ContactForm';
import { Icon, PageHead } from '@/components/ui';

export const metadata = pageMeta('contact', 'Contact EPIC Dairy Academy | EPIC Dairy Academy', 'Contact EPIC Dairy Academy on WhatsApp or call +91 9328868261, email epicfooddairyacademy@gmail.com. Dantali, Kalol, Gandhinagar, Gujarat.');

const row = 'flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 text-inherit no-underline hover:border-brand';
export default function Contact() {
  return (
    <>
      <JsonLd data={pageLd('contact')} />
      <PageHead crumbs={[['', 'Contact Us']]} title="Contact EPIC Dairy Academy" lead="Fill in the form and it opens WhatsApp with your enquiry ready to send. You can also call, email or message us directly." />
      <section className="band pt-7"><div className="wrap grid items-start gap-8 md:grid-cols-2 md:gap-12">
        <ContactForm />
        <div className="grid gap-3">
          <a className={row} href={WA.general()} target="_blank" rel="noopener"><Icon name="wa" className="mt-0.5 size-6 text-brand" /><div className="min-w-0"><b>WhatsApp</b><br />{SITE.phone}</div></a>
          <a className={row} href={SITE.phoneLink}><Icon name="call" className="mt-0.5 size-6 text-brand" /><div className="min-w-0"><b>Call</b><br />{SITE.phone}</div></a>
          <a className={row} href={`mailto:${SITE.email}`}><Icon name="mail" className="mt-0.5 size-6 text-brand" /><div className="min-w-0 break-all"><b>Email</b><br />{SITE.email}</div></a>
          <a className={row} href={SITE.instagram} target="_blank" rel="noopener"><Icon name="instagram" className="mt-0.5 size-6 text-brand" /><div className="min-w-0"><b>Instagram</b><br />@{SITE.instagramHandle}</div></a>
          <a className={row} href={SITE.mapLink} target="_blank" rel="noopener"><Icon name="pin" className="mt-0.5 size-6 text-brand" /><div className="min-w-0"><b>Address</b><br />{SITE.address.map(l => <span key={l} className="block">{l}</span>)}<span className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-brand-dark">Open in Google Maps <Icon name="arrow" className="size-4" /></span></div></a>
        </div>
      </div></section>
    </>
  );
}
