import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/helpers';
import './globals.css';

/* Fonts are hosted with the site (SIL Open Font License – see licenses/) */
const inter = localFont({ variable: '--font-inter', display: 'swap', src: [
  { path: './fonts/inter-latin-400-normal.woff2', weight: '400' }, { path: './fonts/inter-latin-500-normal.woff2', weight: '500' },
  { path: './fonts/inter-latin-600-normal.woff2', weight: '600' }, { path: './fonts/inter-latin-700-normal.woff2', weight: '700' }] });
const outfit = localFont({ variable: '--font-outfit', display: 'swap', src: [
  { path: './fonts/outfit-latin-500-normal.woff2', weight: '500' }, { path: './fonts/outfit-latin-600-normal.woff2', weight: '600' },
  { path: './fonts/outfit-latin-700-normal.woff2', weight: '700' }, { path: './fonts/outfit-latin-800-normal.woff2', weight: '800' }] });
const fraunces = localFont({ variable: '--font-fraunces', display: 'swap', preload: false, src: [
  { path: './fonts/fraunces-latin-500-normal.woff2', weight: '500' }, { path: './fonts/fraunces-latin-600-normal.woff2', weight: '600' }] });
const jakarta = localFont({ variable: '--font-jakarta', display: 'swap', preload: false, src: [
  { path: './fonts/plus-jakarta-sans-latin-400-normal.woff2', weight: '400' }, { path: './fonts/plus-jakarta-sans-latin-500-normal.woff2', weight: '500' },
  { path: './fonts/plus-jakarta-sans-latin-600-normal.woff2', weight: '600' }, { path: './fonts/plus-jakarta-sans-latin-700-normal.woff2', weight: '700' }] });

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: 'EPIC Dairy Academy – Learn Dairy Technology, Master Every Dairy Product',
  description: 'Learn how to make paneer, ghee, curd, lassi, butter, cheese, ice cream and 30 dairy products from milk – step by step. Practical dairy courses in Gujarat.',
  applicationName: 'EPIC Dairy Academy',
  robots: { index: true, follow: true, 'max-image-preview': 'large' } as Metadata['robots'],
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' }], apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest'
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FF7900' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <a href="#main" className="absolute -top-16 left-3 z-[200] rounded-xl bg-ink px-4 py-3 font-semibold text-white no-underline focus:top-3">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
