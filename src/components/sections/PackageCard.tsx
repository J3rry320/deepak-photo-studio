import React from 'react';
import { LocalizedPackage } from '@/types/service';
import { Link } from '@/i18n/navigation';
import { MediaSlot } from '@/components/MediaSlot';
import { ArrowUpRight, CheckCircle2, Clock, Layers, Sparkles, Users } from 'lucide-react';
import { PackageInquireButton } from './PackageInquireButton';

export interface PackageCardLabels {
  startingAt: string;
  popularBadge: string;
  durationLabel: string;
  crewLabel: string;
  inclusionsLabel: string;
  tiersAvailable: string;
  exploreTiers: string;
  checkDate: string;
}

interface PackageCardProps {
  pkg: LocalizedPackage;
  labels: PackageCardLabels;
  showMedia?: boolean;
  /** 'scroll' triggers dpf:select-package & scrolls to #inquire; 'link' navigates to /contact?service=... */
  inquireMode?: 'scroll' | 'link';
  className?: string;
}

export function PackageCard({
  pkg,
  labels,
  showMedia = false,
  inquireMode = 'scroll',
  className = '',
}: PackageCardProps) {
  const deliverables = (
    pkg.deliverables && pkg.deliverables.length > 0
      ? pkg.deliverables
      : pkg.features || []
  ).slice(0, 4);

  const tierCountLabel =
    pkg.tiers && pkg.tiers.length > 0
      ? labels.tiersAvailable.replace('{count}', String(pkg.tiers.length))
      : null;

  return (
    <article
      className={`group flex flex-col justify-between bg-[var(--color-bg-secondary)] border border-t-2 transition-all duration-300 overflow-hidden ${
        pkg.isPopular
          ? 'border-[var(--color-accent)] border-t-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/25 shadow-sm'
          : 'border-[var(--color-border)] border-t-[var(--color-highlight)]/30 shadow-2xs hover:border-[var(--color-accent)] hover:shadow-xs'
      } ${className}`}
    >
      <div>
        {/* Clean Integrated Media Header (for visual distinction on /services) */}
        {showMedia && (
          <div className="relative border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
            <MediaSlot
              src={pkg.media?.src}
              aspectRatio={pkg.media?.aspectRatio || '16/9'}
              label={pkg.media?.label || pkg.category.toUpperCase()}
              descriptor={pkg.media?.descriptor}
              alt={pkg.title}
              className="w-full"
            />
            <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 bg-[var(--color-bg-primary)]/92 backdrop-blur-xs border border-[var(--color-border)] text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-highlight)] font-semibold">
                {pkg.category}
              </span>

              {pkg.isPopular && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--color-accent)] text-[var(--color-bg-primary)] text-[10px] font-body uppercase tracking-[0.16em] font-semibold shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  <span>{labels.popularBadge}</span>
                </span>
              )}
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6 lg:p-7 space-y-5">
          {/* Top Category & Popular Row when media header is omitted */}
          {!showMedia && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-body uppercase tracking-[0.18em] text-[var(--color-text-faint)] font-semibold">
                {pkg.category}
              </span>

              {pkg.isPopular && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 border border-[var(--color-accent)]/55 bg-[var(--color-bg-primary)] text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>{labels.popularBadge}</span>
                </span>
              )}
            </div>
          )}

          {/* Title, Starting Price & Concise Tagline */}
          <div className="space-y-2.5 pb-4 border-b border-[var(--color-border)]">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
              <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                <Link href={`/services/${pkg.slug}`}>{pkg.title}</Link>
              </h3>

              <div className="sm:text-right shrink-0">
                <span className="block text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                  {labels.startingAt}
                </span>
                <span className="font-display text-2xl sm:text-[1.75rem] text-[var(--color-accent)] font-medium leading-none">
                  {pkg.formattedStartingPrice}
                </span>
              </div>
            </div>

            {pkg.tagline && (
              <p className="font-body text-xs sm:text-[13.5px] text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                {pkg.tagline}
              </p>
            )}
          </div>

          {/* 2-Column Quick-Scan Spec Strip */}
          {(pkg.duration || pkg.teamCrew) && (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2.5">
              {pkg.duration && (
                <div className="p-2.5 border border-[var(--color-border)]/80 bg-[var(--color-bg-primary)] flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-body uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                      {labels.durationLabel}
                    </span>
                    <span className="block font-body text-xs font-medium text-[var(--color-highlight)] truncate">
                      {pkg.duration}
                    </span>
                  </div>
                </div>
              )}

              {pkg.teamCrew && (
                <div className="p-2.5 border border-[var(--color-border)]/80 bg-[var(--color-bg-primary)] flex items-start gap-2.5">
                  <Users className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-body uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                      {labels.crewLabel}
                    </span>
                    <span className="block font-body text-xs font-medium text-[var(--color-highlight)] truncate">
                      {pkg.teamCrew}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Scannable Key Inclusions */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-body uppercase tracking-[0.18em] text-[var(--color-text-faint)] font-semibold">
                {labels.inclusionsLabel}
              </span>
              {tierCountLabel && (
                <span className="inline-flex items-center gap-1 text-[10px] font-body text-[var(--color-accent)] font-medium">
                  <Layers className="w-3 h-3" />
                  <span>{tierCountLabel}</span>
                </span>
              )}
            </div>

            <ul className="space-y-2">
              {deliverables.map((feat, featIdx) => (
                <li
                  key={featIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] font-body text-[var(--color-text-primary)] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[var(--color-accent)] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Responsive Conversion Footer */}
      <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-4 border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]/45 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {inquireMode === 'scroll' ? (
          <PackageInquireButton
            packageSlug={pkg.slug}
            label={labels.checkDate}
            variant={pkg.isPopular ? 'primary' : 'outline'}
          />
        ) : (
          <Link
            href={`/contact?service=${encodeURIComponent(pkg.slug)}`}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-body font-semibold uppercase tracking-[0.16em] transition-colors text-center ${
              pkg.isPopular
                ? 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] shadow-xs'
                : 'border border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] bg-[var(--color-bg-primary)]'
            }`}
          >
            <span>{labels.checkDate}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        )}

        <Link
          href={`/services/${pkg.slug}`}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-[var(--color-highlight)] hover:text-[var(--color-accent)] text-xs font-body font-medium uppercase tracking-[0.16em] transition-colors text-center"
        >
          <span>{labels.exploreTiers}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </Link>
      </div>
    </article>
  );
}
