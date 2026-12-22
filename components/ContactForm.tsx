'use client';
import { useState } from 'react';
import { COURSES } from '@/lib/data/learn';
import { enquiryLink } from '@/lib/helpers';
import { Icon } from './ui';

type F = { name: string; mobile: string; email: string; course: string; message: string };
const OTHER: Record<string, string> = { product: 'Dairy product training', commercial: 'Commercial dairy production guidance', other: 'Other' };
/* user input is only used as text: control characters removed, length capped, React escapes everything it shows */
const clean = (v: string, max: number) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max);

export default function ContactForm() {
  const [f, setF] = useState<F>({ name: '', mobile: '', email: '', course: '', message: '' });
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [link, setLink] = useState('');
  const set = (k: keyof F, max: number) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: clean(e.target.value, max) });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: typeof err = {};
    if (f.name.trim().length < 2) x.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(f.mobile.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''))) x.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) x.email = 'Please enter a valid email address or leave it blank.';
    if (f.message.trim().length < 5) x.message = 'Please write a short message.';
    setErr(x);
    if (Object.keys(x).length) { setLink(''); (document.getElementById('f-' + Object.keys(x)[0]) as HTMLElement | null)?.focus(); return; }
    const interest = COURSES.find(c => c.id === f.course)?.name || OTHER[f.course] || 'Not specified';
    const url = enquiryLink(f, interest);
    setLink(url);
    try { const w = window.open(url, '_blank'); if (w) w.opener = null; } catch { /* the button below still works */ }
  }

  const inp = 'min-h-12 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base font-normal outline-none focus:border-brand focus:ring-3 focus:ring-brand/20';
  const field = (k: keyof F) => inp + (err[k] ? ' border-[#C62828]' : ' border-[#d3d3d3]');
  const errText = (k: keyof F) => <span id={'e-' + k} className="text-[13.5px] font-medium text-[#C62828]">{err[k]}</span>;
  return (
    <form id="cform" noValidate onSubmit={submit} className="grid gap-3.5 rounded-[22px] border border-line bg-white p-5 shadow-card sm:grid-cols-2 md:p-8">
      <label className="grid gap-1.5 text-[14.5px] font-semibold">Name <span className="sr-only">(required)</span><input id="f-name" name="name" autoComplete="name" required maxLength={80} value={f.name} onChange={set('name', 80)} aria-invalid={!!err.name} aria-describedby="e-name" className={field('name')} />{errText('name')}</label>
      <label className="grid gap-1.5 text-[14.5px] font-semibold">Mobile number <span className="sr-only">(required)</span><input id="f-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required maxLength={16} placeholder="10-digit mobile number" value={f.mobile} onChange={set('mobile', 16)} aria-invalid={!!err.mobile} aria-describedby="e-mobile" className={field('mobile')} />{errText('mobile')}</label>
      <label className="grid gap-1.5 text-[14.5px] font-semibold sm:col-span-2">Email (optional)<input id="f-email" name="email" type="email" autoComplete="email" maxLength={120} value={f.email} onChange={set('email', 120)} aria-invalid={!!err.email} aria-describedby="e-email" className={field('email')} />{errText('email')}</label>
      <label className="grid gap-1.5 text-[14.5px] font-semibold sm:col-span-2">Interested course
        <select id="f-course" name="course" value={f.course} onChange={set('course', 60)} className={field('course')}>
          <option value="">Select a course or topic</option>{COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          {Object.entries(OTHER).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select></label>
      <label className="grid gap-1.5 text-[14.5px] font-semibold sm:col-span-2">Message <span className="sr-only">(required)</span><textarea id="f-message" name="message" required maxLength={1000} value={f.message} onChange={set('message', 1000)} aria-invalid={!!err.message} aria-describedby="e-message" className={field('message') + ' min-h-32 resize-y'} />{errText('message')}</label>
      <div className="sm:col-span-2"><button className="btn btn-wa" type="submit"><Icon name="wa" className="size-[18px]" /> Send enquiry on WhatsApp</button></div>
      <div id="fout" aria-live="polite" className="sm:col-span-2">{link && (
        <div className="rounded-2xl border border-[#ffd9b5] bg-brand-xlight p-4"><b>WhatsApp is opening with your enquiry.</b> Press send in WhatsApp to deliver it. If WhatsApp did not open, tap the button below.
          <div className="mt-3"><a className="btn btn-wa" href={link} target="_blank" rel="noopener"><Icon name="wa" className="size-[18px]" /> Open WhatsApp</a></div></div>
      )}</div>
    </form>
  );
}
