import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, LegalDocument, CtaBanner } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'terms',
    title: t('seo.termsTitle'),
    description: t('seo.termsDescription'),
    ogEyebrow: `${siteConfig.shortName} • Terms`,
    keywords: [
      `${siteConfig.shortName} Terms of Service`,
      'Wedding Photography Booking Terms Cuttack',
      'Wedding Photography Advance Policy Odisha',
    ],
  });
}

export default async function TermsPage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.terms') },
  ];

  const jsonLdData = [
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.terms'), path: '/terms' },
      ],
      locale
    ),
  ];

  const sections = [
    {
      number: '01',
      title: t('termsPage.section1Title'),
      paragraphs: [t('termsPage.section1Text')],
    },
    {
      number: '02',
      title: t('termsPage.section2Title'),
      paragraphs: [t('termsPage.section2Text')],
    },
    {
      number: '03',
      title: t('termsPage.section3Title'),
      paragraphs: [t('termsPage.section3Text')],
    },
    {
      number: '04',
      title: t('termsPage.section4Title'),
      paragraphs: [t('termsPage.section4Text')],
    },
    {
      number: '05',
      title: t('termsPage.section5Title'),
      paragraphs: [t('termsPage.section5Text')],
    },
    {
      number: '06',
      title: t('termsPage.section6Title'),
      paragraphs: [t('termsPage.section6Text')],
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
              {t('termsPage.lastUpdated')}
            </span>
          }
        />

        {/* Hero Masthead */}
        <PageHeader
          title={t('termsPage.title')}
          description={t('termsPage.lead')}
          align="left"
          maxWidth="4xl"
        />

        {/* Content Document */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
          <div className="max-w-3xl mx-auto space-y-12">
            <LegalDocument sections={sections} />

            {/* Bottom Callout Banner */}
            <CtaBanner
              variant="contained"
              align="between"
              title={isOr ? 'ତାରିଖ ନିଶ୍ଚିତ କରିବାକୁ ଚାହାଁନ୍ତି କି?' : 'Ready to reserve your wedding dates?'}
              description={isOr ? 'ଆମ ଦଳ ସହିତ ଆଲୋଚନା କରି ଆପଣଙ୍କ ପ୍ୟାକେଜ୍ ବୁକ୍ କରନ୍ତୁ।' : 'Connect with Deepak directly to discuss availability and secure your dates.'}
              primaryAction={{
                label: t('hero.ctaInquire'),
                href: '/contact',
                showArrow: true,
              }}
              secondaryAction={{
                label: t('nav.investment'),
                href: '/services',
                showArrow: false,
              }}
            />
          </div>
        </section>
      </div>
    </>
  );
}
