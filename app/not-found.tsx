import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: { absolute: 'Page not found | EPIC Dairy Academy' }, robots: { index: false } };

export default function NotFound() {
  return <section className="band"><div className="wrap"><h1 className="mb-3 text-4xl font-bold">Page not found</h1><p className="mb-5 text-lg text-mute">That page does not exist. Try the search or go back home.</p><Link className="btn btn-pri" href="/">Home</Link></div></section>;
}
