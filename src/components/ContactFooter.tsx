'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { IconLocation, IconPhone, IconRoute, IconUser } from './Icons';

export function ContactFooter() {
  const { config, setCookiePanelOpen } = useSite();

  return (
    <>
      <section className="contact-band" aria-labelledby="contact-band-title">
        <div className="container">
          <div className="container-inner contact-band-grid">
            <div>
              <h2
                id="contact-band-title"
                className="section-heading section-heading--light contact-band-heading"
              >
                Servisle İletişime Geçin
              </h2>
              <p className="contact-band-sub">
                Mercedes ağır vasıta elektrik, elektronik ve beyin tamiri için
                telefonla veya WhatsApp üzerinden ulaşabilirsiniz.
              </p>
            </div>

            <div className="contact-phones-col">
              {config.contact.phones.map((phone) => (
                <div key={phone.tel} className="contact-phone-row">
                  <span className="contact-phone-person">
                    <IconUser size={16} />
                    <span>{phone.name}</span>
                  </span>
                  <a
                    href={`tel:${phone.tel}`}
                    className="contact-phone-link"
                    aria-label={`${phone.name} telefon numarası ${phone.display}`}
                  >
                    <IconPhone size={15} />
                    <span>{phone.display}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="contact-address-col">
              <p className="contact-address-title">
                <IconLocation size={15} /> Adres
              </p>
              <p>{config.contact.addressLine1}</p>
              <p>{config.contact.addressLine2}</p>
            </div>

            <div className="contact-route-col">
              <a
                href={config.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn route-btn"
              >
                <IconRoute size={18} />
                <span>Yol Tarifi</span>
              </a>
              <span className="route-city">{config.contact.addressLine2}</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="container-inner footer-inner">
            <nav className="footer-nav" aria-label="Alt menü">
              <Link href="/" className="footer-link">
                Ana Sayfa
              </Link>
              <Link href="/hizmetlerimiz" className="footer-link">
                Hizmetlerimiz
              </Link>
              <Link href="/hakkimizda" className="footer-link">
                Hakkımızda
              </Link>
              <Link href="/iletisim" className="footer-link">
                İletişim
              </Link>
              <Link href="/yasal-bilgilendirme" className="footer-link">
                Yasal Bilgilendirme
              </Link>
              <Link href="/kvkk" className="footer-link">
                KVKK Aydınlatma Metni
              </Link>
              <button
                type="button"
                className="footer-link"
                onClick={() => setCookiePanelOpen(true)}
              >
                Çerez Tercihleri
              </button>
            </nav>

            <p className="footer-copy">
              © {new Date().getFullYear()} {config.brand.name}{' '}
              {config.brand.subName} — Bağımsız Mercedes Ağır Vasıta Elektrik ve
              Elektronik Servisi
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
