export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface StudioLocation {
  name: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  streetAddress: string;
  geo: GeoCoordinates;
  telephone: string;
  email: string;
}

export interface SiteConfig {
  name: string;
  nameOr: string;
  legalName: string;
  shortName: string;
  tagline: string;
  taglineOr: string;
  url: string;
  ogImage: string;
  logo: string;
  foundingYear: number;
  priceRange: string;
  currenciesAccepted: string;
  paymentAccepted: string;
  geo: {
    region: string;
    placename: string;
  };
  contact: {
    phone: string;
    phoneRaw: string;
    whatsapp: string;
    whatsappRaw: string;
    email: string;
    officeHours: string;
    officeHoursSchema: string[];
    locationSummary: string;
    locationSummaryOr: string;
  };
  socials: {
    instagram: string;
    instagramHandle: string;
    youtube: string;
    youtubeName: string;
    whatsapp: string;
    twitterHandle: string;
  };
  locations: {
    headquarters: StudioLocation;
    bhubaneswarPoint: StudioLocation;
  };
  districtsServed: string[];
  majorCitiesServed: string[];
  serviceKeywords: string[];
  author: {
    name: string;
    role: string;
    path: string;
    url: string;
  };
}

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NODE_ENV === 'development'
      ? `http://localhost:${process.env.PORT || 3000}`
      : 'https://deepakphotofilms.online')
).replace(/\/+$/, '');

export const siteConfig: SiteConfig = {
  name: 'DEEPAK PHOTO FILMS',
  nameOr: 'ଦୀପକ ଫଟୋ ଫିଲ୍ମସ୍',
  legalName: 'Deepak Photo Films Studio & Cinema',
  shortName: 'Deepak Photo Films',
  tagline: 'Odia Wedding Photography & 4K Cinema',
  taglineOr: 'ଓଡ଼ିଆ ବାହାଘର ଫଟୋଗ୍ରାଫି ଓ 4K ସିନେମା',
  url: SITE_URL,
  ogImage: '/assets/images/og-default.jpg',
  logo: '/icon1/512',
  foundingYear: 2014,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'UPI, Net Banking, Cash, Credit Card, Cheque',
  geo: {
    region: 'IN-OR',
    placename: 'Cuttack, Odisha, India',
  },
  contact: {
    phone: '+91 98765 43210',
    phoneRaw: '+919876543210',
    whatsapp: '+91 98765 43210',
    whatsappRaw: '919876543210',
    email: 'hello@deepakphotofilms.online',
    officeHours: 'Mon — Sat / 10:00 — 19:00 IST',
    officeHoursSchema: ['Mo-Sa 10:00-19:00'],
    locationSummary: 'Cuttack & Bhubaneswar, Odisha • Available Pan-India',
    locationSummaryOr: 'କଟକ ଓ ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା • ସାରା ଭାରତରେ ଉପଲବ୍ଧ',
  },
  socials: {
    instagram: 'https://instagram.com/deepakphotofilms',
    instagramHandle: '@deepakphotofilms',
    youtube: 'https://youtube.com/@deepakphotofilms',
    youtubeName: 'Deepak Photo Films',
    whatsapp: 'https://wa.me/919876543210',
    twitterHandle: '@deepakphotofilms',
  },
  locations: {
    headquarters: {
      name: 'Deepak Photo Films - Cuttack Studio Headquarters',
      streetAddress: 'Chandi Road, Near Chandi Mandir',
      addressLocality: 'Cuttack',
      addressRegion: 'Odisha',
      postalCode: '753001',
      addressCountry: 'IN',
      geo: {
        latitude: 20.4625,
        longitude: 85.883,
      },
      telephone: '+91 98765 43210',
      email: 'hello@deepakphotofilms.online',
    },
    bhubaneswarPoint: {
      name: 'Deepak Photo Films - Bhubaneswar Consultation Desk',
      streetAddress: 'Janpath, Saheed Nagar',
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      postalCode: '751007',
      addressCountry: 'IN',
      geo: {
        latitude: 20.2961,
        longitude: 85.8245,
      },
      telephone: '+91 98765 43210',
      email: 'hello@deepakphotofilms.online',
    },
  },
  districtsServed: [
    'Cuttack',
    'Khordha',
    'Puri',
    'Jajpur',
    'Angul',
    'Dhenkanal',
    'Balasore',
    'Bhadrak',
    'Kendrapara',
    'Jagatsinghpur',
    'Mayurbhanj',
    'Keonjhar',
    'Sambalpur',
    'Bargarh',
    'Jharsuguda',
    'Sundargarh',
    'Bolangir',
    'Subarnapur',
    'Ganjam',
    'Gajapati',
    'Kandhamal',
    'Boudh',
    'Kalahandi',
    'Nuapada',
    'Koraput',
    'Rayagada',
    'Nabarangpur',
    'Malkangiri',
    'Nayagarh',
    'Deogarh',
  ],
  majorCitiesServed: [
    'Cuttack',
    'Bhubaneswar',
    'Puri',
    'Konark',
    'Jajpur',
    'Angul',
    'Balasore',
    'Bhadrak',
    'Sambalpur',
    'Rourkela',
    'Berhampur',
    'Baripada',
    'Jharsuguda',
  ],
  serviceKeywords: [
    'Book Odia Wedding Photographer',
    'Odia Wedding Photography Cuttack',
    'Candid Wedding Photographer Bhubaneswar',
    '4K Wedding Film Odisha',
    'Wedding Photography Packages Puri',
    'Wedding Photographer Sambalpur Rourkela',
    'Wedding Photographer Berhampur Balasore',
    'Odia Mandap & Saptapadi Photography',
    'Khandua Pata Bridal Photography',
    'Pre-Wedding Shoot Puri & Konark Marine Drive',
    'Wedding Album Printing Odisha',
    'Destination Wedding Photographer Odisha',
    'ଓଡ଼ିଆ ବାହାଘର ଫଟୋଗ୍ରାଫି କଟକ',
    'ଭୁବନେଶ୍ୱର ବାହାଘର ଭିଡିଓ ବୁକିଂ',
  ],
  author: {
    name: 'Deepak',
    role: 'Lead Photographer & Founder',
    path: '/about',
    url: `${SITE_URL}/about`,
  },
};
