'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from '@/lib/siteContext';
import { VehicleType } from '@/data/siteData';
import { IconBus, IconCargo, IconCheck, IconTruck } from './Icons';

const VALID_TYPES: VehicleType[] = ['Çekici', 'Otobüs', 'Kamyon'];

export function PrepGuideSection({ showFormTransfer = true }: { showFormTransfer?: boolean }) {
  const { config, selectedVehicleType, setSelectedVehicleType } = useSite();
  const [activeType, setActiveType] = useState<string>('Çekici');

  // When main form vehicle type changes, sync guide automatically
  useEffect(() => {
    if (selectedVehicleType && VALID_TYPES.includes(selectedVehicleType)) {
      setActiveType(selectedVehicleType);
    }
  }, [selectedVehicleType]);

  const isValidSelection = VALID_TYPES.includes(activeType as VehicleType);
  const guideEntry = config.prepGuide.find(
    (g) => g.vehicleType === activeType && g.status === 'yayinda'
  );

  const handleTransferToForm = () => {
    if (!isValidSelection) return;
    setSelectedVehicleType(activeType as VehicleType);
    const formEl = document.getElementById('servis-talebi');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderVehicleIcon = (vt: VehicleType) => {
    if (vt === 'Çekici') return <IconTruck size={18} />;
    if (vt === 'Otobüs') return <IconBus size={18} />;
    return <IconCargo size={18} />;
  };

  return (
    <section
      className="prep-section"
      aria-labelledby="hazirlik-rehberi-heading"
    >
      <div className="container">
        <div className="container-inner prep-grid">
          <div>
            <h2 id="hazirlik-rehberi-heading" className="section-heading">
              Hangi bilgileri iletmeliyim?
            </h2>
            <p className="section-desc" style={{ marginBottom: 0 }}>
              Araç tipinize göre servis görüşmesine hazırlanın.
            </p>

            <div
              className="prep-tabs"
              role="tablist"
              aria-label="Araç tipine göre hazırlık rehberi sekmeleri"
            >
              {VALID_TYPES.map((vt) => {
                const isActive = activeType === vt;
                return (
                  <button
                    key={vt}
                    type="button"
                    role="tab"
                    id={`prep-tab-${vt}`}
                    aria-selected={isActive}
                    aria-controls={`prep-panel-${vt}`}
                    className={`prep-tab ${
                      isActive ? 'prep-tab--active' : ''
                    }`}
                    onClick={() => setActiveType(vt)}
                  >
                    {renderVehicleIcon(vt)}
                    <span>{vt}</span>
                  </button>
                );
              })}
            </div>

            {showFormTransfer && isValidSelection && (
              <button
                type="button"
                className="btn btn-outline-dark prep-sync-btn"
                onClick={handleTransferToForm}
              >
                {activeType} seçimini servis formuna aktar
              </button>
            )}
          </div>

          <div
            id={`prep-panel-${activeType}`}
            role="tabpanel"
            aria-labelledby={`prep-tab-${activeType}`}
            className="prep-list-card"
            aria-live="polite"
          >
            {!isValidSelection ? (
              <p className="prep-status-msg" role="alert">
                Lütfen geçerli bir araç tipi seçin.
              </p>
            ) : !guideEntry || guideEntry.items.length === 0 ? (
              <p className="prep-status-msg" role="alert">
                Hazırlık bilgilerine şu anda ulaşılamıyor. Servisle iletişime
                geçebilirsiniz.
              </p>
            ) : (
              <ul className="prep-list">
                {guideEntry.items.map((item, idx) => (
                  <li key={`${activeType}-${idx}`} className="prep-item">
                    <span className="prep-check" aria-hidden="true">
                      <IconCheck size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
