import type { Metadata } from 'next';
import React from 'react';
import { AdminPanelClient } from '@/components/AdminPanelClient';

export const metadata: Metadata = {
  title: 'Yönetim Paneli | 07 Sarıgül Truck Bus Otomotiv',
  robots: {
    index: false,
    follow: false,
  },
};

export default function YonetimPage() {
  return <AdminPanelClient />;
}
