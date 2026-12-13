import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { cityLocationsConfig, getCityLocationBySlug } from '@/config/locations';
import { getWorksFromConfig } from '@/config/works';
import { getAllServices } from '@/lib/services';
import { getAllPublishedStories } from '@/lib/stories';
import { getFeaturedTestimonials } from '@/lib/testimonials';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { MediaSlot } from '@/components/MediaSlot';
import { ArrowUpRight, Camera, CheckCircle2, MapPin, Star } from 'lucide-react';
import {
  constructMetadata,
  buildLocalBusinessJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, SectionHeader, FaqAccordion, CtaBanner } from '@/components/ui';

interface CityLocationPageProps {
  params: Promise<{
    locale: string;
    city: string;
  }>;
}

export function generateStaticParams() {
  const allParams: Array<{ locale: string; city: string }> = [];
  for (const locale of routing.locales) {
    for (const loc of cityLocationsConfig) {
      allParams.push({ locale, city: loc.slug });
    }
  }
  return allParams;
}

export async function generateMetadata({
  params,
}: CityLocationPageProps): Promise<Metadata> {
  const { locale, city } = await params;
  const loc = getCityLocationBySlug(city);

  if (!loc) {
    return constructMetadata({
      locale,
      pathname: `locations/${city}`,
      title: 'Location Not Found',
      description: 'Requested Odisha wedding photography city guide could not be found.',
      noIndex: true,
    });
  }

  const isOr = locale === 'or';
  const title = isOr
    ? `${loc.cityNameOr} ବାହାଘର ଫଟୋଗ୍ରାଫି ଓ 4K ସିନେମା`
    : `Wedding Photographer in ${loc.cityNameEn}, Odisha | 4K Cinema & Candid Stills`;
  const description = isOr ? loc.taglineOr : loc.taglineEn;

  return constructMetadata({
    locale,
    pathname: `locations/${loc.slug}`,
    title,
    description,
    keywords: loc.seoKeywords,
    ogEyebrow: `${siteConfig.shortName} • ${isOr ? loc.cityNameOr : loc.cityNameEn}`,
    ogSubtitle: isOr ? loc.travelNoteOr : loc.travelNoteEn,
  });
}

export default async function CityLocationPage({ params }: CityLocationPageProps) {
  const { city } = await params;
  const loc = getCityLocationBySlug(city);

  if (!loc) {
    notFound();
  }

  const activeLocale = await getLocale();
  const isOr = activeLocale === 'or';
  const [t, packages, stories, testimonials] = await Promise.all([
    getTranslations(),
    getAllServices(activeLocale),
    getAllPublishedStories(activeLocale),
    getFeaturedTestimonials(activeLocale),
  ]);

  const allWorks = getWorksFromConfig(activeLocale);
  const cityWorks = loc.featuredWorkIds
    .map((id) => allWorks.find((w) => w.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const fallbackWorks = cityWorks.length > 0 ? cityWorks : allWorks.slice(0, 2);
  const headerMedia = fallbackWorks.slice(0, 3).map((item) => ({
    src: item.src,
    poster: item.poster,
    type: item.mediaType,
    aspect: item.aspect,
    objectPosition: item.objectPosition,
    alt: `${item.title} — ${loc.cityNameEn}`,
  }));

  // Prioritize stories matching this city, falling back to recent stories
  const matchingStories = stories.filter((s) =>
    loc.storyKeywords.some(
      (kw) =>
        s.city.toLowerCase().includes(kw.toLowerCase()) ||
        (s.venueName || '').toLowerCase().includes(kw.toLowerCase()) ||
        s.title.toLowerCase().includes(kw.toLowerCase())
    )
  );
  const displayStories = (matchingStories.length > 0 ? matchingStories : stories).slice(0, 3);

  const cityName = isOr ? loc.cityNameOr : loc.cityNameEn;
  const contactHref = `/contact?city=${encodeURIComponent(`${loc.cityNameEn}, Odisha`)}`;

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.locations'), href: '/locations' },
    { label: cityName },
  ];

  const cityFaqs = loc.faqs.map((f, idx) => ({
    id: `${loc.slug}-faq-${idx}`,
    question: isOr ? f.questionOr : f.questionEn,
    answer: isOr ? f.answerOr : f.answerEn,
  }));

  const jsonLdData = [
    buildLocalBusinessJsonLd(activeLocale, isOr ? loc.introOr : loc.introEn, packages),
    buildFaqJsonLd(cityFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.locations'), path: '/locations' },
        { name: cityName, path: `/locations/${loc.slug}` },
      ],
      activeLocale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={isOr ? loc.regionOr : loc.regionEn}
        />

        {/* Hero Masthead + Dual Visuals */}
        <PageHeader
          title={
            isOr
              ? `${loc.cityNameOr}ରେ ଓଡ଼ିଆ ବାହାଘର ଫଟୋଗ୍ରାଫି ଓ 4K ସିନେମା`
              : `Odia Wedding Photography & 4K Cinema in ${loc.cityNameEn}`
          }
          description={isOr ? loc.taglineOr : loc.taglineEn}
          media={headerMedia}
          mandala="surya"
          actions={
            <>
              <Link
                href={contactHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>
                  {isOr
                    ? `${loc.cityNameOr} ପାଇଁ ତାରିଖ ଦେଖନ୍ତୁ`
                    : `Check ${loc.cityNameEn} Date Availability`}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] text-[var(--color-highlight)] transition-colors"
              >
                <span>{t('hero.ctaInquire')}</span>
              </Link>
            </>
          }
        />

        {/* Local Narrative, Popular Venues & Pre-Wedding Spots */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                title={
                  isOr
                    ? `${loc.cityNameOr} ବାହାଘର କଭରେଜ୍ ଓ ଆମ ଅନୁଭବ`
                    : `Why Families in ${loc.cityNameEn} Book Deepak Photo Films`
                }
                align="left"
              />
              <p className="font-body text-base text-[var(--color-text-primary)] leading-relaxed">
                {isOr ? loc.introOr : loc.introEn}
              </p>

              <div className="p-5 border-l-3 border-[var(--color-accent)] bg-[var(--color-bg-secondary)] space-y-2">
                <p className="text-xs font-body uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold">
                  {isOr ? 'ମୁଖ୍ୟ ରୀତିନୀତି ଓ ଫୋକସ୍' : 'Ritual & Craft Focus'}
                </p>
                <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {isOr ? loc.ritualFocusOr : loc.ritualFocusEn}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-body uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {isOr
                      ? `${loc.cityNameOr}ର ପ୍ରମୁଖ ବାହାଘର ସ୍ଥଳ`
                      : `Popular Wedding Venues in ${loc.cityNameEn}`}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm font-body text-[var(--color-highlight)]">
                  {loc.popularVenues.map((venue) => (
                    <li key={venue} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                      <span>{venue}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-body uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold">
                  <Camera className="w-4 h-4" />
                  <span>
                    {isOr
                      ? 'ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ପାଇଁ ଲୋକପ୍ରିୟ ସ୍ଥାନ'
                      : `Top Pre-Wedding Spots Near ${loc.cityNameEn}`}
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm font-body text-[var(--color-text-muted)]">
                  {loc.preWeddingSpots.map((spot) => (
                    <li key={spot} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                      <span>{spot}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-3 border-t border-[var(--color-border)] text-xs font-body text-[var(--color-highlight)] font-medium">
                  {isOr ? loc.travelNoteOr : loc.travelNoteEn}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live DB Wedding Collections Available in This City */}
        {packages.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto space-y-10">
              <SectionHeader
                title={
                  isOr
                    ? `${loc.cityNameOr} ପାଇଁ ବାହାଘର ପ୍ୟାକେଜ୍`
                    : `Wedding Packages Available in ${loc.cityNameEn}`
                }
                description={t('rates.lead')}
                align="left"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {packages.map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex flex-col justify-between space-y-5 hover:border-[var(--color-accent)] transition-colors"
                  >
                    <div className="space-y-2">
                      <h3 className="font-display text-xl text-[var(--color-highlight)] leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="font-display text-2xl text-[var(--color-accent)]">
                        {pkg.formattedStartingPrice}
                      </p>
                      <p className="font-body text-xs text-[var(--color-text-muted)] leading-relaxed">
                        {pkg.tagline}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--color-border)] flex flex-col gap-2">
                      <Link
                        href={`/services/${pkg.slug}`}
                        className="inline-flex items-center justify-between text-xs font-body uppercase tracking-[0.16em] text-[var(--color-highlight)] hover:text-[var(--color-accent)] font-semibold"
                      >
                        <span>{t('rates.viewTiers')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`${contactHref}&service=${encodeURIComponent(pkg.slug)}`}
                        className="text-[11px] font-body text-[var(--color-accent)] hover:underline"
                      >
                        {isOr ? `${loc.cityNameOr}ରେ ବୁକ୍ କରନ୍ତୁ →` : `Book for ${loc.cityNameEn} →`}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Real Wedding Stories Spotlight */}
        {displayStories.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto space-y-10">
              <SectionHeader
                title={
                  isOr
                    ? 'ସମ୍ପର୍କିତ ବାହାଘର କାହାଣୀ ଓ ଗାଇଡ୍'
                    : 'Featured Odisha Wedding Stories & Guides'
                }
                align="left"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {displayStories.map((story) => (
                  <article
                    key={story.slug}
                    className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col justify-between space-y-5 hover:border-[var(--color-accent)] transition-colors"
                  >
                    <div className="space-y-4">
                      <Link href={`/stories/${story.slug}`} className="block">
                        <MediaSlot
                          src={story.coverImage}
                          aspectRatio="16/9"
                          alt={story.title}
                        />
                      </Link>
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[var(--color-accent)]">
                        {story.city}
                      </span>
                      <h3 className="font-display text-xl text-[var(--color-highlight)] leading-snug">
                        <Link href={`/stories/${story.slug}`}>{story.title}</Link>
                      </h3>
                      <p className="font-body text-xs text-[var(--color-text-muted)] line-clamp-2">
                        {story.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/stories/${story.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold pt-2"
                    >
                      <span>{t('stories.readStory')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials Strip */}
        {testimonials.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border-dark-subtle)] bg-[var(--color-bg-crimson-dark)] text-[var(--color-text-on-dark-primary)]">
            <div className="max-w-7xl mx-auto space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl text-[var(--color-text-on-dark-primary)]">
                {t('testimonials.title')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.slice(0, 3).map((rev) => (
                  <div
                    key={rev.id}
                    className="p-6 border border-[var(--color-border-dark)]/60 bg-[#3B0C11] space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-[var(--color-accent-on-dark)]">
                        {Array.from({ length: Math.min(5, rev.rating || 5) }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="font-display text-base italic leading-relaxed">
                        “{rev.quote}”
                      </p>
                    </div>
                    <p className="font-body text-xs text-[var(--color-accent-on-dark)] pt-3 border-t border-[var(--color-border-dark-subtle)]">
                      {rev.coupleNames} • {rev.weddingLocation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* City-Specific FAQs */}
        {cityFaqs.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)]">
            <div className="max-w-4xl mx-auto space-y-8">
              <SectionHeader
                title={
                  isOr
                    ? `${loc.cityNameOr} ବାହାଘର ବୁକିଂ ପ୍ରଶ୍ନୋତ୍ତର`
                    : `${loc.cityNameEn} Wedding Photography FAQ`
                }
                align="left"
              />
              <FaqAccordion items={cityFaqs} variant="boxed" defaultOpenIndex={0} />
            </div>
          </section>
        )}

        {/* Final Conversion Banner */}
        <CtaBanner
          variant="section"
          align="center"
          title={
            isOr
              ? `${loc.cityNameOr}ରେ ଆପଣଙ୍କ ବାହାଘର ତାରିଖ ବୁକ୍ କରନ୍ତୁ`
              : `Reserve Your ${loc.cityNameEn} Wedding Dates`
          }
          description={isOr ? loc.travelNoteOr : loc.travelNoteEn}
          primaryAction={{
            label: isOr ? `${loc.cityNameOr} ତାରିଖ ଯାଞ୍ଚ କରନ୍ତୁ` : `Inquire for ${loc.cityNameEn}`,
            href: contactHref,
            showArrow: true,
          }}
          secondaryAction={{
            label: t('nav.locations'),
            href: '/locations',
            showArrow: false,
          }}
        />
      </div>
    </>
  );
}
