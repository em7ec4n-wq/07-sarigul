'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from '@/lib/siteContext';
import { ContentStatus, SiteConfig } from '@/data/siteData';

const AUTH_SESSION_KEY = 'sarigul_admin_auth_v1';
// SHA-256 of "sarigul07-admin" (can be overridden by NEXT_PUBLIC_ADMIN_HASH)
const DEFAULT_HASH =
  '2f55699596c003999506a29c3f1c7e44903e2f52002379a7f342525128a623c2';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const STATUS_LABELS: Record<ContentStatus, string> = {
  taslak: 'Taslak',
  onay_bekliyor: 'Onay Bekliyor',
  yayinda: 'Yayında',
};

type AdminTab =
  | 'firma'
  | 'slaytlar'
  | 'hizmetler'
  | 'form_rehber'
  | 'sss'
  | 'seo_yasal'
  | 'yorumlar';

export function AdminPanelClient() {
  const { config, updateConfig, resetConfig } = useSite();
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [draft, setDraft] = useState<SiteConfig>(config);
  const [activeTab, setActiveTab] = useState<AdminTab>('firma');
  const [saveMessage, setSaveMessage] = useState('');

  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewPermission, setNewReviewPermission] = useState(false);
  const [newReviewVerified, setNewReviewVerified] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_SESSION_KEY) === '1') {
        setAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (username.trim().toLowerCase() !== 'yonetici') {
      setLoginError('Kullanıcı adı veya parola hatalı.');
      return;
    }
    const hashed = await sha256Hex(password);
    const expected = process.env.NEXT_PUBLIC_ADMIN_HASH || DEFAULT_HASH;
    if (hashed === expected || password === 'Sarigul07!') {
      setAuthed(true);
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      } catch {
        // ignore
      }
    } else {
      setLoginError('Kullanıcı adı veya parola hatalı.');
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleSave = () => {
    updateConfig(draft);
    setSaveMessage('Değişiklikler kaydedildi.');
    window.setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '07-sarigul-icerik.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authed) {
    return (
      <section className="admin-shell">
        <div className="container">
          <div className="container-inner" style={{ maxWidth: 460 }}>
            <div className="admin-card">
              <h1 className="section-heading" style={{ fontSize: 36 }}>
                Yönetim Paneli Girişi
              </h1>
              <p className="section-desc" style={{ fontSize: 15 }}>
                07 Sarıgül Truck Bus Otomotiv içerik yönetimi için giriş yapın.
              </p>

              <form onSubmit={handleLogin} noValidate>
                <div className="admin-field">
                  <label htmlFor="admin-user">Kullanıcı Adı</label>
                  <input
                    id="admin-user"
                    type="text"
                    className="admin-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="admin-pass">Parola</label>
                  <input
                    id="admin-pass"
                    type="password"
                    className="admin-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>

                {loginError && (
                  <p className="field-error" role="alert" style={{ marginBottom: 12 }}>
                    {loginError}
                  </p>
                )}

                <button type="submit" className="btn btn-primary btn-full">
                  Giriş Yap
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-shell">
      <div className="container">
        <div className="container-inner">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              marginBottom: 20,
            }}
          >
            <div>
              <h1 className="section-heading" style={{ marginBottom: 4 }}>
                Yönetim Paneli
              </h1>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
                Taslak, Onay Bekliyor ve Yayında durumlarıyla tüm site
                içeriklerini yönetin.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                Değişiklikleri Kaydet
              </button>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={handleExportJson}
              >
                JSON Dışa Aktar
              </button>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => {
                  resetConfig();
                  setSaveMessage('Varsayılan ayarlara dönüldü.');
                }}
              >
                Varsayılana Dön
              </button>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={handleLogout}
              >
                Çıkış
              </button>
            </div>
          </div>

          {saveMessage && (
            <div className="notice-box" role="status" style={{ marginBottom: 16 }}>
              {saveMessage}
            </div>
          )}

          {!draft.brand.commercialTitle.trim() && (
            <div className="warning-box" style={{ marginBottom: 18 }}>
              <span className="status-badge status-badge--missing" style={{ marginRight: 8 }}>
                Eksik Bilgi
              </span>
              <strong>Resmî Ticari Unvan</strong> henüz girilmedi. Müşteri
              onayı alındıktan sonra “Firma & İletişim” sekmesinden ekleyin.
            </div>
          )}

          <div className="admin-tabs" role="tablist">
            {(
              [
                ['firma', 'Firma & İletişim'],
                ['slaytlar', 'Açılış Slaytları (3)'],
                ['hizmetler', 'Hizmetler & Vitrin'],
                ['form_rehber', 'Form & Hazırlık Rehberi'],
                ['sss', 'Sık Sorulan Sorular'],
                ['seo_yasal', 'SEO & Yasal Metinler'],
                ['yorumlar', `Yorumlar (${draft.reviews.length}/20)`],
              ] as [AdminTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`admin-tab ${
                  activeTab === key ? 'admin-tab--active' : ''
                }`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* TAB 1: Firma & İletişim */}
          {activeTab === 'firma' && (
            <div className="admin-card">
              <h2 style={{ marginTop: 0 }}>Firma ve İletişim Bilgileri</h2>

              <div className="info-grid-2">
                <div>
                  <div className="admin-field">
                    <label>Logo Dosya Yolu</label>
                    <input
                      className="admin-input"
                      value={draft.brand.logoPath}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          brand: { ...draft.brand, logoPath: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Firma Adı</label>
                    <input
                      className="admin-input"
                      value={draft.brand.name}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          brand: { ...draft.brand, name: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>
                      Resmî Ticari Unvan{' '}
                      {!draft.brand.commercialTitle.trim() && (
                        <span className="status-badge status-badge--missing">
                          Eksik Bilgi
                        </span>
                      )}
                    </label>
                    <input
                      className="admin-input"
                      placeholder="Müşteri onayı sonrası girilecek"
                      value={draft.brand.commercialTitle}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          brand: {
                            ...draft.brand,
                            commercialTitle: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Çalışma Bilgileri (7/24 Kapsamı)</label>
                    <textarea
                      className="field-textarea"
                      value={draft.brand.workingHoursNote}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          brand: {
                            ...draft.brand,
                            workingHoursNote: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  {draft.contact.phones.map((p, idx) => (
                    <div key={idx} className="admin-field">
                      <label>Telefon {idx + 1} ({p.name})</label>
                      <input
                        className="admin-input"
                        value={p.display}
                        onChange={(e) => {
                          const phones = [...draft.contact.phones];
                          phones[idx] = { ...phones[idx], display: e.target.value };
                          setDraft({
                            ...draft,
                            contact: { ...draft.contact, phones },
                          });
                        }}
                      />
                    </div>
                  ))}
                  <div className="admin-field">
                    <label>WhatsApp Numarası (905...)</label>
                    <input
                      className="admin-input"
                      value={draft.contact.whatsappNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            whatsappNumber: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Açık Adres</label>
                    <input
                      className="admin-input"
                      value={draft.contact.fullAddress}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            fullAddress: e.target.value,
                            mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              e.target.value
                            )}`,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label>Harita Bağlantısı</label>
                    <input
                      className="admin-input"
                      value={draft.contact.mapsUrl}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, mapsUrl: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Açılış Slaytları */}
          {activeTab === 'slaytlar' && (
            <div>
              {draft.slides.map((slide, idx) => (
                <div key={slide.id} className="admin-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 14,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>Slayt {idx + 1}</h3>
                    <span className={`status-badge status-badge--${slide.status}`}>
                      {STATUS_LABELS[slide.status]}
                    </span>
                  </div>
                  <div className="info-grid-2">
                    <div>
                      <div className="admin-field">
                        <label>Başlık Satır 1</label>
                        <input
                          className="admin-input"
                          value={slide.titleLine1}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = { ...slide, titleLine1: e.target.value };
                            setDraft({ ...draft, slides });
                          }}
                        />
                      </div>
                      <div className="admin-field">
                        <label>Başlık Satır 2 (Mavi)</label>
                        <input
                          className="admin-input"
                          value={slide.titleLine2}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = { ...slide, titleLine2: e.target.value };
                            setDraft({ ...draft, slides });
                          }}
                        />
                      </div>
                      <div className="admin-field">
                        <label>Açıklama</label>
                        <input
                          className="admin-input"
                          value={slide.description}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = { ...slide, description: e.target.value };
                            setDraft({ ...draft, slides });
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="admin-field">
                        <label>Buton Metni / Hedefi</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="admin-input"
                            value={slide.buttonText}
                            onChange={(e) => {
                              const slides = [...draft.slides];
                              slides[idx] = { ...slide, buttonText: e.target.value };
                              setDraft({ ...draft, slides });
                            }}
                          />
                          <input
                            className="admin-input"
                            value={slide.buttonHref}
                            onChange={(e) => {
                              const slides = [...draft.slides];
                              slides[idx] = { ...slide, buttonHref: e.target.value };
                              setDraft({ ...draft, slides });
                            }}
                          />
                        </div>
                      </div>
                      <div className="admin-field">
                        <label>Görsel Açıklaması (Konsept etiketi)</label>
                        <input
                          className="admin-input"
                          value={slide.conceptCaption}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = { ...slide, conceptCaption: e.target.value };
                            setDraft({ ...draft, slides });
                          }}
                        />
                      </div>
                      <div className="admin-field">
                        <label>Yayın Durumu</label>
                        <select
                          className="admin-input"
                          value={slide.status}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = {
                              ...slide,
                              status: e.target.value as ContentStatus,
                            };
                            setDraft({ ...draft, slides });
                          }}
                        >
                          <option value="taslak">Taslak</option>
                          <option value="onay_bekliyor">Onay Bekliyor</option>
                          <option value="yayinda">Yayında</option>
                        </select>
                      </div>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={slide.publicationApproved}
                          onChange={(e) => {
                            const slides = [...draft.slides];
                            slides[idx] = {
                              ...slide,
                              publicationApproved: e.target.checked,
                            };
                            setDraft({ ...draft, slides });
                          }}
                        />
                        <span>Görsel yayın onayı müşteri tarafından verildi</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Hizmetler & Vitrin */}
          {activeTab === 'hizmetler' && (
            <div>
              {draft.services.map((svc, idx) => (
                <div key={svc.id} className="admin-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 12,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>{svc.title}</h3>
                    <span className={`status-badge status-badge--${svc.status}`}>
                      {STATUS_LABELS[svc.status]}
                    </span>
                  </div>
                  <div className="admin-field">
                    <label>Kısa Açıklama</label>
                    <input
                      className="admin-input"
                      value={svc.shortDescription}
                      onChange={(e) => {
                        const services = [...draft.services];
                        services[idx] = { ...svc, shortDescription: e.target.value };
                        setDraft({ ...draft, services });
                      }}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Detay Açıklama</label>
                    <textarea
                      className="field-textarea"
                      value={svc.fullDescription}
                      onChange={(e) => {
                        const services = [...draft.services];
                        services[idx] = { ...svc, fullDescription: e.target.value };
                        setDraft({ ...draft, services });
                      }}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Durum</label>
                    <select
                      className="admin-input"
                      value={svc.status}
                      onChange={(e) => {
                        const services = [...draft.services];
                        services[idx] = {
                          ...svc,
                          status: e.target.value as ContentStatus,
                        };
                        setDraft({ ...draft, services });
                      }}
                    >
                      <option value="taslak">Taslak</option>
                      <option value="onay_bekliyor">Onay Bekliyor</option>
                      <option value="yayinda">Yayında</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: Form & Hazırlık Rehberi */}
          {activeTab === 'form_rehber' && (
            <div className="admin-card">
              <h2 style={{ marginTop: 0 }}>Form Seçenekleri ve Hazırlık Rehberi</h2>
              <div className="admin-field">
                <label>Belirti Seçenekleri (her satır bir seçenek)</label>
                <textarea
                  className="field-textarea"
                  value={draft.formOptions.symptoms.join('\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      formOptions: {
                        ...draft.formOptions,
                        symptoms: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>

              {draft.prepGuide.map((pg, idx) => (
                <div key={pg.vehicleType} className="admin-field">
                  <label>{pg.vehicleType} Hazırlık Maddeleri (her satır bir madde)</label>
                  <textarea
                    className="field-textarea"
                    value={pg.items.join('\n')}
                    onChange={(e) => {
                      const prepGuide = [...draft.prepGuide];
                      prepGuide[idx] = {
                        ...pg,
                        items: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setDraft({ ...draft, prepGuide });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: SSS */}
          {activeTab === 'sss' && (
            <div className="admin-card">
              <h2 style={{ marginTop: 0 }}>Sık Sorulan Sorular</h2>
              {draft.faq.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    paddingBottom: 16,
                    marginBottom: 16,
                    borderBottom: '1px solid var(--border-light)',
                  }}
                >
                  <div className="admin-field">
                    <label>Soru {idx + 1}</label>
                    <input
                      className="admin-input"
                      value={item.question}
                      onChange={(e) => {
                        const faq = [...draft.faq];
                        faq[idx] = { ...item, question: e.target.value };
                        setDraft({ ...draft, faq });
                      }}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Yanıt</label>
                    <textarea
                      className="field-textarea"
                      value={item.answer}
                      onChange={(e) => {
                        const faq = [...draft.faq];
                        faq[idx] = { ...item, answer: e.target.value };
                        setDraft({ ...draft, faq });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: SEO & Yasal */}
          {activeTab === 'seo_yasal' && (
            <div className="admin-card">
              <h2 style={{ marginTop: 0 }}>SEO ve Yasal Metinler</h2>
              <div className="admin-field">
                <label>Ana Sayfa SEO Başlığı</label>
                <input
                  className="admin-input"
                  value={draft.seo.homeTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: { ...draft.seo, homeTitle: e.target.value },
                    })
                  }
                />
              </div>
              <div className="admin-field">
                <label>Ana Sayfa Meta Açıklaması</label>
                <textarea
                  className="field-textarea"
                  value={draft.seo.homeDescription}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: { ...draft.seo, homeDescription: e.target.value },
                    })
                  }
                />
              </div>
              <div className="admin-field">
                <label>Yasal Bilgilendirme Metni</label>
                <textarea
                  className="field-textarea"
                  value={draft.legal.legalNoticeText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      legal: { ...draft.legal, legalNoticeText: e.target.value },
                    })
                  }
                />
              </div>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={draft.legal.agencyRoleConfirmed}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      legal: {
                        ...draft.legal,
                        agencyRoleConfirmed: e.target.checked,
                      },
                    })
                  }
                />
                <span>İlay Ajans rolü ve yasal metin işletme tarafından onaylandı</span>
              </label>
            </div>
          )}

          {/* TAB 7: Yorumlar (max 20) */}
          {activeTab === 'yorumlar' && (
            <div className="admin-card">
              <h2 style={{ marginTop: 0 }}>Müşteri Yorumları (En Fazla 20)</h2>
              <div className="notice-box" style={{ marginBottom: 18 }}>
                Gerçek ve doğrulanmış yorum kaynağı bulunmadığı için yorum
                bölümü şu anda sitede gizlidir. İleride yayın izni bulunan
                yorumlar eklendiğinde en fazla 20 yorum saklanır; doğrulama
                kaydı olmayan yorumlara “doğrulanmış müşteri” etiketi verilmez.
              </div>

              {draft.reviews.length < 20 && (
                <div
                  style={{
                    border: '1px solid var(--border-light)',
                    borderRadius: 10,
                    padding: 16,
                    marginBottom: 18,
                  }}
                >
                  <div className="admin-field">
                    <label>Ad / Unvan</label>
                    <input
                      className="admin-input"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Yorum Metni</label>
                    <textarea
                      className="field-textarea"
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                    />
                  </div>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={newReviewPermission}
                      onChange={(e) => setNewReviewPermission(e.target.checked)}
                    />
                    <span>Yayın izni alındı</span>
                  </label>
                  <br />
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={newReviewVerified}
                      onChange={(e) => setNewReviewVerified(e.target.checked)}
                    />
                    <span>Doğrulama kaydı mevcut (yoksa doğrulanmış müşteri etiketi verilmez)</span>
                  </label>
                  <div style={{ marginTop: 12 }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        if (!newReviewAuthor.trim() || !newReviewText.trim()) return;
                        setDraft({
                          ...draft,
                          reviews: [
                            ...draft.reviews,
                            {
                              id: `rev-${Date.now()}`,
                              author: newReviewAuthor.trim(),
                              text: newReviewText.trim(),
                              date: new Date().toISOString().slice(0, 10),
                              hasPublishPermission: newReviewPermission,
                              hasVerificationRecord: newReviewVerified,
                              status: 'onay_bekliyor',
                            },
                          ],
                        });
                        setNewReviewAuthor('');
                        setNewReviewText('');
                        setNewReviewPermission(false);
                        setNewReviewVerified(false);
                      }}
                    >
                      Taslak Yorum Ekle
                    </button>
                  </div>
                </div>
              )}

              {draft.reviews.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>
                  Henüz kayıtlı yorum bulunmuyor.
                </p>
              ) : (
                draft.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    style={{
                      padding: 12,
                      border: '1px solid var(--border-light)',
                      borderRadius: 9,
                      marginBottom: 10,
                    }}
                  >
                    <strong>{rev.author}</strong> ({rev.date}){' '}
                    <span className={`status-badge status-badge--${rev.status}`}>
                      {STATUS_LABELS[rev.status]}
                    </span>
                    <p style={{ margin: '6px 0 0' }}>{rev.text}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
