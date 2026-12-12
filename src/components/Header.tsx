'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from '@/lib/siteContext';
import { IconClose, IconMenu, IconPhone } from './Icons';

const NAV_ITEMS = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Hizmetlerimiz', href: '/hizmetlerimiz' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'İletişim', href: '/iletisim' },
];

export function Header() {
  const pathname = usePathname();
  const { config } = useSite();
  const [callOpen, setCallOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const callRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCallOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setCallOpen(false);
        setDrawerOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (callRef.current && !callRef.current.contains(e.target as Node)) {
        setCallOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="site-header">
        <div className="container" style={{ height: '100%' }}>
          <div className="container-inner header-inner">
            <Link
              href="/"
              className="header-logo-link"
              aria-label="07 Sarıgül Truck Bus Otomotiv Ana Sayfa"
            >
              <img
                src={config.brand.logoPath}
                alt="07 Sarıgül Truck Bus Otomotiv"
                className="header-logo"
                width={238}
                height={64}
              />
            </Link>

            <nav className="header-nav" aria-label="Ana menü">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`header-nav-link ${
                    isActive(item.href) ? 'header-nav-link--active' : ''
                  }`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="header-actions" ref={callRef}>
              <button
                type="button"
                className="btn btn-primary call-trigger"
                aria-expanded={callOpen}
                aria-haspopup="true"
                onClick={() => setCallOpen((prev) => !prev)}
              >
                <IconPhone size={17} />
                <span>Hemen Ara</span>
              </button>

              {callOpen && (
                <div
                  className="call-dropdown"
                  role="dialog"
                  aria-label="Telefon seçimi"
                >
                  <p className="call-dropdown-title">Servis Telefonları</p>
                  {config.contact.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="call-dropdown-item"
                      onClick={() => setCallOpen(false)}
                    >
                      <span>
                        <span className="call-dropdown-name">{p.name}</span>
                        <span className="call-dropdown-num">{p.display}</span>
                      </span>
                      <IconPhone size={18} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Menüyü aç"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <IconMenu size={24} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            id="mobile-nav-drawer"
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobil navigasyon menüsü"
          >
            <div>
              <div className="drawer-top">
                <img
                  src={config.brand.logoPath}
                  alt="07 Sarıgül Truck Bus Otomotiv"
                  width={145}
                  height={39}
                />
                <button
                  type="button"
                  className="drawer-close-btn"
                  aria-label="Menüyü kapat"
                  onClick={() => setDrawerOpen(false)}
                >
                  <IconClose size={22} />
                </button>
              </div>

              <nav className="drawer-nav" aria-label="Mobil menü">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`drawer-nav-link ${
                      isActive(item.href) ? 'drawer-nav-link--active' : ''
                    }`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="drawer-phones">
              <p className="drawer-phones-label">Hemen Ara</p>
              {config.contact.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="drawer-phone-link"
                >
                  <span>{p.name}</span>
                  <span>{p.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
