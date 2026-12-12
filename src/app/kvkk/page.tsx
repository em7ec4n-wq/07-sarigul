import type { Metadata } from 'next';
import React from 'react';
import { DEFAULT_SITE_CONFIG } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni | 07 Sarıgül Truck Bus Otomotiv',
  description:
    '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında 07 Sarıgül Truck Bus Otomotiv aydınlatma metni.',
  alternates: {
    canonical: '/kvkk',
  },
};

export default function KvkkPage() {
  const { contact } = DEFAULT_SITE_CONFIG;

  return (
    <section className="page-section">
      <div className="container">
        <div className="container-inner legal-prose">
          <h1 className="section-heading">KVKK Aydınlatma Metni</h1>

          <div className="warning-box" style={{ marginBottom: 22 }}>
            <strong>Yayın Öncesi Onay Notu:</strong> Veri sorumlusu resmî ticari
            unvanı ve iletişim e-posta adresi işletme onayının ardından
            güncellenecektir.
          </div>

          <h2>1. Veri Sorumlusu</h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca,
            servis talebi ve iletişim süreçlerindeki kişisel verileriniz,{' '}
            {contact.fullAddress} adresinde faaliyet gösteren 07 Sarıgül Truck
            Bus Otomotiv işletmesi tarafından işlenmektedir.
          </p>

          <h2>2. Hangi Veriler Nasıl İşlenir?</h2>
          <p>
            Sitedeki “Servis Talebi Oluştur” formunda seçtiğiniz araç tipi,
            model, belirti ve isteğe bağlı arıza kodu bilgileri yalnızca
            WhatsApp mesaj metnini oluşturmak amacıyla tarayıcınızda anlık
            olarak işlenir. Telefon numarası, ad-soyad veya serbest açıklama
            gibi kişisel bilgiler tarayıcıya kalıcı olarak kaydedilmez.
          </p>
          <p>
            “WhatsApp’tan Gönder” veya “WhatsApp’tan Yaz” butonlarını
            kullandığınızda, kendi onayınızla WhatsApp uygulaması üzerinden
            doğrudan işletme hattına ({contact.phones[1].display}) yönlendirilirsiniz.
          </p>

          <h2>3. İşleme Amacı</h2>
          <p>
            İletişim kanalları üzerinden paylaştığınız bilgiler yalnızca Mercedes
            ağır vasıta elektrik, elektronik ve beyin tamiri talebinizin
            değerlendirilmesi ve size geri dönüş sağlanması amacıyla kullanılır.
          </p>

          <h2>4. KVKK Kapsamındaki Haklarınız</h2>
          <p>
            KVKK’nın 11. maddesi uyarınca kişisel verilerinizin işlenip
            işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini
            veya silinmesini isteme haklarına sahipsiniz. Talepleriniz için
            işletme adresimiz veya telefon hatlarımız üzerinden bizimle
            iletişime geçebilirsiniz.
          </p>
        </div>
      </div>
    </section>
  );
}
