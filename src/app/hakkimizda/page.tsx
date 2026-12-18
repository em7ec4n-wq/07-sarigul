import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { getResponsiveSrcSet } from '@/data/siteData';
import { IconArrowRight } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Hakkımızda | 07 Sarıgül Truck Bus Otomotiv Antalya',
  description:
    'Antalya Döşemealtı 07 Sarıgül Truck Bus Otomotiv. Mercedes ağır vasıtalara yönelik elektrik, elektronik ve beyin tamiri hizmetleri.',
  alternates: {
    canonical: '/hakkimizda',
  },
  openGraph: {
    title: 'Hakkımızda | 07 Sarıgül Truck Bus Otomotiv',
    description:
      'Antalya Döşemealtı’nda Mercedes ağır vasıtalara yönelik elektrik, elektronik ve beyin tamiri hizmetleri.',
    images: [{ url: '/paylasim/arac.jpg', width: 1200, height: 630 }],
  },
};

export default function HakkimizdaPage() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner-media">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/mobil/arac.webp"
              type="image/webp"
            />
            <source
              srcSet={getResponsiveSrcSet('arac')}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/arac.webp"
              alt="Mercedes ağır vasıta çekici ve otobüs konsept görseli."
              className="page-banner-img"
              style={{ objectPosition: 'center center' }}
              fetchPriority="high"
            />
          </picture>
          <div className="page-banner-scrim" aria-hidden="true" />
          <span className="concept-badge">Konsept görsel</span>
        </div>

        <div className="container">
          <div className="container-inner">
            <div className="page-banner-content">
              <p className="hero-eyebrow">DÖŞEMEALTI / ANTALYA</p>
              <h1 className="page-banner-title">
                07 Sarıgül Truck Bus Otomotiv
              </h1>
              <p className="page-banner-desc">
                Mercedes ağır vasıta elektrik, elektronik ve beyin tamiri servisi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="container-inner info-grid-2">
            <div className="info-card">
              <h2 className="section-heading" style={{ fontSize: 38 }}>
                Biz Kimiz?
              </h2>
              <p style={{ lineHeight: 1.65 }}>
                Antalya Döşemealtı’nda Mercedes ağır vasıtalara yönelik elektrik,
                elektronik ve beyin tamiri hizmetleri sunuyoruz. Kamyon, çekici
                ve otobüslerinizde yaşadığınız sorunları bizimle paylaşarak
                servis süreci hakkında bilgi alabilirsiniz.
              </p>
              <div className="notice-box" style={{ marginTop: 18 }}>
                07 Sarıgül Truck Bus Otomotiv, yalnızca Mercedes ağır vasıta
                (çekici, kamyon ve otobüs) elektrik, elektronik ve beyin tamiri
                alanında hizmet veren bağımsız bir servistir. Mercedes yetkili
                servisi değildir.
              </div>
              <div style={{ marginTop: 22 }}>
                <Link href="/iletisim" className="btn btn-primary">
                  <span>İletişime Geç</span>
                  <IconArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="info-card">
              <h2 className="section-heading" style={{ fontSize: 38 }}>
                Hizmet Odağımız
              </h2>
              <ul className="symptom-list" style={{ marginTop: 16 }}>
                <li>
                  <strong>Araç grubu:</strong> Yalnızca Mercedes ağır vasıtalar
                  (çekici, kamyon, otobüs)
                </li>
                <li>
                  <strong>Uzmanlık alanı:</strong> Elektrik, elektronik ve beyin
                  tamiri
                </li>
                <li>
                  <strong>Konum:</strong> Yeşilbayır Mah. Akdeniz Blv. No: 113
                  BA, Döşemealtı / Antalya
                </li>
                <li>
                  <strong>İletişim:</strong> Şaban Usta (0537 995 31 41) ve
                  Bahattin Usta (0552 827 79 07)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
