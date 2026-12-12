'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';

export function LegalNoticeClient() {
  const { config } = useSite();
  const titleText = config.brand.commercialTitle.trim()
    ? config.brand.commercialTitle.trim()
    : '[doğrulanmış ticari unvan]';

  const renderedNotice = config.legal.legalNoticeText.replace(
    '[doğrulanmış ticari unvan]',
    titleText
  );

  return (
    <section className="page-section">
      <div className="container">
        <div className="container-inner legal-prose">
          <h1 className="section-heading">Yasal Bilgilendirme</h1>

          {!config.brand.commercialTitle.trim() && (
            <div className="warning-box" style={{ marginBottom: 22 }}>
              <strong>Yayın Öncesi Onay Notu:</strong> İşletmenin resmî ticari
              unvanı müşteri onayı tamamlanana kadar yönetim panelinde eksik
              bilgi olarak işaretlenmiştir.
            </div>
          )}

          <p>{renderedNotice}</p>

          <h2>Bağımsız Servis Bilgilendirmesi</h2>
          <p>
            07 Sarıgül Truck Bus Otomotiv, Antalya Döşemealtı’nda yalnızca
            Mercedes ağır vasıtalara (çekici, kamyon ve otobüs) yönelik
            elektrik, elektronik ve beyin tamiri hizmeti sunan bağımsız bir
            servis işletmesidir. Mercedes-Benz yetkili servisi değildir; sitede
            yer alan marka ve model adları yalnızca hizmet verilen araç grubunu
            belirtmek amacıyla kullanılmaktadır.
          </p>

          <h2>Görseller Hakkında</h2>
          <p>
            Sitede yer alan ve “Konsept görsel” ibaresi taşıyan fotoğraflar
            temsili niteliktedir; gerçek müşteri araçlarına veya tamamlanmış
            servis işlerine ait kayıtlar değildir.
          </p>

          <h2>İletişim ve Adres Bilgileri</h2>
          <p>
            <strong>Adres:</strong> {config.contact.fullAddress}
            <br />
            <strong>Telefonlar:</strong>{' '}
            {config.contact.phones
              .map((p) => `${p.name}: ${p.display}`)
              .join(' | ')}
          </p>

          <p style={{ marginTop: 24 }}>
            Kişisel verilerin korunması hakkında{' '}
            <Link
              href="/kvkk"
              style={{ color: 'var(--blue)', textDecoration: 'underline' }}
            >
              KVKK Aydınlatma Metni
            </Link>{' '}
            ve{' '}
            <Link
              href="/cerez-politikasi"
              style={{ color: 'var(--blue)', textDecoration: 'underline' }}
            >
              Çerez Politikası
            </Link>{' '}
            sayfalarını inceleyebilirsiniz.
          </p>
        </div>
      </div>
    </section>
  );
}
