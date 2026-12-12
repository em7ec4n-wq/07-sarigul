import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { DEFAULT_SITE_CONFIG, getResponsiveSrcSet } from '@/data/siteData';
import { FaqSection } from '@/components/FaqSection';
import { IconArrowRight, IconCheck, IconChip } from '@/components/Icons';

const service = DEFAULT_SITE_CONFIG.services[1];

export const metadata: Metadata = {
  title: 'Mercedes Ağır Vasıta Beyin Tamiri Antalya | 07 Sarıgül',
  description:
    'Antalya Döşemealtı’nda Mercedes çekici, kamyon ve otobüsler için elektronik kontrol ünitesi ve beyin tamiri hizmeti.',
  alternates: {
    canonical: '/hizmetlerimiz/beyin-tamiri',
  },
  openGraph: {
    title: 'Mercedes Ağır Vasıta Beyin Tamiri | 07 Sarıgül',
    description:
      'Mercedes kamyon, çekici ve otobüslerde beyin tamiri hizmeti.',
    images: [{ url: '/paylasim/kart.jpg', width: 1200, height: 630 }],
  },
};

export default function BeyinTamiriPage() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner-media">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/mobil/kart.webp"
              type="image/webp"
            />
            <source
              srcSet={getResponsiveSrcSet('kart')}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/kart.webp"
              alt={service.alt}
              className="page-banner-img"
              style={{ objectPosition: '80% center' }}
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
                <IconChip size={16} className="hero-eyebrow-icon" />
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
              <h2>Beyin Tamiri Kapsamı</h2>
              <p style={{ marginTop: 0, lineHeight: 1.6 }}>
                {service.fullDescription}
              </p>
              {service.faultCodeNote && (
                <div className="notice-box" style={{ marginTop: 16 }}>
                  <strong>Arıza Kodu Paylaşımı:</strong> {service.faultCodeNote}
                </div>
              )}

              <ul className="symptom-list" style={{ marginTop: 18 }}>
                {service.symptomsList.map((item) => (
                  <li key={item}>
                    <span className="prep-check" aria-hidden="true">
                      <IconCheck size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 24 }}>
                <Link
                  href="/?service=beyin-tamiri#servis-talebi"
                  className="btn btn-primary"
                >
                  <span>Servis Talebi Oluştur</span>
                  <IconArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="info-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: 280 }}>
                <picture>
                  <source
                    media="(max-width: 760px)"
                    srcSet="/mobil/beyin.webp"
                    type="image/webp"
                  />
                  <source
                    srcSet={getResponsiveSrcSet('beyin')}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    type="image/webp"
                  />
                  <img
                    src="/beyin.webp"
                    alt="Ağır vasıta elektronik kontrol ünitesi konsept görseli."
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span className="concept-badge">Konsept görsel</span>
              </div>
              <div style={{ padding: 24 }}>
                <h3>Değerlendirme Süreci</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Her kontrol ünitesinin tamir edilebilirliği arızanın
                  durumuna göre servis incelemesiyle belirlenir. Kesin bilgi
                  almak için aracınızın bilgilerini ve varsa arıza kodunu
                  bizimle paylaşabilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={service.faq}
        title="Beyin Tamiri — Sık Sorulan Sorular"
      />
    </>
  );
}
