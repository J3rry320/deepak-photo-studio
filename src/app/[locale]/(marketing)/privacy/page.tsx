import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, LegalDocument } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'privacy',
    title: t('seo.privacyTitle'),
    description: t('seo.privacyDescription'),
    ogEyebrow: `${siteConfig.shortName} • Privacy`,
    keywords: [
      `${siteConfig.shortName} Privacy Policy`,
      'Client Image Rights Wedding Photography',
      'Wedding Photo Privacy Odisha',
    ],
  });
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.privacy') },
  ];

  const jsonLdData = [
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.privacy'), path: '/privacy' },
      ],
      locale
    ),
  ];

  const sections = [
    {
      number: '01',
      title: t('privacyPage.section1Title'),
      paragraphs: [t('privacyPage.section1Text')],
    },
    {
      number: '02',
      title: t('privacyPage.section2Title'),
      paragraphs: [t('privacyPage.section2Text')],
    },
    {
      number: '03',
      title: t('privacyPage.section3Title'),
      paragraphs: [t('privacyPage.section3Text')],
    },
    {
      number: '04',
      title: t('privacyPage.section4Title'),
      paragraphs: [t('privacyPage.section4Text')],
    },
    {
      number: '05',
      title: t('privacyPage.section5Title'),
      paragraphs: [t('privacyPage.section5Text')],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={
            <span className="text-[11px] text-[var(--color-text-faint)]">
              {t('privacyPage.lastUpdated')}
            </span>
          }
        />

        {/* Hero Masthead */}
        <PageHeader
          title={t('privacyPage.title')}
          description={t('privacyPage.lead')}
          align="left"
          maxWidth="4xl"
        />

        {/* Content Document */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
          <LegalDocument sections={sections} />
        </section>
      </div>
    </>
  );
}
