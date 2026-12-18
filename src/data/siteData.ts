export type ContentStatus = 'taslak' | 'onay_bekliyor' | 'yayinda';

export type VehicleType = 'Çekici' | 'Otobüs' | 'Kamyon';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  imageBase: 'arac' | 'kablo' | 'kart';
  desktopPosition: string;
  mobilePosition: string;
  alt: string;
  conceptCaption: string;
  publicationApproved: boolean;
  status: ContentStatus;
}

export interface ServiceItem {
  id: string;
  slug: 'elektrik-elektronik' | 'beyin-tamiri';
  title: string;
  shortDescription: string;
  fullDescription: string;
  imageBase: 'kablo' | 'kart';
  detailImageBase?: 'beyin';
  iconPath: string;
  alt: string;
  conceptCaption: string;
  symptomsList: string[];
  faultCodeNote?: string;
  faq: { question: string; answer: string }[];
  status: ContentStatus;
}

export interface PrepGuideItem {
  vehicleType: VehicleType;
  items: string[];
  status: ContentStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  status: ContentStatus;
}

export interface ReviewItem {
  id: string;
  author: string;
  text: string;
  date: string;
  hasPublishPermission: boolean;
  hasVerificationRecord: boolean;
  status: ContentStatus;
}

export interface SiteConfig {
  brand: {
    name: string;
    subName: string;
    logoPath: string;
    commercialTitle: string; // Boş ise müşteri onayı bekleniyor olarak işaretlenir
    sector: string;
    workingHoursNote: string; // 7/24 ibaresinin kapsamı müşteri onayı sonrası netleştirilir
    status: ContentStatus;
  };
  contact: {
    phones: {
      name: string;
      display: string;
      tel: string;
    }[];
    whatsappNumber: string;
    addressLine1: string;
    addressLine2: string;
    fullAddress: string;
    mapsUrl: string;
    status: ContentStatus;
  };
  slides: HeroSlide[];
  services: ServiceItem[];
  formOptions: {
    vehicleTypes: VehicleType[];
    symptoms: string[];
    modelSuggestions: Record<VehicleType, string[]>;
  };
  prepGuide: PrepGuideItem[];
  faq: FaqItem[];
  showcase: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    imageBase: 'beyin';
    alt: string;
    conceptCaption: string;
    publicationApproved: boolean;
    status: ContentStatus;
  };
  seo: {
    siteUrl: string;
    homeTitle: string;
    homeDescription: string;
    status: ContentStatus;
  };
  legal: {
    agencyRoleConfirmed: boolean;
    legalNoticeText: string;
    kvkkSummary: string;
    cookieSummary: string;
    status: ContentStatus;
  };
  reviews: ReviewItem[]; // En fazla 20 yorum, doğrulanmış kaynak yoksa gösterilmez
}

export const FULL_ADDRESS =
  'Yeşilbayır Mah. Akdeniz Blv. No: 113 BA Döşemealtı / Antalya';

export const MAP_COORDS = {
  lat: 36.9767,
  lng: 30.622368,
  dms: '36°58\'36.1"N 30°37\'20.5"E',
  plusCode: 'XJGC+MWH Döşemealtı, Antalya',
};

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_COORDS.lat.toFixed(
  6
)},${MAP_COORDS.lng.toFixed(6)}`;

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    name: '07 Sarıgül',
    subName: 'Truck Bus Otomotiv',
    logoPath: '/logo.svg',
    commercialTitle: '', // Müşteri onayı bekleniyor (eksik bilgi)
    sector: 'Mercedes ağır vasıta elektrik ve elektronik servisi',
    workingHoursNote:
      'Kartvizitte 7/24 ibaresi yer almaktadır; telefon erişimi ve fiziksel atölye çalışma saatleri işletme onayı sonrası netleştirilecektir.',
    status: 'yayinda',
  },
  contact: {
    phones: [
      {
        name: 'Şaban Usta',
        display: '0537 995 31 41',
        tel: '+905379953141',
      },
      {
        name: 'Bahattin Usta',
        display: '0552 827 79 07',
        tel: '+905528277907',
      },
    ],
    whatsappNumber: '905528277907',
    addressLine1: 'Yeşilbayır Mah. Akdeniz Blv. No: 113 BA',
    addressLine2: 'Döşemealtı / Antalya',
    fullAddress: FULL_ADDRESS,
    mapsUrl: MAPS_URL,
    status: 'yayinda',
  },
  slides: [
    {
      id: 'slide-1',
      eyebrow: 'DÖŞEMEALTI / ANTALYA',
      titleLine1: 'Mercedes Ağır Vasıta',
      titleLine2: 'Elektrik & Elektronik',
      description: 'Kamyon ve otobüsler için beyin tamiri.',
      buttonText: 'Servis Talebi Oluştur',
      buttonHref: '/#servis-talebi',
      imageBase: 'arac',
      desktopPosition: 'center center',
      mobilePosition: '99% center',
      alt: 'Mercedes ağır vasıta çekici ve otobüs konsept görseli.',
      conceptCaption: 'Konsept görsel',
      publicationApproved: false,
      status: 'yayinda',
    },
    {
      id: 'slide-2',
      eyebrow: 'DÖŞEMEALTI / ANTALYA',
      titleLine1: 'Mercedes Ağır Vasıta',
      titleLine2: 'Elektrik & Elektronik',
      description:
        'Aracınızdaki elektrik ve elektronik sorunları için bizimle iletişime geçin.',
      buttonText: 'Hizmeti İncele',
      buttonHref: '/hizmetlerimiz/elektrik-elektronik',
      imageBase: 'kablo',
      desktopPosition: '85% center',
      mobilePosition: '85% center',
      alt: 'Ağır vasıta elektrik bağlantı soketi ve kablo tesisatı.',
      conceptCaption: 'Konsept görsel',
      publicationApproved: false,
      status: 'yayinda',
    },
    {
      id: 'slide-3',
      eyebrow: 'DÖŞEMEALTI / ANTALYA',
      titleLine1: 'Mercedes Ağır Vasıta',
      titleLine2: 'Beyin Tamiri',
      description:
        'Arıza belirtisini ve varsa arıza kodunu bizimle paylaşın.',
      buttonText: 'Beyin Tamirini İncele',
      buttonHref: '/hizmetlerimiz/beyin-tamiri',
      imageBase: 'kart',
      desktopPosition: '80% center',
      mobilePosition: '80% center',
      alt: 'Ağır vasıta elektronik kontrol ünitesi devre kartı.',
      conceptCaption: 'Konsept görsel',
      publicationApproved: false,
      status: 'yayinda',
    },
  ],
  services: [
    {
      id: 'elektrik-elektronik',
      slug: 'elektrik-elektronik',
      title: 'Elektrik & Elektronik',
      shortDescription:
        'Mercedes ağır vasıta elektrik ve elektronik arızaları.',
      fullDescription:
        'Antalya Döşemealtı’nda yalnızca Mercedes ağır vasıta (çekici, kamyon ve otobüs) elektrik ve elektronik sistemlerine yönelik servis hizmeti sunuyoruz. Aracınızda karşılaştığınız elektrik veya elektronik sorunları bizimle paylaşarak servis süreci hakkında bilgi alabilirsiniz.',
      imageBase: 'kablo',
      iconPath: '/simsek.svg',
      alt: 'Ağır vasıta elektrik bağlantı soketi ve kablo tesisatı.',
      conceptCaption: 'Konsept görsel',
      symptomsList: [
        'Araç çalışmıyor veya marş tepkisi düzensiz',
        'Elektrik sistemi kaynaklı kesinti veya besleme sorunu',
        'Gösterge panelinde sürekli veya aralıklı uyarı',
        'Elektronik kontrol ve iletişim arızaları',
        'Sensör veya bağlantı hattı kaynaklı belirtiler',
      ],
      faq: [
        {
          question: 'Hangi araçların elektrik ve elektronik arızalarına bakıyorsunuz?',
          answer:
            'Yalnızca Mercedes ağır vasıtalara (çekici, kamyon ve otobüs) yönelik elektrik ve elektronik servis hizmeti veriyoruz. Binek araçlara veya diğer markalara hizmet verilmemektedir.',
        },
        {
          question: 'Servis öncesinde hangi bilgileri paylaşmalıyım?',
          answer:
            'Aracınızın tipi, modeli, karşılaştığınız belirti ve varsa gösterge panelindeki arıza kodunu paylaşmanız ilk değerlendirme için yardımcı olur.',
        },
        {
          question: 'Yetkili servis misiniz?',
          answer:
            'Hayır. 07 Sarıgül Truck Bus Otomotiv, Mercedes ağır vasıtalara yönelik bağımsız elektrik, elektronik ve beyin tamiri servisidir.',
        },
      ],
      status: 'yayinda',
    },
    {
      id: 'beyin-tamiri',
      slug: 'beyin-tamiri',
      title: 'Beyin Tamiri',
      shortDescription: 'Mercedes kamyon ve otobüslerde beyin tamiri.',
      fullDescription:
        'Mercedes çekici, kamyon ve otobüslerdeki elektronik kontrol ünitelerine yönelik beyin tamiri hizmeti sunuyoruz. Tamir imkânı, arızanın niteliğine ve kontrol ünitesinin fiziksel durumuna göre servis değerlendirmesi sonucunda belirlenir.',
      imageBase: 'kart',
      detailImageBase: 'beyin',
      iconPath: '/cip.svg',
      alt: 'Ağır vasıta elektronik kontrol ünitesi devre kartı.',
      conceptCaption: 'Konsept görsel',
      symptomsList: [
        'Beyin arızası şüphesi veya iletişim kesintisi',
        'Gösterge panelinde kontrol ünitesi kaynaklı uyarılar',
        'Araç çalışmıyor veya düzensiz çalışma belirtileri',
        'Elektronik arıza ve tekrarlayan arıza kodları',
      ],
      faultCodeNote:
        'Aracınızın gösterge panelinde veya arıza tespit cihazında görünen bir arıza kodu varsa servis talebinizde paylaşabilirsiniz. Paylaşılan arıza kodu yalnızca ön bilgi niteliğindedir; kesin değerlendirme servis incelemesi ile yapılır.',
      faq: [
        {
          question: 'Beyin tamiri her zaman mümkün mü?',
          answer:
            'Tamir imkânı arızanın ve kontrol ünitesinin durumuna göre değerlendirilir. Ayrıntılı bilgi için servisimizle iletişime geçebilirsiniz.',
        },
        {
          question: 'Arıza kodunu paylaşmam zorunlu mu?',
          answer:
            'Zorunlu değildir. Elinizde arıza kodu varsa paylaşmanız ön görüşmeyi kolaylaştırır; yoksa yaşadığınız belirtiyi yazmanız yeterlidir.',
        },
        {
          question: 'Fiyat bilgisi nasıl veriliyor?',
          answer:
            'Arızanın kapsamı ve kontrol ünitesinin durumu incelenmeden standart fiyat verilmemektedir. WhatsApp veya telefon üzerinden bizimle iletişime geçebilirsiniz.',
        },
      ],
      status: 'yayinda',
    },
  ],
  formOptions: {
    vehicleTypes: ['Çekici', 'Otobüs', 'Kamyon'],
    symptoms: [
      'Araç çalışmıyor',
      'Elektrik sorunu',
      'Gösterge panelinde uyarı',
      'Elektronik arıza',
      'Beyin arızası şüphesi',
      'Diğer',
    ],
    modelSuggestions: {
      Çekici: ['Actros', 'Axor', 'Arocs'],
      Otobüs: ['Travego', 'Tourismo', 'Intouro', 'Conecto'],
      Kamyon: ['Axor', 'Actros', 'Atego', 'Arocs'],
    },
  },
  prepGuide: [
    {
      vehicleType: 'Çekici',
      items: [
        'Çekicinin modeli ve varsa model yılı',
        'Arızanın ilk görüldüğü an',
        'Gösterge panelindeki uyarı',
        'Varsa arıza kodu',
      ],
      status: 'yayinda',
    },
    {
      vehicleType: 'Otobüs',
      items: [
        'Otobüsün modeli ve varsa model yılı',
        'Sorunun görüldüğü elektronik sistem',
        'Uyarının sürekli veya aralıklı olması',
        'Varsa gösterge uyarısı ve arıza kodu',
      ],
      status: 'yayinda',
    },
    {
      vehicleType: 'Kamyon',
      items: [
        'Kamyonun modeli ve varsa model yılı',
        'Sorunun ilk ortaya çıktığı durum',
        'Gösterge panelindeki uyarı',
        'Varsa arıza kodu',
      ],
      status: 'yayinda',
    },
  ],
  faq: [
    {
      id: 'faq-1',
      question: 'Hangi araçlara hizmet veriyorsunuz?',
      answer:
        'Yalnızca Mercedes ağır vasıtalara yönelik elektrik, elektronik ve beyin tamiri hizmeti sunuyoruz.',
      status: 'yayinda',
    },
    {
      id: 'faq-2',
      question: 'Beyin tamiri her zaman mümkün mü?',
      answer:
        'Tamir imkânı arızanın ve kontrol ünitesinin durumuna göre değerlendirilir. Ayrıntılı bilgi için servisimizle iletişime geçebilirsiniz.',
      status: 'yayinda',
    },
    {
      id: 'faq-3',
      question: 'Aracı getirmem gerekir mi?',
      answer:
        'Aracınızın modelini ve yaşadığınız sorunu paylaşarak nasıl ilerlemeniz gerektiğini öğrenebilirsiniz.',
      status: 'yayinda',
    },
    {
      id: 'faq-4',
      question: 'Servis süresi ne kadar?',
      answer:
        'Servis süresi arızanın kapsamına göre değişebilir. Güncel süre bilgisi için bizimle iletişime geçebilirsiniz.',
      status: 'yayinda',
    },
    {
      id: 'faq-5',
      question: 'Nasıl iletişime geçebilirim?',
      answer:
        "Şaban Usta veya Bahattin Usta'yı telefonla arayabilir, WhatsApp üzerinden araç bilgilerinizi paylaşabilirsiniz.",
      status: 'yayinda',
    },
  ],
  showcase: {
    title: 'Beyin Tamiri',
    description: 'Varsa arıza kodunu bizimle paylaşın.',
    buttonText: 'İncele',
    buttonHref: '/hizmetlerimiz/beyin-tamiri',
    imageBase: 'beyin',
    alt: 'Ağır vasıta elektronik kontrol ünitesi konsept görseli.',
    conceptCaption: 'Konsept görsel',
    publicationApproved: false,
    status: 'yayinda',
  },
  seo: {
    siteUrl: 'https://07sarigulotomotiv.com',
    homeTitle:
      'Mercedes Ağır Vasıta Elektrik ve Beyin Tamiri Antalya | 07 Sarıgül',
    homeDescription:
      'Antalya Döşemealtı 07 Sarıgül Truck Bus Otomotiv. Mercedes kamyon, çekici ve otobüsler için elektrik, elektronik ve beyin tamiri hizmetleri.',
    status: 'yayinda',
  },
  legal: {
    agencyRoleConfirmed: false,
    legalNoticeText:
      'Bu site [doğrulanmış ticari unvan] tarafından işletilmektedir. Sitede sunulan hizmetlere, fiyatlara ve servis taleplerine ilişkin başvurular doğrudan işletmeye iletilir. İlay Ajans sitenin tasarım ve geliştirme hizmetini sağlar. İşletmenin ve İlay Ajans’ın kendi faaliyetlerinden doğan yasal yükümlülükleri saklıdır.',
    kvkkSummary:
      'Servis talebi formunda seçtiğiniz araç bilgileri yalnızca WhatsApp mesajını hazırlamak için tarayıcınızda işlenir; kişisel verileriniz (telefon, ad veya serbest açıklamalar) tarayıcıya kalıcı olarak kaydedilmez.',
    cookieSummary:
      'Zorunlu oturum depolama yalnızca açılış animasyonunun oturumda tek sefer çalışması ve sayfa geçişlerinde araç tipi/hizmet seçiminizin korunması için kullanılır. İzne bağlı analiz ve reklam çerezleri onayınız olmadan çalıştırılmaz.',
    status: 'onay_bekliyor',
  },
  reviews: [],
};

export function getResponsiveSrcSet(base: 'arac' | 'kablo' | 'kart' | 'beyin'): string {
  const originalWidth =
    base === 'arac' ? 1774 : base === 'kablo' ? 2172 : 1920;
  return `/web/${base}-480.webp 480w, /web/${base}-768.webp 768w, /web/${base}-1024.webp 1024w, /web/${base}-1440.webp 1440w, /${base}.webp ${originalWidth}w`;
}
