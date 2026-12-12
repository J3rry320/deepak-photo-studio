import React from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { LocalizedPackage } from '@/types/service';
import { getAllServices } from '@/lib/services';
import { ArrowUpRight, PackageOpen } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MediaSlot } from '@/components/MediaSlot';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { landingMediaConfig } from '@/config/landing-media';

interface RatesPreviewSectionProps {
  packages?: LocalizedPackage[];
}

export async function RatesPreviewSection({ packages }: RatesPreviewSectionProps) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isOr = locale === 'or';

  const activePackages = packages !== undefined ? packages : await getAllServices(locale);
  const { packageMedia, albumShowcase } = landingMediaConfig.rates;

  return (
    <section
      id="investment"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <Reveal className="pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
              {t('rates.title')}
            </h2>
            <RoyalRule />
            <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
              {t('rates.lead')}
            </p>
          </div>
        </Reveal>

        {/* Collections Grid or Empty State */}
        {activePackages.length === 0 ? (
          <Reveal>
            <EmptyState
              icon={<PackageOpen className="w-6 h-6" />}
              title={isOr ? 'କୌଣସି ପ୍ୟାକେଜ୍ ଉପଲବ୍ଧ ନାହିଁ' : 'Custom Wedding Collections'}
              description={
                isOr
                  ? 'ଆମର ବିବାହ ପ୍ୟାକେଜ୍ ତାଲିକା ଶୀଘ୍ର ଅପଡେଟ୍ ହେବ। ଆପଣଙ୍କ ପସନ୍ଦ ଅନୁସାରେ କଷ୍ଟମ୍ କୋଟ୍ ପାଇଁ ଆମ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
                  : 'Our wedding collections are currently being updated. Contact our team for bespoke packages tailored to your celebration.'
              }
              actionLabel={isOr ? 'ଯୋଗାଯୋଗ କରନ୍ତୁ' : 'Inquire Directly'}
              actionHref="/contact"
            />
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {activePackages.slice(0, 4).map((pkg, idx) => {
              const configSlot = packageMedia[pkg.slug];
              const mediaSrc =
                (configSlot && configSlot.src) || pkg.media?.src || '';
              const mediaType = configSlot?.type || 'image';
              const mediaRatio = configSlot?.aspectRatio || '16/9';
              const mediaAlt = configSlot
                ? isOr
                  ? configSlot.altOr
                  : configSlot.altEn
                : pkg.title;

              const deliverables =
                pkg.deliverables && pkg.deliverables.length > 0
                  ? pkg.deliverables
                  : (pkg.features || []).slice(0, 4);

              return (
                <Reveal
                  key={pkg.slug}
                  delay={(idx % 2) * 0.08}
                  className={`lg:col-span-6 p-5 sm:p-6 lg:p-7 border flex flex-col justify-between space-y-6 transition-all duration-300 ${
                    pkg.isPopular
                      ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/30 bg-[var(--color-bg-secondary)] shadow-sm'
                      : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs hover:border-[var(--color-accent)] hover:shadow-xs'
                  }`}
                >
                  <div className="space-y-5">
                    {/* Sleek Editorial Media Frame */}
                    <MediaSlot
                      type={mediaType}
                      src={mediaSrc}
                      aspectRatio={mediaRatio}
                      alt={mediaAlt}
                      className="max-h-48"
                    />

                    {/* Title, Tagline & Price Row */}
                    <div className="space-y-3 pt-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3.5 border-b border-[var(--color-border)]">
                        <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-snug">
                          {pkg.title}
                        </h3>
                        <div className="flex items-baseline gap-2 shrink-0">
                          <span className="text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-medium">
                            {t('rates.startingAt')}
                          </span>
                          <span className="font-display text-xl sm:text-2xl text-[var(--color-accent)] font-medium">
                            {pkg.formattedStartingPrice}
                          </span>
                        </div>
                      </div>

                      <p className="font-body text-xs sm:text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Clean Deliverable Points */}
                    <ul className="space-y-2 pt-1">
                      {deliverables.slice(0, 4).map((feat, featIdx) => (
                        <li
                          key={featIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] font-body text-[var(--color-text-primary)] leading-relaxed"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Links */}
                  <div className="pt-5 border-t border-[var(--color-border)] flex flex-col sm:flex-row gap-3">
                    <Link
                      href={`/services/${pkg.slug}`}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-body font-semibold uppercase tracking-[0.16em] transition-colors ${
                        pkg.isPopular
                          ? 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] shadow-xs'
                          : 'border border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)]'
                      }`}
                    >
                      <span>{t('rates.viewTiers')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="#inquire"
                      className="inline-flex items-center justify-center px-5 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] text-xs font-body uppercase tracking-[0.16em] transition-colors bg-[var(--color-bg-primary)]"
                    >
                      <span>{t('hero.ctaInquire')}</span>
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Heirloom Album & Pan-Odisha Coverage Editorial Spread */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-6 sm:p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs">
          <div className="lg:col-span-7">
            <MediaSlot
              type={albumShowcase.type}
              src={albumShowcase.src}
              aspectRatio={albumShowcase.aspectRatio}
              alt={isOr ? albumShowcase.altOr : albumShowcase.altEn}
            />
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2.5">
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-highlight)] leading-snug">
                {t('rates.albumTileTitle')}
              </h3>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {t('rates.albumTileDesc')}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--color-border)] space-y-2.5">
              <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-snug">
                {t('rates.cuttackTileTitle')}
              </h3>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {t('rates.cuttackTileDesc')}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom Custom Quote Notice & Full Services Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-[var(--color-border)] text-xs font-body">
          <p className="text-[var(--color-text-muted)] max-w-2xl text-center sm:text-left leading-relaxed">
            {t('rates.customQuoteNotice')}
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold transition-colors text-center sm:whitespace-nowrap"
          >
            <span>{t('rates.viewPackagesCta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
