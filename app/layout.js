import { Barlow_Condensed, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/data';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

import { phones, emails } from '@/lib/contact';
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display', display: 'swap' });
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Commercial Construction, Facade & Glazing in Bengaluru`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'commercial construction Bengaluru',
    'pre engineered buildings',
    'facade and glazing',
    'structural glazing',
    'ACP cladding',
    'Fundermax panels',
    'UPVC windows',
    'aluminium fabrication',
    'semi unitized curtain wall',
    'glass railings',
    'shower cubicles',
    'Dhanush Infra',
  ],
  openGraph: {
    title: `${site.name} — Construction, Facades & Interiors`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description },
  alternates: { canonical: '/' },
};

export const viewport = {
  themeColor: '#071A3D',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: site.name,
  url: site.url,
  telephone: phones.map((p) => p.label),
  email: emails,
  address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560091', addressCountry: 'IN' },
  description: site.description,
  areaServed: 'Bengaluru',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`is-loading ${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="grain">
        <noscript>
          <style>{`#preloader{display:none!important}html.is-loading,html.is-loading body{overflow:auto!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
