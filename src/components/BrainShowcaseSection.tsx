'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { getResponsiveSrcSet } from '@/data/siteData';
import { IconArrowRight } from './Icons';

export function BrainShowcaseSection() {
  const { config } = useSite();
  const showcase = config.showcase;

  if (showcase.status !== 'yayinda') return null;

  return (
    <section
      className="showcase-section"
      aria-labelledby="beyin-vitrin-heading"
    >
      <div className="showcase-wrap">
        <div className="showcase-media">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet={`/mobil/${showcase.imageBase}.webp`}
              type="image/webp"
            />
            <source
              srcSet={getResponsiveSrcSet(showcase.imageBase)}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src={`/${showcase.imageBase}.webp`}
              alt={showcase.alt}
              className="showcase-img"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="showcase-scrim" aria-hidden="true" />
          {showcase.conceptCaption && (
            <span className="concept-badge">{showcase.conceptCaption}</span>
          )}
        </div>

        <div className="container">
          <div className="container-inner">
            <div className="showcase-content">
              <h2
                id="beyin-vitrin-heading"
                className="section-heading section-heading--light"
              >
                {showcase.title}
              </h2>
              <p className="section-desc section-desc--light">
                {showcase.description}
              </p>
              <Link
                href={showcase.buttonHref}
                className="btn btn-outline-light showcase-cta"
              >
                <span>{showcase.buttonText}</span>
                <IconArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
