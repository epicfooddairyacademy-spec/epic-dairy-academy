import { SITE } from '@/lib/data/site';
import { pageLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { PageHead } from '@/components/ui';

export const metadata = pageMeta('credits', 'Photo Credits | EPIC Dairy Academy', 'Image sources and licences used on the EPIC Dairy Academy website.');

export default function Credits() {
  return (
    <>
      <JsonLd data={pageLd('credits')} />
      <PageHead crumbs={[['', 'Photo credits']]} title="Photo credits" lead="The images on this website, their sources and licences." />
      <section className="band pt-7"><div className="wrap overflow-x-auto">
        <table className="tbl stack"><thead><tr><th>Photo</th><th>Author</th><th>Source</th><th>Licence</th></tr></thead>
          <tbody>{SITE.photoCredits.map(c => <tr key={c.title}><td data-l="Photo">{c.title}</td><td data-l="Author">{c.author}</td><td data-l="Source">{c.link ? <a href={c.link} target="_blank" rel="noopener noreferrer" className="text-brand-dark">{c.source}</a> : c.source}</td><td data-l="Licence">{c.license}</td></tr>)}</tbody></table>
        <p className="mt-3.5 text-sm text-mute">The photograph of Mr. Sanjay Patel is his original photograph, provided by EPIC Dairy Academy.</p>
      </div></section>
    </>
  );
}
