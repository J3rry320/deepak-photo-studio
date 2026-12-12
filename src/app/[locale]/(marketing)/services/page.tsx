import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getAllServices } from '@/lib/services';
import { MediaSlot } from '@/components/MediaSlot';
import { Link } from '@/i18n/navigation';
import { Sparkles, ArrowUpRight, PackageOpen } from 'lucide-react';
import { constructMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { Breadcrumbs, PageHeader, CheckList, CtaBanner, EmptyState } from '@/components/ui';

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
  const t = await getTranslations();
  const services = await getAllServices(locale);
  const isOr = locale === 'or';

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
          title={t('servicesPage.title')}
          description={t('servicesPage.lead')}
          align="left"
          maxWidth="5xl"
        />

        {/* Services Grid */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
          {services.length === 0 ? (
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
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
              {services.map((pkg) => {
                const packageDeliverables = (
                  pkg.deliverables && pkg.deliverables.length > 0
                    ? pkg.deliverables
                    : pkg.features
                ).slice(0, 4);

                return (
                  <article
                    key={pkg.slug}
                    className={`p-8 sm:p-10 border flex flex-col justify-between space-y-8 bg-[var(--color-bg-secondary)] transition-all ${
                      pkg.isPopular
                        ? 'border-[var(--color-accent)] shadow-md'
                        : 'border-[var(--color-border)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    <div className="space-y-6">
                      {/* Meta Header */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-body uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                          {pkg.category}
                        </span>

                        {pkg.isPopular && (
                          <span className="inline-flex items-center gap-1 px-3 py-1 border border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-[10px] font-body uppercase tracking-wider text-[var(--color-accent)] font-semibold">
                            <Sparkles className="w-3 h-3" />
                            <span>Signature Collection</span>
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div className="space-y-2">
                        <h2 className="font-display text-3xl text-[var(--color-highlight)] leading-snug">
                          {pkg.title}
                        </h2>
                        <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                          {pkg.tagline}
                        </p>
                      </div>

                      {/* Pricing Banner */}
                      <div className="py-4 border-y border-[var(--color-border)] flex items-baseline justify-between">
                        <span className="text-[11px] font-body uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                          {t('rates.startingAt')}
                        </span>
                        <span className="font-display text-3xl sm:text-4xl text-[var(--color-highlight)] font-medium">
                          {pkg.formattedStartingPrice}
                        </span>
                      </div>

                      {/* Media Preview Slot */}
                      <MediaSlot
                        src={pkg.media?.src}
                        aspectRatio={pkg.media?.aspectRatio || '16/9'}
                        label={pkg.media?.label}
                        descriptor={pkg.media?.descriptor}
                      />

                      {/* Key Deliverables using Reusable CheckList */}
                      <div className="space-y-3 pt-2">
                        <span className="block text-[11px] font-body uppercase tracking-wider text-[var(--color-text-faint)]">
                          Package Inclusions:
                        </span>
                        <CheckList items={packageDeliverables} columns={1} />
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-6 border-t border-[var(--color-border)]">
                      <Link
                        href={`/services/${pkg.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.2em] transition-colors"
                      >
                        <span>{t('servicesPage.exploreTiers')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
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
