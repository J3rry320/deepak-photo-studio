import React from 'react';
import { getTranslations, getLocale } from 'next-intl/server';
import { getFeaturedTestimonials, LocalizedTestimonial } from '@/lib/testimonials';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { HeartHandshake, Star, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

interface TestimonialsSectionProps {
  testimonials?: LocalizedTestimonial[];
}

export async function TestimonialsSection({
  testimonials: providedTestimonials,
}: TestimonialsSectionProps) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isOr = locale === 'or';

  const testimonials =
    providedTestimonials !== undefined
      ? providedTestimonials
      : await getFeaturedTestimonials(locale);

  return (
    <section className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border-dark-subtle)] bg-[var(--color-bg-crimson-dark)] text-[var(--color-text-on-dark-primary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-text-on-dark-primary)] leading-tight">
            {t('testimonials.title')}
          </h2>
          <RoyalRule dark />
          <p className="font-body text-sm sm:text-base text-[var(--color-text-on-dark-muted)] leading-relaxed pt-1">
            {t('testimonials.lead')}
          </p>
        </Reveal>

        {/* Editorial Testimonials Grid or Empty State */}
        {testimonials.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={<HeartHandshake className="w-6 h-6 text-[var(--color-accent-on-dark)]" />}
              title={isOr ? 'ନୂତନ ବିବାହ କାହାଣୀ ଶୀଘ୍ର ଆସୁଛି' : 'Real Wedding Voices Coming Soon'}
              description={
                isOr
                  ? 'ଆମର ବିଶ୍ୱସ୍ତ ଯୋଡ଼ିମାନଙ୍କ ଅନୁଭୂତି ଓ ମତାମତ ଶୀଘ୍ର ପ୍ରକାଶିତ ହେବ। ଆପଣଙ୍କ ତାରିଖ ଯାଞ୍ଚ କରିବାକୁ ଆମ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
                  : 'Client reviews and heirloom wedding reflections are currently being archived. Reach out to hear directly from our recent couples.'
              }
              actionLabel={isOr ? 'ତାରିଖ ଯାଞ୍ଚ କରନ୍ତୁ' : 'Check Date Availability'}
              actionHref="/contact"
            />
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {testimonials.slice(0, 3).map((item, idx) => {
              const starCount = Math.min(5, Math.max(1, item.rating || 5));

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.06}
                  className="border border-[var(--color-border-dark)]/60 bg-[#3B0C11] flex flex-col justify-between p-6 sm:p-7 space-y-6 transition-all duration-300 hover:border-[var(--color-accent-on-dark)] hover:bg-[#440E14] shadow-md rounded-xs"
                >
                  <div className="space-y-4">
                    <div
                      className="flex items-center gap-1 text-[var(--color-accent-on-dark)]"
                      aria-label={`${starCount} out of 5 stars`}
                    >
                      {Array.from({ length: starCount }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <blockquote className="font-display text-base sm:text-lg text-[var(--color-text-on-dark-primary)] leading-relaxed italic">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border-dark-subtle)] flex items-baseline justify-between gap-3">
                    <p className="font-display text-base sm:text-lg text-[var(--color-accent-on-dark)] font-medium">
                      {item.coupleNames}
                    </p>
                    <p className="font-body text-xs uppercase tracking-wider text-[var(--color-text-on-dark-faint)] shrink-0">
                      {item.weddingLocation} • {item.weddingYear}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Conversion CTA Strip */}
        <div className="pt-4 border-t border-[var(--color-border-dark-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-xs sm:text-sm text-[var(--color-text-on-dark-muted)]">
            {isOr
              ? 'ଆପଣଙ୍କ ବାହାଘର ତାରିଖ ଖାଲି ଅଛି କି ନାହିଁ ଜାଣିବାକୁ ଚାହୁଁଛନ୍ତି କି?'
              : 'Ready to reserve our 3-artist Cuttack crew for your family celebration?'}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="#inquire"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-accent-on-dark)] hover:bg-[var(--color-accent-on-dark-hover)] text-[var(--color-bg-crimson-dark)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <span>{t('hero.ctaExplore')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/stories"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[var(--color-border-dark)] hover:border-[var(--color-accent-on-dark)] text-[var(--color-text-on-dark-primary)] hover:text-[var(--color-accent-on-dark)] text-xs font-body uppercase tracking-[0.18em] transition-colors"
            >
              <span>{t('common.exploreArchive')}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
