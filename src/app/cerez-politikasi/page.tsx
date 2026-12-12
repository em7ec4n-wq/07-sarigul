import type { Metadata } from 'next';
import React from 'react';
import { CookiePolicyClient } from '@/components/CookiePolicyClient';

export const metadata: Metadata = {
  title: 'Çerez Politikası | 07 Sarıgül Truck Bus Otomotiv',
  description:
    '07 Sarıgül Truck Bus Otomotiv çerez politikası ve çerez tercihleri yönetimi.',
  alternates: {
    canonical: '/cerez-politikasi',
  },
};

export default function CerezPolitikasiPage() {
  return <CookiePolicyClient />;
}
