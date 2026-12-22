/* schema.org structured data; JSON is escaped so it can never close the script tag */
export default function JsonLd({ data }: { data: object[] }) {
  if (!data.length) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c') }} />;
}
