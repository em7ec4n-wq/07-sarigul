'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  DEFAULT_SITE_CONFIG,
  SiteConfig,
  VehicleType,
} from '@/data/siteData';

export interface ActiveFormSnapshot {
  vehicleType: VehicleType | '';
  model: string;
  modelUnknown: boolean;
  symptom: string;
  otherDescription: string;
  faultCode: string;
  isValid: boolean;
}

export interface CookieConsent {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decided: boolean;
}

interface SiteContextValue {
  config: SiteConfig;
  updateConfig: (next: SiteConfig) => void;
  resetConfig: () => void;
  selectedVehicleType: VehicleType | '';
  setSelectedVehicleType: (vt: VehicleType | '') => void;
  selectedServiceSlug: 'elektrik-elektronik' | 'beyin-tamiri' | '';
  setSelectedServiceSlug: (slug: 'elektrik-elektronik' | 'beyin-tamiri' | '') => void;
  formSnapshot: ActiveFormSnapshot | null;
  setFormSnapshot: (snap: ActiveFormSnapshot | null) => void;
  cookieConsent: CookieConsent;
  saveCookieConsent: (analytics: boolean, marketing: boolean) => void;
  cookiePanelOpen: boolean;
  setCookiePanelOpen: (open: boolean) => void;
  cookieBannerVisible: boolean;
}

const STORAGE_CONFIG_KEY = 'sarigul_admin_config_v1';
const STORAGE_COOKIE_KEY = 'sarigul_cookie_consent_v1';
const SESSION_VEHICLE_KEY = 'sarigul_session_vehicle';
const SESSION_SERVICE_KEY = 'sarigul_session_service';

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [selectedVehicleType, setSelectedVehicleTypeState] = useState<VehicleType | ''>('');
  const [selectedServiceSlug, setSelectedServiceSlugState] = useState<
    'elektrik-elektronik' | 'beyin-tamiri' | ''
  >('');
  const [formSnapshot, setFormSnapshot] = useState<ActiveFormSnapshot | null>(null);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent>({
    necessary: true,
    analytics: false,
    marketing: false,
    decided: true, // Hydrate silently first, then show if undecided
  });
  const [cookiePanelOpen, setCookiePanelOpen] = useState(false);

  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem(STORAGE_CONFIG_KEY);
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig) as SiteConfig;
        if (parsed && parsed.brand && parsed.contact && parsed.slides) {
          setConfig(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }

    try {
      const savedVehicle = sessionStorage.getItem(SESSION_VEHICLE_KEY) as VehicleType | null;
      if (
        savedVehicle === 'Çekici' ||
        savedVehicle === 'Otobüs' ||
        savedVehicle === 'Kamyon'
      ) {
        setSelectedVehicleTypeState(savedVehicle);
      }
      const savedService = sessionStorage.getItem(SESSION_SERVICE_KEY);
      if (
        savedService === 'elektrik-elektronik' ||
        savedService === 'beyin-tamiri'
      ) {
        setSelectedServiceSlugState(savedService);
      }
    } catch {
      // ignore sessionStorage errors
    }

    try {
      const savedConsent = localStorage.getItem(STORAGE_COOKIE_KEY);
      if (savedConsent) {
        const parsed = JSON.parse(savedConsent) as CookieConsent;
        setCookieConsent({
          necessary: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          decided: true,
        });
      } else {
        setCookieConsent({
          necessary: true,
          analytics: false,
          marketing: false,
          decided: false,
        });
      }
    } catch {
      // ignore
    }
  }, []);

  const updateConfig = useCallback((next: SiteConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_CONFIG_KEY);
    } catch {
      // ignore
    }
  }, []);

  const setSelectedVehicleType = useCallback((vt: VehicleType | '') => {
    setSelectedVehicleTypeState(vt);
    try {
      if (vt) {
        sessionStorage.setItem(SESSION_VEHICLE_KEY, vt);
      } else {
        sessionStorage.removeItem(SESSION_VEHICLE_KEY);
      }
    } catch {
      // ignore
    }
  }, []);

  const setSelectedServiceSlug = useCallback(
    (slug: 'elektrik-elektronik' | 'beyin-tamiri' | '') => {
      setSelectedServiceSlugState(slug);
      try {
        if (slug) {
          sessionStorage.setItem(SESSION_SERVICE_KEY, slug);
        } else {
          sessionStorage.removeItem(SESSION_SERVICE_KEY);
        }
      } catch {
        // ignore
      }
    },
    []
  );

  const saveCookieConsent = useCallback((analytics: boolean, marketing: boolean) => {
    const next: CookieConsent = {
      necessary: true,
      analytics,
      marketing,
      decided: true,
    };
    setCookieConsent(next);
    setCookiePanelOpen(false);
    try {
      localStorage.setItem(STORAGE_COOKIE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const cookieBannerVisible = !cookieConsent.decided || cookiePanelOpen;

  return (
    <SiteContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        selectedVehicleType,
        setSelectedVehicleType,
        selectedServiceSlug,
        setSelectedServiceSlug,
        formSnapshot,
        setFormSnapshot,
        cookieConsent,
        saveCookieConsent,
        cookiePanelOpen,
        setCookiePanelOpen,
        cookieBannerVisible,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
