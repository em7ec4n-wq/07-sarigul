'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { VehicleType } from '@/data/siteData';
import {
  IconAlert,
  IconBus,
  IconCargo,
  IconCheck,
  IconClipboard,
  IconModel,
  IconTruck,
  IconWhatsApp,
} from './Icons';

interface FormErrors {
  vehicleType?: string;
  model?: string;
  symptom?: string;
  otherDescription?: string;
}

const KNOWN_VEHICLE_EXCLUSIVE_MODELS: Record<VehicleType, string[]> = {
  Çekici: ['actros', 'axor', 'arocs'],
  Kamyon: ['actros', 'axor', 'arocs', 'atego'],
  Otobüs: ['travego', 'tourismo', 'intouro', 'conecto', 'o403', 'o303'],
};

function isModelIncompatible(
  newVehicleType: VehicleType,
  currentModel: string
): boolean {
  const clean = currentModel.trim().toLowerCase().replace(/^mercedes\s+/i, '');
  if (!clean) return false;
  const allowedForNew = KNOWN_VEHICLE_EXCLUSIVE_MODELS[newVehicleType];
  if (allowedForNew.some((m) => clean.includes(m))) return false;
  const allOthers = (
    Object.keys(KNOWN_VEHICLE_EXCLUSIVE_MODELS) as VehicleType[]
  )
    .filter((vt) => vt !== newVehicleType)
    .flatMap((vt) => KNOWN_VEHICLE_EXCLUSIVE_MODELS[vt]);
  return allOthers.some((m) => clean.includes(m));
}

export function ServiceRequestSection() {
  const {
    config,
    selectedVehicleType,
    setSelectedVehicleType,
    selectedServiceSlug,
    setSelectedServiceSlug,
    setFormSnapshot,
  } = useSite();

  const [vehicleType, setVehicleType] = useState<VehicleType | ''>('');
  const [model, setModel] = useState('');
  const [modelUnknown, setModelUnknown] = useState(false);
  const [symptom, setSymptom] = useState('');
  const [otherDescription, setOtherDescription] = useState('');
  const [faultCode, setFaultCode] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [modelCompatibilityNotice, setModelCompatibilityNotice] = useState('');
  const [isExampleMode, setIsExampleMode] = useState(false);

  // Initialize from URL query params (?service=... or ?ornek=1) and sessionStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const exampleParam = params.get('ornek');

    if (exampleParam === '1') {
      setIsExampleMode(true);
      setVehicleType('Çekici');
      setModel('Actros');
      setModelUnknown(false);
      setSymptom('Araç çalışmıyor');
      return;
    }

    if (serviceParam === 'elektrik-elektronik') {
      setSelectedServiceSlug('elektrik-elektronik');
      setSymptom((prev) => prev || 'Elektrik sorunu');
    } else if (serviceParam === 'beyin-tamiri') {
      setSelectedServiceSlug('beyin-tamiri');
      setSymptom((prev) => prev || 'Beyin arızası şüphesi');
    } else if (selectedServiceSlug === 'elektrik-elektronik') {
      setSymptom((prev) => prev || 'Elektrik sorunu');
    } else if (selectedServiceSlug === 'beyin-tamiri') {
      setSymptom((prev) => prev || 'Beyin arızası şüphesi');
    }
  }, [selectedServiceSlug, setSelectedServiceSlug]);

  // Listen for prefill events from interactive homepage symptom cards
  useEffect(() => {
    function onPrefillSymptom(e: Event) {
      const detail = (e as CustomEvent<{ symptom?: string }>).detail;
      if (detail?.symptom) {
        setIsExampleMode(false);
        setSymptom(detail.symptom);
        setErrors((prev) => ({
          ...prev,
          symptom: undefined,
          otherDescription: undefined,
        }));
      }
    }
    window.addEventListener('sarigul:prefill-symptom', onPrefillSymptom);
    return () =>
      window.removeEventListener('sarigul:prefill-symptom', onPrefillSymptom);
  }, []);

  // Sync if context selectedVehicleType changes from outside (e.g. prep guide or vehicle group cards)
  useEffect(() => {
    if (selectedVehicleType && selectedVehicleType !== vehicleType) {
      if (
        model &&
        !modelUnknown &&
        isModelIncompatible(selectedVehicleType, model)
      ) {
        setModel('');
        setModelCompatibilityNotice(
          `${selectedVehicleType} seçildi. Önceki model (${model}) bu araç tipiyle uyumlu görünmüyor; lütfen ${selectedVehicleType.toLowerCase()} modelini yeniden belirtin.`
        );
      } else {
        setModelCompatibilityNotice('');
      }
      setVehicleType(selectedVehicleType);
    }
  }, [selectedVehicleType]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleVehicleTypeChange = (nextVt: VehicleType | '') => {
    setIsExampleMode(false);
    setVehicleType(nextVt);
    setSelectedVehicleType(nextVt);
    setErrors((prev) => ({ ...prev, vehicleType: undefined }));

    if (
      nextVt &&
      model &&
      !modelUnknown &&
      isModelIncompatible(nextVt, model)
    ) {
      const oldModel = model;
      setModel('');
      setModelCompatibilityNotice(
        `Araç tipi ${nextVt} olarak değiştirildi. "${oldModel}" bu araç tipiyle uyumlu değil; lütfen ${nextVt.toLowerCase()} modelinizi yeniden girin veya "Modeli bilmiyorum" seçeneğini işaretleyin.`
      );
    } else {
      setModelCompatibilityNotice('');
    }
  };

  const modelSuggestions = useMemo(() => {
    if (vehicleType && config.formOptions.modelSuggestions[vehicleType]) {
      return config.formOptions.modelSuggestions[vehicleType];
    }
    return ['Actros', 'Axor', 'Arocs', 'Atego', 'Travego', 'Tourismo'];
  }, [config.formOptions.modelSuggestions, vehicleType]);

  const hasAnySelection = Boolean(
    vehicleType ||
      model.trim() ||
      modelUnknown ||
      symptom ||
      faultCode.trim() ||
      otherDescription.trim()
  );

  const isFormValid = Boolean(
    vehicleType &&
      (modelUnknown || model.trim().length > 0) &&
      symptom &&
      (symptom !== 'Diğer' || otherDescription.trim().length > 0)
  );

  useEffect(() => {
    if (!isExampleMode && isFormValid) {
      setFormSnapshot({
        vehicleType,
        model,
        modelUnknown,
        symptom,
        otherDescription,
        faultCode,
        isValid: true,
      });
    } else {
      setFormSnapshot(null);
    }
  }, [
    isExampleMode,
    isFormValid,
    vehicleType,
    model,
    modelUnknown,
    symptom,
    otherDescription,
    faultCode,
    setFormSnapshot,
  ]);

  const formattedModelSummary = useMemo(() => {
    if (modelUnknown) return 'Model bilinmiyor';
    const trimmed = model.trim();
    if (!trimmed) return '';
    return /^mercedes/i.test(trimmed) ? trimmed : `Mercedes ${trimmed}`;
  }, [model, modelUnknown]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!vehicleType) {
      nextErrors.vehicleType = 'Lütfen araç tipinizi seçin.';
    }
    if (!modelUnknown && !model.trim()) {
      nextErrors.model =
        'Lütfen araç modelinizi belirtin veya modelin bilinmediğini seçin.';
    }
    if (!symptom) {
      nextErrors.symptom = 'Lütfen yaşadığınız sorunu seçin.';
    }
    if (symptom === 'Diğer' && !otherDescription.trim()) {
      nextErrors.otherDescription = 'Lütfen arızayı kısaca açıklayın.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isExampleMode) {
      setIsExampleMode(false);
    }
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const lines: string[] = [
      'Merhaba 07 Sarıgül, Mercedes ağır vasıtam için servis ve fiyat bilgisi almak istiyorum.',
      '',
      `Araç tipi: ${vehicleType}`,
      `Model: ${formattedModelSummary}`,
      `Belirti: ${symptom}`,
    ];

    if (faultCode.trim()) {
      lines.push(`Arıza kodu: ${faultCode.trim()}`);
    }
    if (symptom === 'Diğer' && otherDescription.trim()) {
      lines.push(`Açıklama: ${otherDescription.trim()}`);
    }

    lines.push(
      '',
      'Nasıl ilerlemem gerektiği konusunda bilgi verebilir misiniz?'
    );

    const url = `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderVehicleIcon = (vt: VehicleType) => {
    if (vt === 'Çekici') return <IconTruck size={24} />;
    if (vt === 'Otobüs') return <IconBus size={24} />;
    return <IconCargo size={24} />;
  };

  return (
    <section
      id="servis-talebi"
      className="request-section"
      aria-labelledby="servis-talebi-heading"
    >
      <div className="container">
        <div className="container-inner request-grid">
          <div>
            <h2 id="servis-talebi-heading" className="section-heading">
              Servis Talebi Oluştur
            </h2>
            <p className="section-desc">
              Aracınızı ve yaşadığınız sorunu seçin. Yalnızca Mercedes ağır
              vasıtalara (çekici, kamyon ve otobüs) hizmet verilmektedir.
            </p>

            <form
              className="request-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Servis talebi oluşturma formu"
            >
              {/* Alan 1: Modern Araç Tipi Kartları */}
              <div className="field-group">
                <span className="option-section-label">
                  <span>1. Araç Tipini Seçin *</span>
                </span>
                <div
                  className="vehicle-tile-grid"
                  role="radiogroup"
                  aria-label="Araç tipi seçimi"
                >
                  {config.formOptions.vehicleTypes.map((vt) => {
                    const isSelected = vehicleType === vt;
                    return (
                      <button
                        key={vt}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`vehicle-tile ${
                          isSelected ? 'vehicle-tile--active' : ''
                        }`}
                        onClick={() => handleVehicleTypeChange(vt)}
                      >
                        {isSelected && (
                          <span
                            className="vehicle-tile-check"
                            aria-hidden="true"
                          >
                            <IconCheck size={12} />
                          </span>
                        )}
                        {renderVehicleIcon(vt)}
                        <span>{vt}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.vehicleType && (
                  <p id="arac-tipi-error" className="field-error" role="alert">
                    {errors.vehicleType}
                  </p>
                )}
              </div>

              {/* Alan 2: Model + Hızlı Seçim Etiketleri */}
              <div className="field-group">
                <span className="option-section-label">
                  <span>2. Mercedes Modeli *</span>
                </span>
                <div
                  className={`field-box ${
                    errors.model ? 'field-box--error' : ''
                  }`}
                >
                  <span className="field-icon">
                    <IconModel size={22} />
                  </span>
                  <div className="field-inner">
                    <label htmlFor="arac-model" className="field-label">
                      Model yazın veya aşağıdan seçin
                    </label>
                    <input
                      id="arac-model"
                      type="text"
                      list="mercedes-model-onerileri"
                      className="field-control"
                      placeholder={
                        modelUnknown
                          ? 'Model bilinmiyor seçildi'
                          : 'Örn. Actros, Axor, Travego'
                      }
                      value={modelUnknown ? '' : model}
                      disabled={modelUnknown}
                      onChange={(e) => {
                        setIsExampleMode(false);
                        setModel(e.target.value);
                        setModelCompatibilityNotice('');
                        setErrors((prev) => ({ ...prev, model: undefined }));
                      }}
                      aria-invalid={Boolean(errors.model)}
                      aria-describedby={
                        errors.model ? 'arac-model-error' : 'arac-model-hint'
                      }
                    />
                    <datalist id="mercedes-model-onerileri">
                      {modelSuggestions.map((m) => (
                        <option key={m} value={m} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {!modelUnknown && (
                  <div
                    className="model-pills"
                    aria-label="Hızlı model önerileri"
                  >
                    {modelSuggestions.map((m) => {
                      const isPicked =
                        model.trim().toLowerCase() === m.toLowerCase();
                      return (
                        <button
                          key={m}
                          type="button"
                          className={`model-pill ${
                            isPicked ? 'model-pill--active' : ''
                          }`}
                          onClick={() => {
                            setIsExampleMode(false);
                            setModel(m);
                            setModelCompatibilityNotice('');
                            setErrors((prev) => ({ ...prev, model: undefined }));
                          }}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="field-checkbox-row">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={modelUnknown}
                      onChange={(e) => {
                        setIsExampleMode(false);
                        setModelUnknown(e.target.checked);
                        if (e.target.checked) {
                          setModel('');
                          setModelCompatibilityNotice('');
                          setErrors((prev) => ({ ...prev, model: undefined }));
                        }
                      }}
                    />
                    <span>Modeli bilmiyorum</span>
                  </label>
                  <p id="arac-model-hint" className="field-hint">
                    Model önerileri yazım kolaylığı içindir; kesin kapsam
                    servis görüşmesinde teyit edilir.
                  </p>
                </div>

                {modelCompatibilityNotice && (
                  <p className="field-warning" role="status">
                    {modelCompatibilityNotice}
                  </p>
                )}

                {errors.model && (
                  <p id="arac-model-error" className="field-error" role="alert">
                    {errors.model}
                  </p>
                )}
              </div>

              {/* Alan 3: Modern Belirti Seçim Kutucukları */}
              <div className="field-group">
                <span className="option-section-label">
                  <span>3. Yaşanan Sorun / Belirti *</span>
                </span>
                <div
                  className="symptom-tile-grid"
                  role="radiogroup"
                  aria-label="Arıza belirtisi seçimi"
                >
                  {config.formOptions.symptoms.map((sym) => {
                    const isSelected = symptom === sym;
                    return (
                      <button
                        key={sym}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`symptom-tile ${
                          isSelected ? 'symptom-tile--active' : ''
                        }`}
                        onClick={() => {
                          setIsExampleMode(false);
                          setSymptom(sym);
                          setErrors((prev) => ({
                            ...prev,
                            symptom: undefined,
                            otherDescription: undefined,
                          }));
                        }}
                      >
                        <span>{sym}</span>
                        <span className="symptom-tile-dot" aria-hidden="true">
                          {isSelected && <IconCheck size={12} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.symptom && (
                  <p
                    id="ariza-belirti-error"
                    className="field-error"
                    role="alert"
                  >
                    {errors.symptom}
                  </p>
                )}
              </div>

              {/* Diğer seçildiğinde kısa açıklama */}
              {symptom === 'Diğer' && (
                <div className="field-group">
                  <label htmlFor="diger-aciklama" className="field-label">
                    Kısa açıklama *
                  </label>
                  <textarea
                    id="diger-aciklama"
                    className={`field-textarea ${
                      errors.otherDescription ? 'field-box--error' : ''
                    }`}
                    placeholder="Yaşadığınız sorunu kısaca yazın..."
                    value={otherDescription}
                    onChange={(e) => {
                      setIsExampleMode(false);
                      setOtherDescription(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        otherDescription: undefined,
                      }));
                    }}
                    aria-invalid={Boolean(errors.otherDescription)}
                    aria-describedby={
                      errors.otherDescription ? 'diger-error' : undefined
                    }
                  />
                  {errors.otherDescription && (
                    <p id="diger-error" className="field-error" role="alert">
                      {errors.otherDescription}
                    </p>
                  )}
                </div>
              )}

              {/* İsteğe bağlı arıza kodu */}
              <div className="field-group">
                <div className="field-box">
                  <div className="field-inner">
                    <label htmlFor="ariza-kodu" className="field-label">
                      Arıza kodu (isteğe bağlı)
                    </label>
                    <input
                      id="ariza-kodu"
                      type="text"
                      className="field-control"
                      placeholder="Varsa ekranda görünen arıza kodu"
                      value={faultCode}
                      onChange={(e) => {
                        setIsExampleMode(false);
                        setFaultCode(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <p className="form-legal-note">
                Gönderim işlemi WhatsApp üzerinden doğrudan 07 Sarıgül Truck Bus
                Otomotiv işletmesine yönlendirilir. Veri sorumlusu bilgileri ve
                kişisel verilerin işlenmesi hakkında{' '}
                <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’ni
                inceleyebilirsiniz.
              </p>

              <button type="submit" className="sr-only">
                WhatsApp’tan Gönder
              </button>
            </form>
          </div>

          {/* Sağ Sonuç Paneli */}
          <aside className="summary-panel" aria-live="polite">
            <div className="summary-header">
              <div className="summary-title-wrap">
                <IconClipboard size={24} className="summary-icon" />
                <h3 className="summary-title">Talep Özeti</h3>
              </div>
              {isExampleMode && (
                <span className="summary-example-badge">Örnek</span>
              )}
            </div>

            {!hasAnySelection ? (
              <p className="summary-empty">
                Araç bilgilerinizi seçtiğinizde talep özetiniz burada görünecek.
              </p>
            ) : (
              <ul className="summary-list">
                {vehicleType && (
                  <li className="summary-row-card">
                    <IconTruck size={18} className="summary-row-icon" />
                    <span>
                      <strong>Araç tipi:</strong> {vehicleType}
                    </span>
                  </li>
                )}
                {formattedModelSummary && (
                  <li className="summary-row-card">
                    <IconModel size={18} className="summary-row-icon" />
                    <span>
                      <strong>Model:</strong> {formattedModelSummary}
                    </span>
                  </li>
                )}
                {symptom && (
                  <li className="summary-row-card">
                    <IconAlert size={18} className="summary-row-icon" />
                    <span>
                      <strong>Belirti:</strong> {symptom}
                    </span>
                  </li>
                )}
                {faultCode.trim() && (
                  <li className="summary-row-card">
                    <span>
                      <strong>Arıza kodu:</strong> {faultCode.trim()}
                    </span>
                  </li>
                )}
                {symptom === 'Diğer' && otherDescription.trim() && (
                  <li className="summary-row-card">
                    <span>
                      <strong>Açıklama:</strong> {otherDescription.trim()}
                    </span>
                  </li>
                )}
              </ul>
            )}

            <button
              type="button"
              className="btn btn-whatsapp btn-full summary-whatsapp-btn"
              onClick={handleSubmit}
            >
              <IconWhatsApp size={22} />
              <span>WhatsApp’tan Gönder</span>
            </button>

            <p className="summary-footnote">
              İletişim WhatsApp (0552 827 79 07) üzerinden sağlanır. Fiyat ve
              süre bilgisi inceleme sonrası paylaşılır.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
