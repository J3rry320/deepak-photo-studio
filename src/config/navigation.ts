import { siteConfig } from './site';

export interface NavItem {
  key: string; // Translation key or fallback label
  href: string;
  isExternal?: boolean;
}

export type SocialPlatform = 'instagram' | 'youtube' | 'whatsapp' | 'mail' | 'phone';

export interface SocialLink {
  name: string;
  href: string;
  platform: SocialPlatform;
  handle?: string;
}

export interface FooterSection {
  titleKey: string;
  items: NavItem[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  officeHours: string;
}

export interface NavigationConfig {
  brand: {
    name: string;
    subtitleKey: string;
    locationKey: string;
    estYear: string;
  };
  mainNav: NavItem[];
  cta: NavItem;
  socials: SocialLink[];
  footerSections: FooterSection[];
  contact: ContactInfo;
}

export const navigationConfig: NavigationConfig = {
  brand: {
    name: siteConfig.name,
    subtitleKey: 'brand.subtitle',
    locationKey: 'brand.location',
    estYear: `EST. ${siteConfig.foundingYear}`,
  },

  // Navbar main links
  mainNav: [
    { key: 'nav.stories', href: '/stories' },
    { key: 'nav.investment', href: '/services' },
    { key: 'nav.locations', href: '/locations' },
    { key: 'nav.about', href: '/about' },
    { key: 'nav.faq', href: '/faq' },
  ],

  // Primary Call-To-Action button in navbar and hero
  cta: {
    key: 'nav.contact',
    href: '/contact',
  },

  // Social channels
  socials: [
    {
      name: 'Instagram',
      href: siteConfig.socials.instagram,
      platform: 'instagram',
      handle: siteConfig.socials.instagramHandle,
    },
    {
      name: 'YouTube',
      href: siteConfig.socials.youtube,
      platform: 'youtube',
      handle: siteConfig.socials.youtubeName,
    },
    {
      name: 'WhatsApp',
      href: siteConfig.socials.whatsapp,
      platform: 'whatsapp',
      handle: siteConfig.contact.phone,
    },
    {
      name: 'Email',
      href: `mailto:${siteConfig.contact.email}`,
      platform: 'mail',
      handle: siteConfig.contact.email,
    },
  ],

  // Footer navigation columns
  footerSections: [
    {
      titleKey: 'footer.columns.archive',
      items: [
        { key: 'nav.stories', href: '/stories' },
        { key: 'nav.investment', href: '/services' },
        { key: 'nav.locations', href: '/locations' },
      ],
    },
    {
      titleKey: 'footer.columns.studio',
      items: [
        { key: 'nav.about', href: '/about' },
        { key: 'nav.philosophy', href: '/about#craft' },
        { key: 'nav.journal', href: '/stories#visual-archive' },
      ],
    },
    {
      titleKey: 'footer.columns.inquire',
      items: [
        { key: 'nav.checkDates', href: '/contact' },
        { key: 'nav.faq', href: '/faq' },
        { key: 'nav.investment', href: '/services' },
      ],
    },
    {
      titleKey: 'footer.columns.legal',
      items: [
        { key: 'nav.privacy', href: '/privacy' },
        { key: 'nav.terms', href: '/terms' },
      ],
    },
  ],

  contact: {
    email: siteConfig.contact.email,
    phone: siteConfig.contact.phone,
    whatsapp: siteConfig.contact.whatsapp,
    location: siteConfig.contact.locationSummary,
    officeHours: siteConfig.contact.officeHours,
  },
};
