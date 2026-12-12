import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getStoryBySlug, getAllPublishedStories } from '@/lib/stories';
import { MediaSlot } from '@/components/MediaSlot';
import { Calendar, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildStoryJsonLd, buildBreadcrumbJsonLd, stripBrandSuffix } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, CtaBanner } from '@/components/ui';

interface StoryDetailPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const allParams: Array<{ locale: string; slug: string }> = [];

  for (const locale of routing.locales) {
    const stories = await getAllPublishedStories(locale);
    for (const story of stories) {
      allParams.push({
        locale,
        slug: story.slug,
      });
    }
  }

  if (allParams.length === 0) {
    return routing.locales.map((locale) => ({ locale, slug: 'sacred-vows' }));
  }

  return allParams;
}

export async function generateMetadata({
  params,
}: StoryDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const story = await getStoryBySlug(locale, slug);

  if (!story) {
    return constructMetadata({
      locale,
      pathname: `stories/${slug}`,
      title: 'Story Not Found',
      description: 'Requested real wedding story could not be found.',
      noIndex: true,
    });
  }

  const cleanTitle = stripBrandSuffix(story.metaTitle || story.title);
  const customImage =
    story.coverImage && !story.coverImage.endsWith('Landing.png')
      ? story.coverImage
      : undefined;

  return constructMetadata({
    locale,
    pathname: `stories/${slug}`,
    title: cleanTitle,
    description: story.metaDescription || story.excerpt,
    keywords: story.seoKeywords,
    image: customImage,
    ogEyebrow: `${siteConfig.shortName} • ${story.city}`,
    ogSubtitle: story.coupleNames ? `${story.coupleNames} — ${story.excerpt}` : story.excerpt,
    type: 'article',
    publishedTime: story.publishedAt || story.weddingDate,
    modifiedTime: story.publishedAt || story.weddingDate,
    section: story.category.replace('_', ' '),
    tags: story.seoKeywords,
  });
}

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { locale, slug } = await params;
  const story = await getStoryBySlug(locale, slug);
  const t = await getTranslations();

  if (!story) {
    notFound();
  }

  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: isOr ? 'କାହାଣୀ' : 'Stories', href: '/stories' },
    { label: story.title },
  ];

  const jsonLdData = [
    buildStoryJsonLd(story, locale),
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: isOr ? 'କାହାଣୀ' : 'Stories', path: '/stories' },
        { name: story.title, path: `/stories/${story.slug}` },
      ],
      locale
    ),
  ];

  const hasVendorCredits = Boolean(
    story.vendorCredits &&
      (story.vendorCredits.planner ||
        story.vendorCredits.venue ||
        story.vendorCredits.outfits ||
        story.vendorCredits.makeup ||
        story.vendorCredits.decor)
  );

  return (
    <>
      <JsonLd data={jsonLdData} />

      <article className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={story.category.replace('_', ' ')}
        />

        {/* Hero Masthead */}
        <PageHeader
          title={story.title}
          description={story.excerpt}
          align="left"
          maxWidth="5xl"
        >
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center justify-start gap-3 text-xs font-body text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-[var(--color-border)] bg-[var(--color-bg-primary)]">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              <span>{story.venueName ? `${story.venueName}, ${story.city}` : story.city}</span>
            </span>

            {story.weddingDate && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-[var(--color-border)] bg-[var(--color-bg-primary)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                <span>{new Date(story.weddingDate).toLocaleDateString()}</span>
              </span>
            )}
          </div>
        </PageHeader>

        {/* Full-Bleed Feature Image */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10">
          <MediaSlot
            src={story.coverImage}
            aspectRatio="16/9"
            label={story.city.toUpperCase()}
            descriptor="COVER ARCHIVE"
            className="shadow-md"
          />
        </div>

        {/* Editorial Narrative */}
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-24 space-y-8">
          <p className="font-body text-base sm:text-lg font-medium text-[var(--color-highlight)] leading-relaxed">
            {story.excerpt}
          </p>
          {story.content && (
            <div className="space-y-6 font-body text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] whitespace-pre-line">
              {story.content}
            </div>
          )}
        </div>

        {/* Gallery Grid of Key Ritual Moments */}
        {story.galleryImages && story.galleryImages.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/20">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-body uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                  {t('stories.galleryTitle')}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)]">
                  {story.title} Gallery
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {story.galleryImages.map((photo, idx) => (
                  <div key={idx} className="space-y-2">
                    <MediaSlot
                      src={photo.url}
                      aspectRatio={photo.aspectRatio || '3/2'}
                      label={photo.caption ? photo.caption.toUpperCase() : `FRAME ${idx + 1}`}
                      descriptor={photo.filmStock}
                    />
                    {photo.caption && (
                      <p className="text-xs font-body text-[var(--color-text-faint)] italic pt-1">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Vendor Credits Section */}
        {hasVendorCredits && (
          <section className="px-6 sm:px-10 lg:px-12 py-16 border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
                {t('stories.vendorCreditsTitle')}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-body">
                {story.vendorCredits?.venue && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      Venue
                    </span>
                    <p className="text-[var(--color-highlight)] font-medium mt-1">
                      {story.vendorCredits.venue}
                    </p>
                  </div>
                )}

                {story.vendorCredits?.planner && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      Wedding Planner
                    </span>
                    <p className="text-[var(--color-highlight)] font-medium mt-1">
                      {story.vendorCredits.planner}
                    </p>
                  </div>
                )}

                {story.vendorCredits?.makeup && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      Bridal Makeup
                    </span>
                    <p className="text-[var(--color-highlight)] font-medium mt-1">
                      {story.vendorCredits.makeup}
                    </p>
                  </div>
                )}

                {story.vendorCredits?.outfits && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      Attire & Khandua
                    </span>
                    <p className="text-[var(--color-highlight)] font-medium mt-1">
                      {story.vendorCredits.outfits}
                    </p>
                  </div>
                )}

                {story.vendorCredits?.decor && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      Mandap & Floral
                    </span>
                    <p className="text-[var(--color-highlight)] font-medium mt-1">
                      {story.vendorCredits.decor}
                    </p>
                  </div>
                )}

                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                    Photography & Cinema
                  </span>
                  <p className="text-[var(--color-accent)] font-medium mt-1">
                    {siteConfig.shortName}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Booking Intake CTA */}
        <CtaBanner
          variant="section"
          align="center"
          title={t('stories.inquireAboutWedding')}
          description={t('stories.inquireLead')}
          primaryAction={{
            label: t('hero.ctaInquire'),
            href: '/contact',
            showArrow: true,
          }}
          secondaryAction={{
            label: t('nav.stories'),
            href: '/stories',
            showArrow: false,
          }}
        />
      </article>
    </>
  );
}
