'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { getResponsiveSrcSet } from '@/data/siteData';
import {
  IconArrowRight,
  IconLocation,
  IconNext,
  IconPause,
  IconPlay,
  IconPrev,
} from './Icons';

export function HeroSlider() {
  const { config } = useSite();
  const slides = config.slides.filter((s) => s.status === 'yayinda');
  const total = slides.length || 1;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number, userInitiated = false) => {
      setCurrent(((index % total) + total) % total);
      if (userInitiated) {
        setPaused(true);
      }
    },
    [total]
  );

  const goNext = useCallback(
    (userInitiated = false) => {
      goTo(current + 1, userInitiated);
    },
    [current, goTo]
  );

  const goPrev = useCallback(
    (userInitiated = false) => {
      goTo(current - 1, userInitiated);
    },
    [current, goTo]
  );

  useEffect(() => {
    if (paused || total <= 1) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev(true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        goNext(true);
      } else {
        goPrev(true);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const formattedIndex = String(current + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="07 Sarıgül Mercedes Ağır Vasıta Hizmet Slaytları"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
    >
      <div className="hero-viewport">
        {slides.map((slide, idx) => {
          const isActive = idx === current;
          const isFirst = idx === 0;
          const HeadingTag = isFirst ? 'h1' : 'h2';

          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? 'hero-slide--active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} / ${total}: ${slide.titleLine1} ${slide.titleLine2}`}
              aria-hidden={!isActive}
            >
              <div className="hero-media">
                <picture>
                  <source
                    media="(max-width: 760px)"
                    srcSet={`/mobil/${slide.imageBase}.webp`}
                    type="image/webp"
                  />
                  <source
                    srcSet={getResponsiveSrcSet(slide.imageBase)}
                    sizes="100vw"
                    type="image/webp"
                  />
                  <img
                    src={`/${slide.imageBase}.webp`}
                    alt={slide.alt}
                    className="hero-img"
                    style={{
                      objectPosition: slide.desktopPosition,
                    }}
                    loading={isFirst ? 'eager' : 'lazy'}
                    fetchPriority={isFirst ? 'high' : 'auto'}
                    decoding={isFirst ? 'sync' : 'async'}
                  />
                </picture>
                <div className="hero-scrim" aria-hidden="true" />
                {slide.conceptCaption && (
                  <span className="concept-badge">{slide.conceptCaption}</span>
                )}
              </div>

              <div className="hero-content-wrap">
                <div className="container-inner">
                  <div className="hero-content">
                    <p className="hero-eyebrow">
                      <IconLocation size={16} className="hero-eyebrow-icon" />
                      <span>{slide.eyebrow}</span>
                    </p>

                    <HeadingTag className="hero-title">
                      <span className="hero-title-line1">
                        {slide.titleLine1}
                      </span>
                      <span className="hero-title-line2">
                        {slide.titleLine2}
                      </span>
                    </HeadingTag>

                    <p className="hero-desc">{slide.description}</p>

                    <Link
                      href={slide.buttonHref}
                      className="btn btn-primary hero-cta"
                      tabIndex={isActive ? 0 : -1}
                    >
                      <span>{slide.buttonText}</span>
                      <IconArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="hero-controls" aria-label="Slayt kontrolleri">
          <button
            type="button"
            className="hero-ctrl-btn"
            aria-label="Önceki slayt"
            onClick={() => goPrev(true)}
          >
            <IconPrev size={18} />
          </button>

          <span className="hero-counter" aria-live="polite">
            {formattedIndex} / {formattedTotal}
          </span>

          <button
            type="button"
            className="hero-ctrl-btn"
            aria-label="Sonraki slayt"
            onClick={() => goNext(true)}
          >
            <IconNext size={18} />
          </button>

          <button
            type="button"
            className="hero-ctrl-btn"
            aria-label={
              paused ? 'Otomatik geçişi başlat' : 'Otomatik geçişi duraklat'
            }
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <IconPlay size={15} /> : <IconPause size={15} />}
          </button>

          <div className="hero-dots" aria-hidden="true">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                tabIndex={-1}
                className={`hero-dot ${
                  idx === current ? 'hero-dot--active' : ''
                }`}
                onClick={() => goTo(idx, true)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
