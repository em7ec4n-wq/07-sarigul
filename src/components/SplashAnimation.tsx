'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from '@/lib/siteContext';

const SPLASH_KEY = 'sarigul_splash_seen';

export function SplashAnimation() {
  const { config } = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const alreadySeen = sessionStorage.getItem(SPLASH_KEY);
      if (alreadySeen) return;

      sessionStorage.setItem(SPLASH_KEY, '1');
      setVisible(true);

      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 670);

      return () => window.clearTimeout(timer);
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="splash-overlay" aria-hidden="true">
      <img
        src={config.brand.logoPath}
        alt=""
        className="splash-logo"
        onError={() => setVisible(false)}
      />
    </div>
  );
}
