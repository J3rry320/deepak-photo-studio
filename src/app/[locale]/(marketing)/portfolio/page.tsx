import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getAllPortfolioItems } from '@/lib/portfolio';
import { PortfolioGalleryClient } from './PortfolioGalleryClient';
import { constructMetadata, buildBreadcrumbJsonLd, getCanonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'portfolio',
    title: t('portfolioPage.title'),
    description: t('portfolioPage.lead'),
    ogEyebrow: `${siteConfig.shortName} • Portfolio`,
    keywords: [
      'Odia Wedding Photo Gallery',
      'Mandap Rituals Photographs',
      'Candid Bride Groom Portraits',
      '35mm Wedding Film Stills',
      'Puri Konark Wedding Photography',
    ],
  });
}

export default async function PortfolioArchivePage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const items = await getAllPortfolioItems(locale);
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.portfolio') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': ['CollectionPage', 'ImageGallery'],
      name: t('portfolioPage.title'),
      description: t('portfolioPage.lead'),
      url: getCanonicalUrl(locale, 'portfolio'),
      about: {
        '@type': 'Thing',
        name: 'Odia Wedding Photography & 35mm Analog Stills',
      },
    },
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.portfolio'), path: '/portfolio' },
      ],
      locale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />
      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={isOr ? 'ଫଟୋ ଓ ସିନେମା' : 'Visual Archive'}
        />
        <PortfolioGalleryClient items={items} />
      </div>
    </>
  );
}
