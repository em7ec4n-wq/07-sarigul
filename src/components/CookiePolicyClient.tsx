'use client';

import React from 'react';
import { useSite } from '@/lib/siteContext';

export function CookiePolicyClient() {
  const { setCookiePanelOpen } = useSite();

  return (
    <section className="page-section">
      <div className="container">
        <div className="container-inner legal-prose">
          <h1 className="section-heading">Çerez Politikası</h1>
          <p>
            07 Sarıgül Truck Bus Otomotiv web sitesinde kullanıcı deneyimini
            korumak için yalnızca gerekli oturum depolaması kullanılmakta,
            izne bağlı analiz ve reklam çerezleri açık tercihiniz olmadan
            çalıştırılmamaktadır.
          </p>

          <h2>Zorunlu Oturum Depolama</h2>
          <ul>
            <li>
              <strong>Açılış animasyonu kontrolü:</strong> Logo açılış
              animasyonunun aynı tarayıcı oturumunda yalnızca bir kez çalışması
              için <code>sessionStorage</code> kullanılır.
            </li>
            <li>
              <strong>Araç tipi ve hizmet seçimi:</strong> Sayfalar arasında
              geçiş yaparken seçtiğiniz araç tipi veya hizmet bilgisinin
              korunması için <code>sessionStorage</code> kullanılır. Kişisel
              bilgiler kalıcı olarak saklanmaz.
            </li>
          </ul>

          <h2>İzne Bağlı Analiz ve Reklam Çerezleri</h2>
          <p>
            Analiz ve reklam çerezleri varsayılan olarak kapalıdır ve kullanıcı
            tercihi kaydedilmeden çalıştırılmaz. Tercihlerinizi istediğiniz
            zaman aşağıdaki butondan veya sayfa altındaki “Çerez Tercihleri”
            bağlantısından değiştirebilirsiniz.
          </p>

          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 12 }}
            onClick={() => setCookiePanelOpen(true)}
          >
            Çerez Tercihlerini Yönet
          </button>
        </div>
      </div>
    </section>
  );
}
