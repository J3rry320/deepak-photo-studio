import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getAllServicesResult } from '@/lib/services';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, PackageOpen } from 'lucide-react';
import { constructMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { Breadcrumbs, PageHeader, CtaBanner, EmptyState, BrokenState } from '@/components/ui';
import { PackageCard } from '@/components/sections/PackageCard';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'services',
    title: t('servicesPage.title'),
    description: t('servicesPage.lead'),
    ogEyebrow: `${siteConfig.shortName} • Collections`,
    keywords: [
      'Wedding Photography Packages Cuttack',
      'Bhubaneswar Wedding Film Investment',
      'Traditional Odia Wedding Photography Pricing',
      'Pre-Wedding Shoot Rates Odisha',
      'Wedding Cinema Drone Pricing Odisha',
    ],
  });
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const [t, servicesResult] = await Promise.all([
    getTranslations(),
    getAllServicesResult(locale),
  ]);
  const services = servicesResult.data;
  const isOr = locale === 'or';

  const cardLabels = {
    startingAt: t('rates.startingAt'),
    popularBadge: isOr ? 'ସର୍ବାଧିକ ପସନ୍ଦ' : 'Signature Collection',
    durationLabel: isOr ? 'ସମୟସୀମା' : 'Coverage',
    crewLabel: isOr ? 'ଟିମ୍' : 'Studio Crew',
    inclusionsLabel: isOr ? 'ପ୍ୟାକେଜ୍ ଅନ୍ତର୍ଭୁକ୍ତ ସେବା' : 'Package Inclusions',
    tiersAvailable: isOr ? '{count}ଟି ପ୍ୟାକେଜ୍ ବିକଳ୍ପ' : '{count} Tier Options',
    exploreTiers: t('servicesPage.exploreTiers'),
    checkDate: t('hero.ctaExplore'),
  };

  const gridColsClass =
    services.length === 1
      ? 'grid-cols-1 max-w-2xl'
      : services.length === 3
        ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.investment') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t('servicesPage.title'),
      description: t('servicesPage.lead'),
      itemListElement: services.map((pkg, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: pkg.title,
          description: pkg.tagline,
          offers: {
            '@type': 'Offer',
            price: pkg.startingPrice,
            priceCurrency: siteConfig.currenciesAccepted,
            description: pkg.startingPriceNote,
          },
        },
      })),
    },
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.investment'), path: '/services' },
      ],
      locale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={t('servicesPage.cuttackNotice')}
        />

        {/* Editorial Header */}
        <PageHeader
          eyebrow={isOr ? 'ସ୍ୱଚ୍ଛ ମୂଲ୍ୟ ଓ କଲେକ୍ସନ୍' : 'Transparent Wedding Collections'}
          title={t('servicesPage.title')}
          description={t('servicesPage.lead')}
          mandala="yantra"
          actions={
            <>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>{t('hero.ctaExplore')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#collections"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] text-[var(--color-highlight)] transition-colors"
              >
                <span>{isOr ? 'ପ୍ୟାକେଜ୍ ତୁଳନା କରନ୍ତୁ' : 'Compare Packages'}</span>
              </a>
            </>
          }
        />

        {/* Services Grid */}
        <section id="collections" className="px-6 sm:px-10 lg:px-12 py-14 sm:py-20">
          {servicesResult.error && services.length === 0 ? (
            <div className="max-w-2xl mx-auto">
              <BrokenState
                title={
                  isOr
                    ? 'ପ୍ୟାକେଜ୍ ତାଲିକା ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ'
                    : 'Unable to Load Wedding Collections'
                }
                description={
                  isOr
                    ? 'ଏବେ ସର୍ଭର୍ ସହ ଯୋଗାଯୋଗରେ ଅସୁବିଧା ହେଉଛି। ଦୟାକରି ସିଧାସଳଖ ଆମ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
                    : 'We could not load our live collections at the moment. Please reach out directly for our latest wedding rate card.'
                }
                contactHref="/contact"
                contactLabel={isOr ? 'ଯୋଗାଯୋଗ କରନ୍ତୁ' : 'Contact Studio'}
              />
            </div>
          ) : services.length === 0 ? (
            <div className="max-w-2xl mx-auto">
              <EmptyState
                icon={<PackageOpen className="w-8 h-8" />}
                title={isOr ? 'କୌଣସି ପ୍ୟାକେଜ୍ ଉପଲବ୍ଧ ନାହିଁ' : 'Wedding Collections Coming Soon'}
                description={
                  isOr
                    ? 'ଆମର ବିବାହ ପ୍ୟାକେଜ୍ ତାଲିକା ଶୀଘ୍ର ଅପଡେଟ୍ ହେବ। ଆପଣଙ୍କ ପସନ୍ଦ ଅନୁସାରେ କଷ୍ଟମ୍ କୋଟ୍ ପାଇଁ ଆମ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
                    : 'Our bespoke wedding packages are currently being updated. Inquire directly to receive a personalized quote.'
                }
                actionLabel={isOr ? 'ଯୋଗାଯୋଗ କରନ୍ତୁ' : 'Contact Studio'}
                actionHref="/contact"
              />
            </div>
          ) : (
            <div className={`max-w-7xl mx-auto grid ${gridColsClass} gap-6 sm:gap-8 items-stretch`}>
              {services.map((pkg) => (
                <PackageCard
                  key={pkg.slug}
                  pkg={pkg}
                  labels={cardLabels}
                  showMedia={true}
                  inquireMode="link"
                />
              ))}
            </div>
          )}

          {/* Custom Bespoke Multi-Day Quote Banner */}
          <div className="mt-16 max-w-7xl mx-auto">
            <CtaBanner
              variant="contained"
              align="between"
              title={
                isOr
                  ? 'କଷ୍ଟମ୍ ବହୁଦିନିଆ ବାହାଘର କୋଟେସନ୍ ଦରକାର କି?'
                  : 'Planning a Multi-Day Wedding or Outstation Destination?'
              }
              description={t('servicesPage.customNotice')}
              primaryAction={{
                label: t('hero.ctaInquire'),
                href: '/contact',
                showArrow: true,
              }}
            />
          </div>
        </section>
      </div>
    </>
  );
}
