import React from 'react';
import { getTranslations, getLocale } from 'next-intl/server';
import { getFeaturedTestimonials, LocalizedTestimonial } from '@/lib/testimonials';
import { MediaSlot } from '@/components/MediaSlot';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { landingMediaConfig } from '@/config/landing-media';
import { HeartHandshake } from 'lucide-react';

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
  const { portraits } = landingMediaConfig.testimonials;

  return (
    <section className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-24 border-b border-[var(--color-border-dark-subtle)] bg-[var(--color-bg-crimson-dark)] text-[var(--color-text-on-dark-primary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-14">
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
              const portraitSlot = portraits[idx % portraits.length];

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.08}
                  className="border border-[var(--color-border-dark)]/60 bg-[#3B0C11] flex flex-col justify-between p-5 sm:p-6 space-y-5 transition-all duration-300 hover:border-[var(--color-accent-on-dark)] hover:bg-[#440E14] shadow-md rounded-xs"
                >
                  <div className="space-y-4">
                    <div className="ring-1 ring-[var(--color-border-dark)]/40 rounded-xs overflow-hidden">
                      <MediaSlot
                        type={portraitSlot.type}
                        src={portraitSlot.src}
                        aspectRatio="4/3"
                        surface="dark"
                        alt={`${item.coupleNames} — ${isOr ? portraitSlot.altOr : portraitSlot.altEn}`}
                        className="max-h-44"
                      />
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
      </div>
    </section>
  );
}
