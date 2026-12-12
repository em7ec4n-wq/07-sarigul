import React from 'react';
import Link from 'next/link';
import { IconArrowRight } from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="notfound-wrap">
      <div className="container">
        <div className="container-inner">
          <p className="notfound-code">404</p>
          <h1
            className="section-heading"
            style={{ justifyContent: 'center', marginBottom: 14 }}
          >
            Aradığınız sayfa bulunamadı.
          </h1>
          <p className="section-desc" style={{ maxWidth: 480, margin: '0 auto 28px' }}>
            Erişmeye çalıştığınız sayfa taşınmış veya kaldırılmış olabilir.
          </p>
          <Link href="/" className="btn btn-primary">
            <span>Ana Sayfaya Dön</span>
            <IconArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
