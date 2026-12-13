import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getFeaturedWorks } from '@/lib/works';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { Reveal, Breadcrumbs, PageHeader, SectionHeader, CtaBanner } from '@/components/ui';
import { Link } from '@/i18n/navigation';
import {
  Camera,
  Users,
  Video,
  ShieldCheck,
  Award,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react';
import { constructMetadata, buildLocalBusinessJsonLd, buildBreadcrumbJsonLd, getCanonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'about',
    title: t('seo.aboutTitle'),
    description: t('seo.aboutDescription'),
    ogEyebrow: `${siteConfig.shortName} • Est. ${siteConfig.foundingYear}`,
    keywords: [
      `${siteConfig.shortName} ${siteConfig.locations.headquarters.addressLocality}`,
      'Odia Wedding Photographer Deepak',
      'Wedding Cinema Studio Odisha',
      'Khandua Pata Wedding Photography',
      'Puri Cuttack Bhubaneswar Wedding Collective',
    ],
  });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const [t, featuredWorks] = await Promise.all([
    getTranslations(),
    getFeaturedWorks(locale),
  ]);
  const isOr = locale === 'or';

  const leadPortrait =
    featuredWorks.find((item) => item.id === 'work-portrait-1') ||
    featuredWorks.find((item) => item.aspect === 'portrait');
  const leadLandscapes = featuredWorks
    .filter((item) => item.aspect === 'landscape')
    .slice(0, 2);

  const headerMedia = [
    ...(leadPortrait ? [leadPortrait] : []),
    ...leadLandscapes,
  ].map((item) => ({
    src: item.src,
    poster: item.poster,
    type: item.mediaType,
    aspect: item.aspect,
    objectPosition: item.objectPosition,
    alt: `${item.title} — ${item.location}`,
  }));

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.about') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: t('aboutPage.title'),
      description: t('aboutPage.lead'),
      url: getCanonicalUrl(locale, 'about'),
      mainEntity: { '@id': `${siteConfig.url}/#organization` },
    },
    buildLocalBusinessJsonLd(locale, t('aboutPage.lead')),
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.about'), path: '/about' },
      ],
      locale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs items={breadcrumbs} rightBadge={t('aboutPage.badge')} />

        {/* Hero Masthead & Visual Composition */}
        <PageHeader
          eyebrow={t('aboutPage.badge')}
          title={t('aboutPage.title')}
          description={t('aboutPage.lead')}
          media={headerMedia}
          mandala="padma"
          actions={
            <>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>{t('hero.ctaExplore')}</span>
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
        >
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <span className="font-display text-3xl sm:text-4xl text-[var(--color-accent)] font-medium">
                {t('aboutPage.stats.expNum')}
              </span>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)]">
                {t('aboutPage.stats.expLabel')}
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-3xl sm:text-4xl text-[var(--color-accent)] font-medium">
                {t('aboutPage.stats.weddingsNum')}
              </span>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)]">
                {t('aboutPage.stats.weddingsLabel')}
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-3xl sm:text-4xl text-[var(--color-accent)] font-medium">
                {t('aboutPage.stats.districtsNum')}
              </span>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)]">
                {t('aboutPage.stats.districtsLabel')}
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-3xl sm:text-4xl text-[var(--color-accent)] font-medium">
                {t('aboutPage.stats.albumsNum')}
              </span>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)]">
                {t('aboutPage.stats.albumsLabel')}
              </p>
            </div>
          </div>
        </PageHeader>

        {/* Narrative & Founder's Vision */}
        <section id="story" className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24 border-b border-[var(--color-border)]">
          <div className="max-w-4xl mx-auto space-y-10">
            <SectionHeader
              title={t('aboutPage.storyTitle')}
              align="left"
            />

            <div className="font-body text-base sm:text-lg text-[var(--color-text-primary)] leading-relaxed space-y-6">
              <p>{t('aboutPage.storyParagraph1')}</p>
              <p>{t('aboutPage.storyParagraph2')}</p>
              <p>{t('aboutPage.storyParagraph3')}</p>
            </div>

            {/* Founder Quote Block */}
            <div className="p-8 sm:p-10 border-l-4 border-[var(--color-accent)] bg-[var(--color-bg-secondary)] space-y-4">
              <blockquote className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-relaxed italic">
                {t('aboutPage.founderQuote')}
              </blockquote>
              <p className="font-body text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                {t('aboutPage.founderTitle')}
              </p>
            </div>
          </div>
        </section>

        {/* The 3-Artist Core Studio Crew */}
        <section id="crew" className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-warm-parchment)]">
          <div className="max-w-7xl mx-auto space-y-14">
            <SectionHeader
              title={t('aboutPage.crewTitle')}
              description={t('aboutPage.crewLead')}
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {/* Artist 1 */}
              <Reveal className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xs flex flex-col justify-between space-y-6 hover:border-[var(--color-accent)] transition-all">
                <div className="space-y-5">
                  <div className="w-12 h-12 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                      {t('aboutPage.crewMember1Title')}
                    </h3>
                    <p className="text-xs font-body text-[var(--color-accent)] font-semibold uppercase tracking-wider">
                      {t('aboutPage.crewMember1Role')}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                    {t('aboutPage.crewMember1Desc')}
                  </p>
                </div>
              </Reveal>

              {/* Artist 2 */}
              <Reveal delay={0.08} className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xs flex flex-col justify-between space-y-6 hover:border-[var(--color-accent)] transition-all">
                <div className="space-y-5">
                  <div className="w-12 h-12 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                      {t('aboutPage.crewMember2Title')}
                    </h3>
                    <p className="text-xs font-body text-[var(--color-accent)] font-semibold uppercase tracking-wider">
                      {t('aboutPage.crewMember2Role')}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                    {t('aboutPage.crewMember2Desc')}
                  </p>
                </div>
              </Reveal>

              {/* Artist 3 */}
              <Reveal delay={0.16} className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xs flex flex-col justify-between space-y-6 hover:border-[var(--color-accent)] transition-all">
                <div className="space-y-5">
                  <div className="w-12 h-12 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                    <Video className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                      {t('aboutPage.crewMember3Title')}
                    </h3>
                    <p className="text-xs font-body text-[var(--color-accent)] font-semibold uppercase tracking-wider">
                      {t('aboutPage.crewMember3Role')}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                    {t('aboutPage.crewMember3Desc')}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3 Pillars of Studio Craft */}
        <section id="craft" className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
          <div className="max-w-7xl mx-auto space-y-12">
            <SectionHeader
              title={t('aboutPage.craftTitle')}
              description={t('aboutPage.craftLead')}
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[var(--color-accent)]" />
                  <h3 className="font-display text-xl text-[var(--color-highlight)]">
                    {t('philosophy.pillar1Title')}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                  {t('philosophy.pillar1Desc')}
                </p>
              </div>

              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-[var(--color-accent)]" />
                  <h3 className="font-display text-xl text-[var(--color-highlight)]">
                    {t('philosophy.pillar2Title')}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                  {t('philosophy.pillar2Desc')}
                </p>
              </div>

              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-[var(--color-accent)]" />
                  <h3 className="font-display text-xl text-[var(--color-highlight)]">
                    {t('philosophy.pillar3Title')}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                  {t('philosophy.pillar3Desc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pan-Odisha 30-District Regional Coverage */}
        <section id="locations" className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-warm-linen)]">
          <div className="max-w-7xl mx-auto space-y-12">
            <SectionHeader
              title={t('aboutPage.districtsTitle')}
              description={t('aboutPage.districtsLead')}
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-3">
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('aboutPage.coastalRegionTitle')}
                </h3>
                <p className="font-body text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {t('aboutPage.coastalRegionPlaces')}
                </p>
              </div>

              <div className="p-7 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-3">
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('aboutPage.westernRegionTitle')}
                </h3>
                <p className="font-body text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {t('aboutPage.westernRegionPlaces')}
                </p>
              </div>

              <div className="p-7 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-3">
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('aboutPage.northernRegionTitle')}
                </h3>
                <p className="font-body text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {t('aboutPage.northernRegionPlaces')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Process Section */}
        <ProcessSection />

        {/* Bottom Contact & Booking CTA Banner */}
        <CtaBanner
          variant="section"
          align="center"
          title={
            isOr
              ? 'ଆପଣଙ୍କ ବାହାଘର ପାଇଁ କଥା ହେବା କି?'
              : 'Plan Your Wedding With Our Collective'
          }
          description={
            isOr
              ? 'କଟକରୁ ଆରମ୍ଭ କରି ସାରା ଓଡ଼ିଶାର ଯେକୌଣସି ଜିଲ୍ଲାରେ ହେଉଥିବା ବାହାଘର ପାଇଁ ତାରିଖ ଯାଞ୍ଚ କରନ୍ତୁ।'
              : 'Connect with Deepak directly to discuss your date availability, ceremony traditions, and package options.'
          }
          primaryAction={{
            label: t('hero.ctaInquire'),
            href: '/contact',
            showArrow: true,
          }}
          secondaryAction={{
            label: t('hero.ctaExplore'),
            href: '/services',
            showArrow: false,
          }}
        />
      </div>
    </>
  );
}
