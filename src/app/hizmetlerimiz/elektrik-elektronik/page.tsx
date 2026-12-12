import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { DEFAULT_SITE_CONFIG, getResponsiveSrcSet } from '@/data/siteData';
import { FaqSection } from '@/components/FaqSection';
import { IconArrowRight, IconBolt, IconCheck } from '@/components/Icons';

const service = DEFAULT_SITE_CONFIG.services[0];

export const metadata: Metadata = {
  title:
    'Mercedes Ağır Vasıta Elektrik & Elektronik Servisi Antalya | 07 Sarıgül',
  description:
    'Antalya Döşemealtı’nda Mercedes çekici, kamyon ve otobüsler için ağır vasıta elektrik ve elektronik arıza servisi.',
  alternates: {
    canonical: '/hizmetlerimiz/elektrik-elektronik',
  },
  openGraph: {
    title: 'Mercedes Ağır Vasıta Elektrik & Elektronik | 07 Sarıgül',
    description:
      'Mercedes ağır vasıta elektrik ve elektronik arızaları için servis hizmeti.',
    images: [{ url: '/paylasim/kablo.jpg', width: 1200, height: 630 }],
  },
};

export default function ElektrikElektronikPage() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner-media">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/mobil/kablo.webp"
              type="image/webp"
            />
            <source
              srcSet={getResponsiveSrcSet('kablo')}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/kablo.webp"
              alt={service.alt}
              className="page-banner-img"
              style={{ objectPosition: '85% center' }}
              fetchPriority="high"
            />
          </picture>
          <div className="page-banner-scrim" aria-hidden="true" />
          <span className="concept-badge">{service.conceptCaption}</span>
        </div>

        <div className="container">
          <div className="container-inner">
            <div className="page-banner-content">
              <p className="hero-eyebrow">
                <IconBolt size={16} className="hero-eyebrow-icon" />
                <span>MERCEDES AĞIR VASITA SERVİSİ</span>
              </p>
              <h1 className="page-banner-title">{service.title}</h1>
              <p className="page-banner-desc">{service.shortDescription}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="container-inner info-grid-2">
            <div className="info-card">
              <h2>Hizmet Kapsamı</h2>
              <p style={{ marginTop: 0, lineHeight: 1.6 }}>
                {service.fullDescription}
              </p>
              <div className="notice-box" style={{ marginTop: 18 }}>
                <strong>Önemli Bilgilendirme:</strong> Yalnızca Mercedes ağır
                vasıtalara (çekici, kamyon ve otobüs) hizmet verilmektedir. 07
                Sarıgül Truck Bus Otomotiv bağımsız bir servistir; Mercedes
                yetkili servisi değildir.
              </div>
              <div style={{ marginTop: 22 }}>
                <Link
                  href="/?service=elektrik-elektronik#servis-talebi"
                  className="btn btn-primary"
                >
                  <span>Servis Talebi Oluştur</span>
                  <IconArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="info-card">
              <h2>İletebileceğiniz Arıza Belirtileri</h2>
              <p style={{ marginTop: 0, color: 'var(--text-muted)', fontSize: 15 }}>
                Servis görüşmenizde aşağıdaki belirtilerden yaşadıklarınızı
                paylaşabilirsiniz:
              </p>
              <ul className="symptom-list">
                {service.symptomsList.map((item) => (
                  <li key={item}>
                    <span className="prep-check" aria-hidden="true">
                      <IconCheck size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={service.faq}
        title="Elektrik & Elektronik — Sık Sorulan Sorular"
      />
    </>
  );
}
