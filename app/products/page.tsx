import { pageLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/data/site';
import JsonLd from '@/components/JsonLd';
import ProductBrowser from '@/components/ProductBrowser';
import { PageHead, Photo } from '@/components/ui';

export const metadata = pageMeta('products', 'Dairy Products – Learn How Each Is Made | EPIC Dairy Academy', 'Learn how 30 dairy products are made from milk – paneer, ghee, butter, curd, lassi, cheese, ice cream and more – with ingredients, steps and quality tests.', '/' + SITE.photos.products);

export default function Products() {
  return (
    <>
      <JsonLd data={pageLd('products')} />
      <PageHead crumbs={[['', 'Dairy Products']]} title="Dairy products learning library" lead="Choose any product to see exactly how it is made, step by step – ingredients, method, temperatures, quality tests, packaging and storage." side={<Photo src={'/' + SITE.photos.products} alt="Assortment of dairy products" wide priority />} />
      <section className="band pt-7"><div className="wrap"><ProductBrowser /></div></section>
    </>
  );
}
