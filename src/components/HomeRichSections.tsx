'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { getResponsiveSrcSet, VehicleType } from '@/data/siteData';
import {
  IconAlert,
  IconArrowRight,
  IconBolt,
  IconBus,
  IconCargo,
  IconChip,
  IconLocation,
  IconPhone,
  IconTruck,
} from './Icons';

export function TrustHighlightsBar() {
  return (
    <section
      className="trust-bar"
      aria-label="07 Sarıgül öne çıkan servis özellikleri"
    >
      <div className="container">
        <div className="container-inner trust-bar-grid">
          <div className="trust-bar-item">
            <span className="trust-bar-icon" aria-hidden="true">
              <IconTruck size={22} />
            </span>
            <div>
              <p className="trust-bar-title">Yalnızca Mercedes Ağır Vasıta</p>
              <p className="trust-bar-sub">Çekici, kamyon ve otobüs odaklı servis</p>
            </div>
          </div>

          <div className="trust-bar-item">
            <span className="trust-bar-icon" aria-hidden="true">
              <IconChip size={22} />
            </span>
            <div>
              <p className="trust-bar-title">Elektrik, Elektronik & Beyin</p>
              <p className="trust-bar-sub">Bağımsız uzman kontrol ünitesi tamiri</p>
            </div>
          </div>

          <div className="trust-bar-item">
            <span className="trust-bar-icon" aria-hidden="true">
              <IconLocation size={22} />
            </span>
            <div>
              <p className="trust-bar-title">Döşemealtı / Antalya</p>
              <p className="trust-bar-sub">Yeşilbayır Mah. Akdeniz Blv. No: 113 BA</p>
            </div>
          </div>

          <div className="trust-bar-item">
            <span className="trust-bar-icon" aria-hidden="true">
              <IconPhone size={22} />
            </span>
            <div>
              <p className="trust-bar-title">Doğrudan Usta İletişimi</p>
              <p className="trust-bar-sub">Şaban Usta ve Bahattin Usta ile hızlı ön görüşme</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const COMMON_SYMPTOMS = [
  {
    title: 'Araç Çalışmıyor / Marş Sorunu',
    desc: 'Marş tepkisinin zayıflaması, hiç basmaması veya elektronik ateşleme/iletişim kaynaklı çalışmama durumları.',
    symptomValue: 'Araç çalışmıyor',
    icon: 'bolt' as const,
  },
  {
    title: 'Gösterge Paneli Uyarıları',
    desc: 'Ekranda sürekli veya aralıklı beliren ikaz lambaları, arıza kodları ve gösterge iletişim uyarıları.',
    symptomValue: 'Gösterge panelinde uyarı',
    icon: 'alert' as const,
  },
  {
    title: 'Beyin (Kontrol Ünitesi) Şüphesi',
    desc: 'Elektronik kontrol ünitesi kaynaklı kesintiler, haberleşme kopmaları veya tekrarlayan sistem hataları.',
    symptomValue: 'Beyin arızası şüphesi',
    icon: 'chip' as const,
  },
  {
    title: 'Kablo Tesisatı & Soket Arızaları',
    desc: 'Bağlantı soketlerinde temassızlık, oksitlenme veya ağır çalışma koşullarına bağlı tesisat kesintileri.',
    symptomValue: 'Elektrik sorunu',
    icon: 'bolt' as const,
  },
  {
    title: 'Elektronik Sistem Kesintileri',
    desc: 'Araç içi elektronik modüllerde düzensiz tepki, ani kapanma veya sistemler arası haberleşme aksaklıkları.',
    symptomValue: 'Elektronik arıza',
    icon: 'chip' as const,
  },
  {
    title: 'Diğer Elektrik & Elektronik Belirtiler',
    desc: 'Yukarıdaki başlıklara girmeyen ancak aracınızın elektrik veya elektronik sisteminde fark ettiğiniz durumlar.',
    symptomValue: 'Diğer',
    icon: 'alert' as const,
  },
];

export function CommonSymptomsSection() {
  const handleSelectSymptom = (symptomValue: string) => {
    window.dispatchEvent(
      new CustomEvent('sarigul:prefill-symptom', {
        detail: { symptom: symptomValue },
      })
    );
    const formEl = document.getElementById('servis-talebi');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="symptoms-showcase"
      aria-labelledby="belirtiler-heading"
    >
      <div className="container">
        <div className="container-inner">
          <h2 id="belirtiler-heading" className="section-heading">
            Hangi Durumlarda Bize Ulaşabilirsiniz?
          </h2>
          <p className="section-desc">
            Aşağıdaki belirtilerden birini yaşıyorsanız ilgili kartı seçerek
            servis talebi formunu doğrudan doldurabilirsiniz.
          </p>

          <div className="symptoms-grid">
            {COMMON_SYMPTOMS.map((item) => (
              <article key={item.title} className="symptom-feature-card">
                <div>
                  <span className="symptom-feature-icon" aria-hidden="true">
                    {item.icon === 'bolt' ? (
                      <IconBolt size={24} />
                    ) : item.icon === 'chip' ? (
                      <IconChip size={24} />
                    ) : (
                      <IconAlert size={24} />
                    )}
                  </span>
                  <h3
                    className="symptom-feature-title"
                    style={{ marginTop: 14 }}
                  >
                    {item.title}
                  </h3>
                  <p className="symptom-feature-desc">{item.desc}</p>
                </div>

                <button
                  type="button"
                  className="symptom-feature-action"
                  onClick={() => handleSelectSymptom(item.symptomValue)}
                >
                  <span>Bu belirtiyle talep oluştur</span>
                  <IconArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Ön Bilgi Paylaşımı',
    desc: 'Araç tipinizi, modelinizi, yaşadığınız belirtiyi ve varsa arıza kodunu telefon veya WhatsApp üzerinden paylaşın.',
  },
  {
    num: '02',
    title: 'İlk Değerlendirme',
    desc: 'Paylaştığınız bilgiler incelenerek nasıl ilerlemeniz gerektiği ve servis süreci hakkında bilgi verilir.',
  },
  {
    num: '03',
    title: 'Arıza Tespiti & Kontrol',
    desc: 'Mercedes ağır vasıtanızın elektrik, elektronik sistemi veya kontrol ünitesi atölyemizde detaylıca kontrol edilir.',
  },
  {
    num: '04',
    title: 'Onarım & Bilgilendirme',
    desc: 'Tamir imkânı, kapsam ve süre bilgisi şeffaf biçimde sizinle paylaşılarak onayınız doğrultusunda işlem tamamlanır.',
  },
];

export function ServiceProcessSection() {
  return (
    <section className="process-section" aria-labelledby="surec-heading">
      <div className="container">
        <div className="container-inner">
          <h2
            id="surec-heading"
            className="section-heading section-heading--light"
          >
            Servis Sürecimiz Nasıl İşler?
          </h2>
          <p className="section-desc section-desc--light">
            İlk iletişimden arıza kontrolüne kadar net, anlaşılır ve doğrudan
            iletişim odaklı ilerleriz.
          </p>

          <div className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="process-card">
                <span className="process-num">{step.num}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const VEHICLE_GROUPS: {
  type: VehicleType;
  tag: string;
  desc: string;
}[] = [
  {
    type: 'Çekici',
    tag: 'Uzun Yol & Ağır Yük',
    desc: 'Mercedes çekicilerde karşılaşılan elektrik, elektronik, gösterge uyarısı ve kontrol ünitesi (beyin) arızaları için servis desteği.',
  },
  {
    type: 'Otobüs',
    tag: 'Şehirlerarası & Turizm',
    desc: 'Mercedes otobüslerin elektronik sistemleri, kablo bağlantı hatları ve beyin tamiri ihtiyaçları için uzman değerlendirme.',
  },
  {
    type: 'Kamyon',
    tag: 'Lojistik & Şantiye',
    desc: 'Mercedes kamyonlarda elektriksel arızalar, marş/besleme sorunları ve elektronik kontrol ünitesi tamiri hizmetleri.',
  },
];

export function VehicleGroupsSection() {
  const { setSelectedVehicleType } = useSite();

  const handleChooseVehicle = (vt: VehicleType) => {
    setSelectedVehicleType(vt);
    const formEl = document.getElementById('servis-talebi');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="vehicle-groups-section"
      aria-labelledby="arac-gruplari-heading"
    >
      <div className="container">
        <div className="container-inner">
          <h2 id="arac-gruplari-heading" className="section-heading">
            Hizmet Verdiğimiz Araç Grupları
          </h2>
          <p className="section-desc">
            07 Sarıgül Truck Bus Otomotiv yalnızca Mercedes ağır vasıta
            grubunda hizmet verir. Binek araçlara veya farklı markalara hizmet
            verilmemektedir.
          </p>

          <div className="vehicle-groups-grid">
            {VEHICLE_GROUPS.map((vg) => (
              <div key={vg.type} className="vehicle-group-card">
                <div>
                  <div className="vehicle-group-header">
                    <span className="vehicle-group-icon" aria-hidden="true">
                      {vg.type === 'Çekici' ? (
                        <IconTruck size={24} />
                      ) : vg.type === 'Otobüs' ? (
                        <IconBus size={24} />
                      ) : (
                        <IconCargo size={24} />
                      )}
                    </span>
                    <div>
                      <span className="vehicle-group-tag">{vg.tag}</span>
                      <h3 className="vehicle-group-title">
                        Mercedes {vg.type}
                      </h3>
                    </div>
                  </div>
                  <p className="vehicle-group-desc" style={{ marginTop: 14 }}>
                    {vg.desc}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => handleChooseVehicle(vg.type)}
                >
                  <span>{vg.type} için talep oluştur</span>
                  <IconArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhySarigulSection() {
  return (
    <section className="why-section" aria-labelledby="neden-sarigul-heading">
      <div className="container">
        <div className="container-inner why-grid">
          <div className="why-media-card">
            <picture>
              <source
                media="(max-width: 760px)"
                srcSet="/mobil/arac.webp"
                type="image/webp"
              />
              <source
                srcSet={getResponsiveSrcSet('arac')}
                sizes="(max-width: 760px) 100vw, 48vw"
                type="image/webp"
              />
              <img
                src="/arac.webp"
                alt="Mercedes ağır vasıta çekici ve otobüs konsept görseli."
                className="why-media-img"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <span className="concept-badge">Konsept görsel</span>
            <div className="why-media-overlay">
              <p className="why-media-title">07 Sarıgül Truck Bus Otomotiv</p>
              <p className="why-media-sub">
                Yeşilbayır Mah. Akdeniz Blv. No: 113 BA — Döşemealtı / Antalya
              </p>
            </div>
          </div>

          <div>
            <h2 id="neden-sarigul-heading" className="section-heading">
              Neden 07 Sarıgül?
            </h2>
            <p className="section-desc" style={{ marginBottom: 0 }}>
              Ağır vasıta elektrik ve elektronik arızalarında net uzmanlık,
              doğrudan iletişim ve şeffaf bilgilendirme.
            </p>

            <div className="why-points-grid">
              <div className="why-point-card">
                <h3 className="why-point-title">Odaklanmış Uzmanlık</h3>
                <p className="why-point-desc">
                  Yalnızca Mercedes çekici, kamyon ve otobüslerin elektrik,
                  elektronik ve beyin tamirine odaklanırız.
                </p>
              </div>

              <div className="why-point-card">
                <h3 className="why-point-title">Doğrudan Usta İletişimi</h3>
                <p className="why-point-desc">
                  Çağrı merkezi olmadan doğrudan Şaban Usta ve Bahattin Usta ile görüşerek
                  aracınızın durumunu aktarabilirsiniz.
                </p>
              </div>

              <div className="why-point-card">
                <h3 className="why-point-title">Şeffaf Değerlendirme</h3>
                <p className="why-point-desc">
                  İnceleme yapılmadan yanıltıcı fiyat veya kesin söz verilmez;
                  tamir imkânı durum kontrolü sonrası netleştirilir.
                </p>
              </div>

              <div className="why-point-card">
                <h3 className="why-point-title">Hızlı WhatsApp Ön Hazırlık</h3>
                <p className="why-point-desc">
                  Araç tipi, model ve arıza kodu bilgilerinizi tek tıkla
                  WhatsApp’tan ileterek zaman kaybetmeden yönlendirme alın.
                </p>
              </div>
            </div>

            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/hakkimizda" className="btn btn-primary">
                <span>Hakkımızda</span>
                <IconArrowRight size={17} />
              </Link>
              <Link href="/iletisim" className="btn btn-outline-dark">
                <span>İletişim & Yol Tarifi</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
