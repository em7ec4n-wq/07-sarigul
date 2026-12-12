'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/lib/siteContext';
import { getResponsiveSrcSet } from '@/data/siteData';
import { IconBolt, IconChip, IconNext } from './Icons';

export function ServicesSection({
  headingTag = 'h2',
}: {
  headingTag?: 'h1' | 'h2';
}) {
  const { config } = useSite();
  const publishedServices = config.services.filter(
    (s) => s.status === 'yayinda'
  );
  const Heading = headingTag;

  return (
    <section className="services-section" aria-labelledby="hizmetlerimiz-heading">
      <div className="container">
        <div className="container-inner">
          <Heading id="hizmetlerimiz-heading" className="section-heading">
            Hizmetlerimiz
          </Heading>
          <p className="section-desc">
            Yalnızca Mercedes ağır vasıtalara yönelik elektrik, elektronik ve
            beyin tamiri hizmetleri.
          </p>

          <div className="services-grid">
            {publishedServices.map((service) => (
              <Link
                key={service.id}
                href={`/hizmetlerimiz/${service.slug}`}
                className="service-card"
              >
                <div className="service-card-media">
                  <img
                    src={`/${service.imageBase}.webp`}
                    srcSet={getResponsiveSrcSet(service.imageBase)}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    alt={service.alt}
                    className="service-card-img"
                    loading="lazy"
                    decoding="async"
                  />
                  {service.conceptCaption && (
                    <span className="concept-badge">
                      {service.conceptCaption}
                    </span>
                  )}
                </div>

                <div className="service-card-body">
                  <div className="service-card-main">
                    <div className="service-card-title-row">
                      {service.slug === 'elektrik-elektronik' ? (
                        <IconBolt size={26} className="service-card-icon" />
                      ) : (
                        <IconChip size={26} className="service-card-icon" />
                      )}
                      <h3 className="service-card-title">{service.title}</h3>
                    </div>
                    <p className="service-card-desc">
                      {service.shortDescription}
                    </p>
                  </div>

                  <IconNext size={22} className="service-card-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
