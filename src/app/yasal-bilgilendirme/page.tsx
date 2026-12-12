import type { Metadata } from 'next';
import React from 'react';
import { LegalNoticeClient } from '@/components/LegalNoticeClient';

export const metadata: Metadata = {
  title: 'Yasal Bilgilendirme | 07 Sarıgül Truck Bus Otomotiv',
  description:
    '07 Sarıgül Truck Bus Otomotiv yasal bilgilendirme, işletme bilgileri ve sorumluluk sınırları.',
  alternates: {
    canonical: '/yasal-bilgilendirme',
  },
};

export default function YasalBilgilendirmePage() {
  return <LegalNoticeClient />;
}
