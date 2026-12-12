'use client';

import React, { useState } from 'react';
import { useSite } from '@/lib/siteContext';
import { IconMinus, IconPlus } from './Icons';

interface CustomFaq {
  question: string;
  answer: string;
}

export function FaqSection({
  items,
  title = 'Sık Sorulan Sorular',
}: {
  items?: CustomFaq[];
  title?: string;
}) {
  const { config } = useSite();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const list: CustomFaq[] =
    items ||
    config.faq
      .filter((f) => f.status === 'yayinda')
      .map((f) => ({ question: f.question, answer: f.answer }));

  return (
    <section className="faq-section" aria-labelledby="sss-heading">
      <div className="container">
        <div className="container-inner">
          <h2 id="sss-heading" className="section-heading">
            {title}
          </h2>
          <p className="section-desc">
            Servis sürecimiz hakkında en sık merak edilen sorular ve yanıtları.
          </p>

          <div className="faq-list">
            {list.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;

              return (
                <div key={item.question} className="faq-item">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? (
                        <IconMinus size={20} />
                      ) : (
                        <IconPlus size={20} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="faq-panel"
                    >
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
