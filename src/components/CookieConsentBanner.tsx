'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';

export function CookieConsentBanner() {
  const {
    cookieConsent,
    saveCookieConsent,
    cookiePanelOpen,
    setCookiePanelOpen,
  } = useSite();

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setAnalytics(cookieConsent.analytics);
    setMarketing(cookieConsent.marketing);
  }, [cookieConsent.analytics, cookieConsent.marketing, cookiePanelOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && cookiePanelOpen) {
        setCookiePanelOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cookiePanelOpen, setCookiePanelOpen]);

  return (
    <>
      {!cookieConsent.decided && !cookiePanelOpen && (
        <aside
          className="cookie-banner"
          role="region"
          aria-label="Çerez tercihleri bildirimi"
        >
          <div className="cookie-banner-inner">
            <p className="cookie-banner-text">
              Sitemizde temel işlevler için zorunlu oturum depolaması
              kullanılmaktadır. İzne bağlı analiz ve reklam çerezleri tercihiniz
              olmadan çalıştırılmaz.{' '}
              <Link href="/cerez-politikasi">Çerez Politikası</Link>
            </p>
            <div className="cookie-banner-actions">
              <button
                type="button"
                className="btn btn-outline-light cookie-btn"
                onClick={() => saveCookieConsent(false, false)}
              >
                Yalnızca Zorunlu
              </button>
              <button
                type="button"
                className="btn btn-outline-light cookie-btn"
                onClick={() => setCookiePanelOpen(true)}
              >
                Tercihleri Yönet
              </button>
              <button
                type="button"
                className="btn btn-primary cookie-btn"
                onClick={() => saveCookieConsent(true, true)}
              >
                Tümünü Kabul Et
              </button>
            </div>
          </div>
        </aside>
      )}

      {cookiePanelOpen && (
        <div
          className="cookie-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCookiePanelOpen(false);
          }}
        >
          <div
            className="cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-heading"
          >
            <h2 id="cookie-modal-heading" className="cookie-modal-title">
              Çerez Tercihleri
            </h2>
            <p className="section-desc" style={{ marginBottom: 14, fontSize: 15 }}>
              Hangi çerez kategorilerine izin vermek istediğinizi
              seçebilirsiniz. İzne bağlı çerezler onayınız olmadan çalıştırılmaz.
            </p>

            <div className="cookie-option">
              <div>
                <strong>Zorunlu Oturum Depolama</strong>
                <span>
                  Açılış animasyonu ve sayfa geçişlerinde araç/hizmet seçimi için
                  gereklidir.
                </span>
              </div>
              <input
                type="checkbox"
                checked
                disabled
                aria-label="Zorunlu oturum depolama her zaman aktif"
              />
            </div>

            <div className="cookie-option">
              <div>
                <strong>Analiz Çerezleri (İzne Bağlı)</strong>
                <span>
                  Site kullanım istatistiklerini anonim olarak ölçmek için
                  kullanılır.
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                aria-label="Analiz çerezleri"
              />
            </div>

            <div className="cookie-option" style={{ borderBottom: 'none' }}>
              <div>
                <strong>Reklam Çerezleri (İzne Bağlı)</strong>
                <span>
                  Yalnızca açık rızanız olması hâlinde etkinleştirilir.
                </span>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                aria-label="Reklam çerezleri"
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'flex-end',
                gap: 10,
                marginTop: 20,
              }}
            >
              <button
                type="button"
                className="btn btn-outline-dark cookie-btn"
                onClick={() => saveCookieConsent(false, false)}
              >
                Yalnızca Zorunlu
              </button>
              <button
                type="button"
                className="btn btn-primary cookie-btn"
                onClick={() => saveCookieConsent(analytics, marketing)}
              >
                Tercihleri Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
