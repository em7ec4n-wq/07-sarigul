import type { Metadata } from 'next';
import React from 'react';
import { ServicesSection } from '@/components/ServicesSection';
import { PrepGuideSection } from '@/components/PrepGuideSection';

export const metadata: Metadata = {
  title: 'Hizmetlerimiz | Mercedes Ağır Vasıta Elektrik ve Beyin Tamiri | 07 Sarıgül',
  description:
    'Antalya Döşemealtı 07 Sarıgül Truck Bus Otomotiv hizmetleri: Mercedes çekici, kamyon ve otobüsler için elektrik, elektronik ve beyin tamiri.',
  alternates: {
    canonical: '/hizmetlerimiz',
  },
  openGraph: {
    title: 'Hizmetlerimiz | 07 Sarıgül Truck Bus Otomotiv',
    description:
      'Mercedes ağır vasıtalar için elektrik, elektronik ve beyin tamiri hizmetlerimiz.',
    images: [{ url: '/paylasim/kablo.jpg', width: 1200, height: 630 }],
  },
};

export default function HizmetlerimizPage() {
  return (
    <>
      <div style={{ paddingTop: 28 }}>
        <ServicesSection headingTag="h1" />
      </div>
      <div className="page-section--alt">
        <PrepGuideSection showFormTransfer={false} />
      </div>
    </>
  );
}
