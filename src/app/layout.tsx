import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Inter } from 'next/font/google';
import './globals.css';
import { DEFAULT_SITE_CONFIG } from '@/data/siteData';
import { SiteProvider } from '@/lib/siteContext';
import { SplashAnimation } from '@/components/SplashAnimation';
import { Header } from '@/components/Header';
import { ContactFooter } from '@/components/ContactFooter';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { CookieConsentBanner } from '@/components/CookieConsentBanner';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  style: ['normal', 'italic'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#051227',
};

export const metadata: Metadata = {
  metadataBase: new URL(DEFAULT_SITE_CONFIG.seo.siteUrl),
  title: DEFAULT_SITE_CONFIG.seo.homeTitle,
  description: DEFAULT_SITE_CONFIG.seo.homeDescription,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/web/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/web/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/web/icon-180.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: '07 Sarıgül Truck Bus Otomotiv',
    title: DEFAULT_SITE_CONFIG.seo.homeTitle,
    description: DEFAULT_SITE_CONFIG.seo.homeDescription,
    images: [
      {
        url: '/paylasim/arac.jpg',
        width: 1200,
        height: 630,
        alt: '07 Sarıgül Truck Bus Otomotiv - Mercedes ağır vasıta elektrik ve beyin tamiri',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SITE_CONFIG.seo.homeTitle,
    description: DEFAULT_SITE_CONFIG.seo.homeDescription,
    images: ['/paylasim/arac.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const autoRepairJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: '07 Sarıgül Truck Bus Otomotiv',
    description:
      'Antalya Döşemealtı Mercedes ağır vasıta (çekici, kamyon ve otobüs) elektrik, elektronik ve beyin tamiri servisi.',
    url: DEFAULT_SITE_CONFIG.seo.siteUrl,
    image: `${DEFAULT_SITE_CONFIG.seo.siteUrl}/paylasim/arac.jpg`,
    telephone: ['+905379953141', '+905528277907'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Yeşilbayır Mah. Akdeniz Blv. No: 113 BA',
      addressLocality: 'Döşemealtı',
      addressRegion: 'Antalya',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.9767,
      longitude: 30.622368,
    },
    hasMap: 'https://www.google.com/maps/search/?api=1&query=36.976700,30.622368',
    areaServed: {
      '@type': 'City',
      name: 'Antalya',
    },
    knowsAbout: [
      'Mercedes ağır vasıta elektrik servisi',
      'Mercedes ağır vasıta elektronik arıza',
      'Mercedes ağır vasıta beyin tamiri',
    ],
  };

  return (
    <html
      lang="tr"
      className={`${barlowCondensed.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(autoRepairJsonLd) }}
        />
        <SiteProvider>
          <a href="#main-content" className="skip-link">
            İçeriğe geç
          </a>
          <SplashAnimation />
          <Header />
          <main id="main-content">{children}</main>
          <ContactFooter />
          <FloatingWhatsApp />
          <CookieConsentBanner />
        </SiteProvider>
      </body>
    </html>
  );
}
