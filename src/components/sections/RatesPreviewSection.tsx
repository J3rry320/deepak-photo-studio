import React from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { LocalizedPackage } from '@/types/service';
import { getAllServicesResult } from '@/lib/services';
import { ArrowUpRight, MapPin, PackageOpen } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { BrokenState } from '@/components/ui/BrokenState';
import { ArchivalAlbumIcon } from '@/components/WeddingIcons';
import { PackageCard } from './PackageCard';

interface RatesPreviewSectionProps {
  packages?: LocalizedPackage[];
}

export async function RatesPreviewSection({ packages }: RatesPreviewSectionProps) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isOr = locale === 'or';

  const result =
    packages !== undefined
      ? { data: packages, error: undefined }
      : await getAllServicesResult(locale);

  const activePackages = result.data;
  const visiblePackages = activePackages.slice(0, 4);

  const cardLabels = {
    startingAt: t('rates.startingAt'),
    popularBadge: isOr ? 'ସର୍ବାଧିକ ପସନ୍ଦ' : 'Most Popular',
    durationLabel: isOr ? 'ସମୟସୀମା' : 'Coverage',
    crewLabel: isOr ? 'ଟିମ୍' : 'Studio Crew',
    inclusionsLabel: isOr ? 'ଅନ୍ତର୍ଭୁକ୍ତ ସେବା' : 'Key Inclusions',
    tiersAvailable: isOr ? '{count}ଟି ପ୍ୟାକେଜ୍ ବିକଳ୍ପ' : '{count} Tier Options',
    exploreTiers: t('rates.viewTiers'),
    checkDate: t('hero.ctaExplore'),
  };

  const gridColsClass =
    visiblePackages.length === 1
      ? 'grid-cols-1 max-w-2xl mx-auto'
      : visiblePackages.length === 3
        ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id="investment"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <Reveal className="pb-6 border-b border-[var(--color-border)] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
              {t('rates.title')}
            </h2>
            <RoyalRule />
            <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
              {t('rates.lead')}
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-xs font-body uppercase tracking-[0.16em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>{t('rates.viewPackagesCta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>

        {/* Collections Grid, Error State, or Empty State */}
        {result.error && activePackages.length === 0 ? (
          <Reveal>
            <BrokenState
              title={
                isOr
                  ? 'ପ୍ୟାକେଜ୍ ତାଲିକା ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ'
                  : 'Unable to Load Wedding Collections'
              }
              description={
                isOr
                  ? 'ସର୍ଭର୍ ସହ ଯୋଗାଯୋଗରେ ଅସୁବିଧା ହୋଇଛି। ଦୟାକରି ତଳେ ତାରିଖ ଫର୍ମ ପୂରଣ କରନ୍ତୁ କିମ୍ବା ହ୍ୱାଟ୍ସଆପ୍‌ରେ କଥା ହୁଅନ୍ତୁ।'
                  : 'We could not fetch live collection rates right now. Please use our booking form below or contact our studio directly.'
              }
              contactHref="/contact"
              contactLabel={isOr ? 'ଯୋଗାଯୋଗ କରନ୍ତୁ' : 'Contact Studio'}
            />
          </Reveal>
        ) : activePackages.length === 0 ? (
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
          <div className={`grid ${gridColsClass} gap-6 sm:gap-7 items-stretch`}>
            {visiblePackages.map((pkg, idx) => (
              <Reveal key={pkg.slug} delay={(idx % 2) * 0.06} className="flex">
                <PackageCard
                  pkg={pkg}
                  labels={cardLabels}
                  showMedia={false}
                  inquireMode="scroll"
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>
        )}

        {/* Compact 2-Column Value Guarantee Strip */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-7 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 shrink-0 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)]">
              <ArchivalAlbumIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg sm:text-xl text-[var(--color-highlight)] leading-snug">
                {t('rates.albumTileTitle')}
              </h3>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {t('rates.albumTileDesc')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 md:border-l md:border-[var(--color-border)] md:pl-6">
            <div className="w-10 h-10 shrink-0 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)]">
              <MapPin className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg sm:text-xl text-[var(--color-highlight)] leading-snug">
                {t('rates.cuttackTileTitle')}
              </h3>
              <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {t('rates.cuttackTileDesc')}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom Custom Quote Notice */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs font-body">
          <p className="text-[var(--color-text-muted)] max-w-2xl text-center sm:text-left leading-relaxed">
            {t('rates.customQuoteNotice')}
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] uppercase tracking-[0.16em] font-semibold transition-colors text-center sm:whitespace-nowrap"
          >
            <span>{t('rates.viewPackagesCta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
