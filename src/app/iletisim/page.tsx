import type { Metadata } from 'next';
import React from 'react';
import { DEFAULT_SITE_CONFIG } from '@/data/siteData';
import { ServiceRequestSection } from '@/components/ServiceRequestSection';
import {
  IconLocation,
  IconPhone,
  IconRoute,
  IconWhatsApp,
} from '@/components/Icons';

export const metadata: Metadata = {
  title: 'İletişim | 07 Sarıgül Truck Bus Otomotiv Döşemealtı Antalya',
  description:
    '07 Sarıgül Truck Bus Otomotiv telefon numaraları, WhatsApp hattı, açık adres ve yol tarifi. Yeşilbayır Mah. Akdeniz Blv. No: 113 BA Döşemealtı / Antalya.',
  alternates: {
    canonical: '/iletisim',
  },
  openGraph: {
    title: 'İletişim | 07 Sarıgül Truck Bus Otomotiv',
    description:
      'Şaban Usta ve Bahattin Usta telefon numaraları, WhatsApp ve Döşemealtı Antalya servis adresi.',
    images: [{ url: '/paylasim/arac.jpg', width: 1200, height: 630 }],
  },
};

export default function IletisimPage() {
  const { contact } = DEFAULT_SITE_CONFIG;
  const waHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    'Merhaba 07 Sarıgül, Mercedes ağır vasıta elektrik, elektronik ve beyin tamiri hizmetleriniz hakkında bilgi almak istiyorum.'
  )}`;

  return (
    <>
      <section className="page-section page-section--alt">
        <div className="container">
          <div className="container-inner">
            <h1 className="section-heading">İletişim</h1>
            <p className="section-desc">
              Mercedes ağır vasıta elektrik, elektronik ve beyin tamiri için
              telefonla arayabilir veya WhatsApp üzerinden araç bilgilerinizi
              iletebilirsiniz.
            </p>

            <div className="info-grid-2">
              {contact.phones.map((phone) => (
                <div key={phone.tel} className="info-card">
                  <p
                    style={{
                      margin: '0 0 6px 0',
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    Telefon İletişimi
                  </p>
                  <h2>{phone.name}</h2>
                  <p
                    style={{
                      margin: '0 0 18px 0',
                      fontSize: 22,
                      fontWeight: 700,
                      color: 'var(--blue)',
                    }}
                  >
                    {phone.display}
                  </p>
                  <a href={`tel:${phone.tel}`} className="btn btn-primary">
                    <IconPhone size={18} />
                    <span>{phone.name}’yı Ara</span>
                  </a>
                </div>
              ))}

              <div className="info-card">
                <h2>WhatsApp Hattı</h2>
                <p style={{ margin: '0 0 18px 0', color: 'var(--text-muted)' }}>
                  Aracınızın tipi, modeli, arıza belirtisi ve varsa arıza kodunu
                  WhatsApp üzerinden doğrudan paylaşabilirsiniz.
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <IconWhatsApp size={20} />
                  <span>WhatsApp’tan Yaz (0552 827 79 07)</span>
                </a>
              </div>

              <div className="info-card">
                <h2>Açık Adres ve Yol Tarifi</h2>
                <p
                  style={{
                    margin: '0 0 18px 0',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    lineHeight: 1.55,
                  }}
                >
                  <IconLocation size={18} />
                  <span>
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                  </span>
                </p>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark"
                >
                  <IconRoute size={18} />
                  <span>Google Haritalar’da Yol Tarifi Al</span>
                </a>
              </div>
            </div>

            <div
              className="info-card"
              style={{ marginTop: 28, padding: 0, overflow: 'hidden' }}
            >
              <iframe
                title="07 Sarıgül Truck Bus Otomotiv Konumu"
                src="https://maps.google.com/maps?q=36.976700,30.622368&z=16&output=embed"
                width="100%"
                height="360"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceRequestSection />
    </>
  );
}
