'use client';

import React, { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/lib/siteContext';
import { IconWhatsApp } from './Icons';

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const { config, formSnapshot, cookieBannerVisible } = useSite();

  const href = useMemo(() => {
    let text =
      'Merhaba 07 Sarıgül, Mercedes ağır vasıta elektrik, elektronik ve beyin tamiri hizmetleriniz hakkında bilgi almak istiyorum.';

    if (formSnapshot && formSnapshot.isValid) {
      const lines: string[] = [
        'Merhaba 07 Sarıgül, Mercedes ağır vasıtam için servis ve fiyat bilgisi almak istiyorum.',
        '',
        `Araç tipi: ${formSnapshot.vehicleType}`,
        `Model: ${
          formSnapshot.modelUnknown
            ? 'Model bilinmiyor'
            : formSnapshot.model.trim()
        }`,
        `Belirti: ${formSnapshot.symptom}`,
      ];
      if (formSnapshot.faultCode.trim()) {
        lines.push(`Arıza kodu: ${formSnapshot.faultCode.trim()}`);
      }
      if (
        formSnapshot.symptom === 'Diğer' &&
        formSnapshot.otherDescription.trim()
      ) {
        lines.push(`Açıklama: ${formSnapshot.otherDescription.trim()}`);
      }
      lines.push(
        '',
        'Nasıl ilerlemem gerektiği konusunda bilgi verebilir misiniz?'
      );
      text = lines.join('\n');
    } else if (pathname.includes('/hizmetlerimiz/elektrik-elektronik')) {
      text =
        'Merhaba 07 Sarıgül, Mercedes ağır vasıta Elektrik & Elektronik hizmetiniz hakkında bilgi almak istiyorum.';
    } else if (pathname.includes('/hizmetlerimiz/beyin-tamiri')) {
      text =
        'Merhaba 07 Sarıgül, Mercedes ağır vasıta Beyin Tamiri hizmetiniz hakkında bilgi almak istiyorum.';
    }

    return `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  }, [config.contact.whatsappNumber, formSnapshot, pathname]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-wa ${
        cookieBannerVisible ? 'floating-wa--lifted' : ''
      }`}
      aria-label="WhatsApp’tan Yaz"
    >
      <IconWhatsApp size={22} />
      <span className="floating-wa-label">WhatsApp’tan Yaz</span>
    </a>
  );
}
