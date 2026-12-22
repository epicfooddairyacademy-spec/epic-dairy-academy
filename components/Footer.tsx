import Link from 'next/link';
import { SITE } from '@/lib/data/site';
import { WA } from '@/lib/helpers';
import { Icon, NdcLogo } from './ui';

export default function Footer() {
  const fl = 'block py-1.5 text-[#cfcfcf] no-underline hover:text-brand-2';
  return (
    <>
      <footer className="bg-ink pt-14 pb-24 text-[#cfcfcf]">
        <div className="wrap">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/" aria-label="EPIC Dairy Academy – home" className="inline-block rounded-2xl bg-white px-3.5 py-2.5"><img data-flogo src="/images/brand/logo-header.png" width={386} height={200} alt="EPIC Dairy Academy logo" loading="lazy" className="h-[84px] w-auto" /></Link>
                <Link href="/nirvi-dairy-consultancy/" aria-label="NDC – Nirvi Dairy Consultancy" className="rounded-full bg-white p-1.5"><NdcLogo size={192} className="size-[84px]" /></Link>
              </div>
              <p className="mt-3 font-display text-base font-bold text-white">EPIC DAIRY ACADEMY<br /><span className="font-sans text-sm font-medium text-[#bdbdbd]">By NDC – Nirvi Dairy Consultancy</span></p>
              <ul className="mt-4 grid list-none gap-1.5 p-0 text-[15px]">
                <li><span className="font-semibold text-white">Email:</span> <a className="break-all text-[#cfcfcf]" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li><span className="font-semibold text-white">Phone:</span> <a className="text-[#cfcfcf]" href={SITE.phoneLink}>{SITE.phone}</a></li>
                <li><span className="font-semibold text-white">WhatsApp:</span> <a className="text-[#cfcfcf]" href={WA.general()} target="_blank" rel="noopener">{SITE.phone}</a></li>
                <li><span className="font-semibold text-white">Address:</span> {SITE.address.join(' ')}</li>
                <li><span className="font-semibold text-white">Instagram:</span> <a className="text-[#cfcfcf]" href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a></li>
              </ul>
              <div className="mt-4 flex gap-2.5">
                {([[WA.general(), 'wa', 'WhatsApp', true], [SITE.instagram, 'instagram', 'Instagram', true], [SITE.phoneLink, 'call', 'Call', false], [`mailto:${SITE.email}`, 'mail', 'Email', false]] as const).map(([h, i, l, ext]) =>
                  <a key={l} href={h} aria-label={l} {...(ext ? { target: '_blank', rel: 'noopener' } : {})} className="grid size-11 place-items-center rounded-xl bg-[#262626] text-[#cfcfcf] hover:text-brand-2"><Icon name={i} className="size-5" /></a>)}
              </div>
            </div>
            <div><h2 className="mb-3 text-[15px] font-bold text-white">Quick links</h2>
              {([['/products/', 'Dairy Products'], ['/manufacturing/', 'Manufacturing Process'], ['/courses/', 'Courses'], ['/learning/', 'Learning Centre'], ['/contact/', 'Contact Us']] as const).map(([h, l]) => <Link key={h} className={fl} href={h}>{l}</Link>)}</div>
            <div><h2 className="mb-3 text-[15px] font-bold text-white">Academy</h2>
              <Link className={fl} href="/about/">About Academy</Link><Link className={fl} href="/partners/">Our Partners</Link><Link className={fl} href="/nirvi-dairy-consultancy/">Nirvi Dairy Consultancy (NDC)</Link>
              <a className={fl} href={SITE.ndcWebsite} target="_blank" rel="noopener noreferrer">Official NDC website ↗</a>
              <a className={fl} href={WA.admission()} target="_blank" rel="noopener">Admission Enquiry</a><Link className={fl} href="/credits/">Photo credits</Link></div>
          </div>
          <div className="mt-9 flex flex-wrap justify-between gap-2.5 border-t border-[#2a2a2a] pt-5 text-sm"><span>Copyright © 2027 EPIC DAIRY ACADEMY. All Rights Reserved.</span><span>Learn the Science. Master the Process. Create Dairy Products.</span></div>
        </div>
      </footer>
      <a data-fab href={WA.general()} target="_blank" rel="noopener" aria-label="Enquire on WhatsApp" className="fixed right-3 bottom-3 z-40 flex size-[52px] items-center justify-center gap-2 rounded-full bg-wa font-semibold text-white no-underline shadow-[0_10px_24px_rgba(0,0,0,.25)] sm:right-4 sm:bottom-4 sm:h-14 sm:w-auto sm:px-4"><Icon name="wa" className="size-7" /><span className="hidden sm:inline">WhatsApp</span></a>
    </>
  );
}
