import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { cityLocationsConfig } from '@/config/locations';
import { siteConfig } from '@/config/site';
import { getAllServices } from '@/lib/services';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { constructMetadata, buildBreadcrumbJsonLd, getCanonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, CtaBanner, Reveal } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'locations',
    title: t('seo.locationsTitle'),
    description: t('seo.locationsDescription'),
    ogEyebrow: `${siteConfig.shortName} • All 30 Odisha Districts`,
    keywords: [
      'Wedding Photographer in Odisha',
      'Wedding Photographer Cuttack Bhubaneswar Puri',
      'Pre Wedding Shoot Locations Odisha',
      'Sambalpur Rourkela Berhampur Wedding Photography',
    ],
  });
}

export default async function LocationsHubPage() {
  const locale = await getLocale();
  const [t, packages] = await Promise.all([
    getTranslations(),
    getAllServices(locale),
  ]);
  const isOr = locale === 'or';

  const lowestStartingPrice =
    packages.length > 0
      ? [...packages].sort((a, b) => a.startingPrice - b.startingPrice)[0]
          .formattedStartingPrice
      : '₹25,000';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.locations') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t('locationsPage.title'),
      description: t('locationsPage.lead'),
      url: getCanonicalUrl(locale, 'locations'),
      about: {
        '@type': 'Service',
        name: 'Odia Wedding Photography & 4K Cinema Across All 30 Districts of Odisha',
      },
    },
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.locations'), path: '/locations' },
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
          rightBadge={
            isOr
              ? `୩୦ଟି ଜିଲ୍ଲା • ${lowestStartingPrice} ରୁ ଆରମ୍ଭ`
              : `All 30 Districts • From ${lowestStartingPrice}`
          }
        />

        <PageHeader
          eyebrow={isOr ? 'ସାରା ଓଡ଼ିଶାର ୩୦ଟି ଜିଲ୍ଲା' : 'All 30 Odisha Districts'}
          title={t('locationsPage.title')}
          description={t('locationsPage.lead')}
          mandala="surya"
          actions={
            <>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>{t('coverageStory.districtsCta')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] text-[var(--color-highlight)] transition-colors"
              >
                <span>{t('hero.ctaInquire')}</span>
              </Link>
            </>
          }
        />

        {/* 12 City Hubs Grid */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-22 border-b border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {cityLocationsConfig.map((city, idx) => (
              <Reveal
                key={city.slug}
                delay={(idx % 3) * 0.05}
                className="group p-6 sm:p-7 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-body uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{isOr ? city.regionOr : city.regionEn}</span>
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl text-[var(--color-highlight)] group-hover:text-[var(--color-accent)] transition-colors">
                    <Link href={`/locations/${city.slug}`}>
                      {isOr
                        ? `${city.cityNameOr} ବାହାଘର ଫଟୋଗ୍ରାଫି`
                        : `${city.cityNameEn} Weddings`}
                    </Link>
                  </h2>

                  <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {isOr ? city.taglineOr : city.taglineEn}
                  </p>

                  <p className="font-body text-[11px] text-[var(--color-text-faint)] pt-1">
                    {isOr ? city.travelNoteOr : city.travelNoteEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                  <Link
                    href={`/locations/${city.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold transition-colors"
                  >
                    <span>
                      {isOr ? `${city.cityNameOr} ଗାଇଡ୍` : `Explore ${city.cityNameEn}`}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/contact?city=${encodeURIComponent(city.cityNameEn)}`}
                    className="text-[11px] font-body uppercase tracking-[0.14em] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] underline underline-offset-4"
                  >
                    {t('hero.ctaExplore')}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* All 30 Districts Index for Local SEO */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-warm-linen)]">
          <div className="max-w-7xl mx-auto space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl text-[var(--color-highlight)]">
              {t('locationsPage.allDistrictsTitle')}
            </h2>
            <p className="font-body text-sm text-[var(--color-text-muted)] max-w-3xl leading-relaxed">
              {t('locationsPage.allDistrictsLead')}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {siteConfig.districtsServed.map((district) => (
                <Link
                  key={district}
                  href={`/contact?city=${encodeURIComponent(`${district}, Odisha`)}`}
                  className="px-3.5 py-1.5 border border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:border-[var(--color-accent)] text-xs font-body text-[var(--color-highlight)] transition-colors"
                >
                  {district}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          variant="section"
          align="center"
          title={t('locationsPage.ctaTitle')}
          description={t('locationsPage.ctaLead')}
          primaryAction={{
            label: t('hero.ctaExplore'),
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
    </>
  );
}
