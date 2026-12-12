'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight, Camera, Film } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { MediaSlot } from '@/components/MediaSlot';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { LocalizedPortfolioItem } from '@/lib/portfolio';
import { landingMediaConfig, getFallbackPortfolioItems } from '@/config/landing-media';

interface WorksGallerySectionProps {
  items?: LocalizedPortfolioItem[];
}

interface BentoSlotSpec {
  className: string;
  sizes: string;
  titleSizeClass: string;
}

/**
 * 6-tile interlocking Bento Box specification (100% packed at every breakpoint):
 * - Mobile (<768px, 2 cols): [0 full] / [1 | 2] / [3 | 4] / [5 full]
 * - Tablet (md, 6 cols × 10 rows = 60/60 cells):
 *     Rows 1-3: 0 (6×3)
 *     Rows 4-7: 1 (3×4) | Rows 4-5: 3 (3×2), Rows 6-7: 4 (3×2)
 *     Rows 8-10: 2 (3×3) | 5 (3×3)
 * - Desktop (lg+, 12 cols × 7 rows = 84/84 cells):
 *     Rows 1-3: 0 (8×3 wide landscape) | Rows 1-4: 1 (4×4 tall portrait)
 *     Rows 4-7: 2 (4×4 tall portrait)  | Rows 4-5: 3 (4×2), Rows 6-7: 4 (4×2) | Rows 5-7: 5 (4×3)
 */
const SIX_TILE_BENTO_SPECS: readonly BentoSlotSpec[] = [
  {
    // Slot 0: Wide Hero Landscape (~2:1 / 16:9)
    className:
      'col-span-2 aspect-[16/10] md:col-start-1 md:col-span-6 md:row-start-1 md:row-span-3 md:aspect-auto md:h-full lg:col-start-1 lg:col-span-8 lg:row-start-1 lg:row-span-3',
    sizes: '(max-width: 1024px) 100vw, 66vw',
    titleSizeClass: 'text-base sm:text-lg lg:text-2xl',
  },
  {
    // Slot 1: Tall Right Portrait (3:4 / 4:5)
    className:
      'col-span-1 aspect-[3/4] md:col-start-1 md:col-span-3 md:row-start-4 md:row-span-4 md:aspect-auto md:h-full lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-4',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
  {
    // Slot 2: Tall Left Portrait (3:4 / 4:5)
    className:
      'col-span-1 aspect-[3/4] md:col-start-1 md:col-span-3 md:row-start-8 md:row-span-3 md:aspect-auto md:h-full lg:col-start-1 lg:col-span-4 lg:row-start-4 lg:row-span-4',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
  {
    // Slot 3: Center-Top Landscape (3:2)
    className:
      'col-span-1 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-4 md:row-span-2 md:aspect-auto md:h-full lg:col-start-5 lg:col-span-4 lg:row-start-4 lg:row-span-2',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-xs sm:text-sm lg:text-base',
  },
  {
    // Slot 4: Center-Bottom Landscape (3:2)
    className:
      'col-span-1 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-6 md:row-span-2 md:aspect-auto md:h-full lg:col-start-5 lg:col-span-4 lg:row-start-6 lg:row-span-2',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-xs sm:text-sm lg:text-base',
  },
  {
    // Slot 5: Bottom-Right Editorial Portrait / Square (1:1 / 4:5)
    className:
      'col-span-2 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-8 md:row-span-3 md:aspect-auto md:h-full lg:col-start-9 lg:col-span-4 lg:row-start-5 lg:row-span-3',
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
];

/**
 * Arranges 6 items so landscape photos occupy landscape Bento cells (0, 3, 4)
 * and portrait/square photos occupy portrait Bento cells (1, 2, 5).
 */
function orderForSixTileBento(items: LocalizedPortfolioItem[]): LocalizedPortfolioItem[] {
  const landscapes = items.filter((item) => item.aspect === 'landscape');
  const portraits = items.filter((item) => item.aspect !== 'landscape');
  const pattern: ('landscape' | 'portrait')[] = [
    'landscape',
    'portrait',
    'portrait',
    'landscape',
    'landscape',
    'portrait',
  ];

  const ordered: LocalizedPortfolioItem[] = [];
  for (const desired of pattern) {
    if (desired === 'landscape' && landscapes.length > 0) {
      ordered.push(landscapes.shift()!);
    } else if (desired === 'portrait' && portraits.length > 0) {
      ordered.push(portraits.shift()!);
    } else if (landscapes.length > 0) {
      ordered.push(landscapes.shift()!);
    } else if (portraits.length > 0) {
      ordered.push(portraits.shift()!);
    }
  }
  return ordered;
}

/**
 * Arranges 3 category items with landscapes leading so asymmetric 12-col rows
 * (6+3+3 for 1L+2P, 5+4+3 for 2L+1P) match each photo's natural aspect ratio.
 */
function orderForThreeTileBento(items: LocalizedPortfolioItem[]): LocalizedPortfolioItem[] {
  const landscapes = items.filter((item) => item.aspect === 'landscape');
  const portraits = items.filter((item) => item.aspect !== 'landscape');
  return [...landscapes, ...portraits];
}

function getAdaptiveBentoSpec(
  items: LocalizedPortfolioItem[],
  idx: number
): BentoSlotSpec {
  const count = items.length;

  if (count === 6) {
    return SIX_TILE_BENTO_SPECS[idx];
  }

  if (count === 1) {
    return {
      className:
        'col-span-2 aspect-[16/9] md:col-span-6 md:row-span-4 md:aspect-auto md:h-full lg:col-span-12 lg:row-span-4',
      sizes: '100vw',
      titleSizeClass: 'text-lg sm:text-xl lg:text-2xl',
    };
  }

  if (count === 2) {
    const isMixed =
      items[0].aspect === 'landscape' && items[1].aspect !== 'landscape';
    if (idx === 0) {
      return {
        className: isMixed
          ? 'col-span-2 aspect-[16/10] md:col-span-4 md:row-span-3 md:aspect-auto md:h-full lg:col-span-7 lg:row-span-4'
          : 'col-span-2 aspect-[16/10] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full lg:col-span-6 lg:row-span-4',
        sizes: '(max-width: 768px) 100vw, 58vw',
        titleSizeClass: 'text-base sm:text-lg lg:text-xl',
      };
    }
    return {
      className: isMixed
        ? 'col-span-2 aspect-[4/5] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-5 lg:row-span-4'
        : 'col-span-2 aspect-[16/10] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full lg:col-span-6 lg:row-span-4',
      sizes: '(max-width: 768px) 100vw, 42vw',
      titleSizeClass: 'text-base sm:text-lg lg:text-xl',
    };
  }

  if (count === 3) {
    const landscapeCount = items.filter((item) => item.aspect === 'landscape').length;

    // 1 Landscape + 2 Portraits -> 6 + 3 + 3 on desktop (3:2 + 3:4 + 3:4)
    if (landscapeCount === 1) {
      const desktopSpans = [
        'lg:col-span-6 lg:row-span-3',
        'lg:col-span-3 lg:row-span-3',
        'lg:col-span-3 lg:row-span-3',
      ];
      const mobileSpans = [
        'col-span-2 aspect-[16/10] md:col-span-6 md:row-span-3 md:aspect-auto md:h-full',
        'col-span-1 aspect-[3/4] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full',
        'col-span-1 aspect-[3/4] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full',
      ];
      return {
        className: `${mobileSpans[idx]} ${desktopSpans[idx]}`,
        sizes: idx === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 50vw, 25vw',
        titleSizeClass: idx === 0 ? 'text-base sm:text-lg lg:text-xl' : 'text-xs sm:text-sm lg:text-base',
      };
    }

    // 2 Landscapes + 1 Portrait -> 5 + 4 + 3 on desktop (4:3 + 1:1 + 3:4)
    if (landscapeCount === 2) {
      const desktopSpans = [
        'lg:col-span-5 lg:row-span-3',
        'lg:col-span-4 lg:row-span-3',
        'lg:col-span-3 lg:row-span-3',
      ];
      const mobileSpans = [
        'col-span-2 aspect-[16/10] md:col-span-6 md:row-span-3 md:aspect-auto md:h-full',
        'col-span-1 aspect-[4/5] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full',
        'col-span-1 aspect-[4/5] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full',
      ];
      return {
        className: `${mobileSpans[idx]} ${desktopSpans[idx]}`,
        sizes: idx === 0 ? '(max-width: 1024px) 100vw, 42vw' : '(max-width: 1024px) 50vw, 33vw',
        titleSizeClass: idx === 0 ? 'text-base sm:text-lg lg:text-xl' : 'text-xs sm:text-sm lg:text-base',
      };
    }

    // Uniform 3-tile row -> 4 + 4 + 4 on desktop
    return {
      className:
        idx === 0
          ? 'col-span-2 aspect-[16/10] md:col-span-6 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3'
          : 'col-span-1 aspect-[3/4] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3',
      sizes: '(max-width: 1024px) 50vw, 33vw',
      titleSizeClass: 'text-sm sm:text-base lg:text-lg',
    };
  }

  if (count === 4) {
    const fourSpecs = [
      'col-span-2 aspect-[16/10] md:col-span-4 md:row-span-3 md:aspect-auto md:h-full lg:col-span-7 lg:row-span-3',
      'col-span-1 aspect-[3/4] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-5 lg:row-span-3',
      'col-span-1 aspect-[3/4] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-5 lg:row-span-3',
      'col-span-2 aspect-[16/10] md:col-span-4 md:row-span-3 md:aspect-auto md:h-full lg:col-span-7 lg:row-span-3',
    ];
    return {
      className: fourSpecs[idx],
      sizes: idx === 0 || idx === 3 ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 50vw, 42vw',
      titleSizeClass: 'text-sm sm:text-base lg:text-lg',
    };
  }

  if (count === 5) {
    const fiveSpecs = [
      'col-span-2 aspect-[16/10] md:col-span-4 md:row-span-3 md:aspect-auto md:h-full lg:col-span-7 lg:row-span-3',
      'col-span-1 aspect-[3/4] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-5 lg:row-span-3',
      'col-span-1 aspect-[3/4] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3',
      'col-span-1 aspect-[4/3] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3',
      'col-span-1 aspect-[4/3] md:col-span-2 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3',
    ];
    return {
      className: fiveSpecs[idx],
      sizes: idx === 0 ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 50vw, 33vw',
      titleSizeClass: 'text-sm sm:text-base lg:text-lg',
    };
  }

  // Fallback for > 6 items: balanced 3-up uniform Bento rows
  return {
    className:
      'col-span-1 aspect-[4/5] md:col-span-3 md:row-span-3 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-3',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  };
}

export function WorksGallerySection({ items = [] }: WorksGallerySectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isOr = locale === 'or';
  const [activeTab, setActiveTab] = useState<string>('all');

  const activeItems = useMemo(
    () => (items && items.length > 0 ? items : getFallbackPortfolioItems(locale)),
    [items, locale]
  );

  const visibleItems = useMemo(() => {
    if (activeTab === 'all') {
      const featured = activeItems.filter((item) => item.isFeatured);
      const selected = featured.length >= 6 ? featured.slice(0, 6) : activeItems.slice(0, 6);
      return selected.length === 6 ? orderForSixTileBento(selected) : selected;
    }

    const byCategory = activeItems.filter((item) => item.category === activeTab);
    return byCategory.length === 3 ? orderForThreeTileBento(byCategory) : byCategory;
  }, [activeItems, activeTab]);

  const filterTabs = [
    { key: 'all', labelKey: 'works.filterAll' },
    { key: 'mandap_rituals', labelKey: 'works.filterCeremony' },
    { key: 'candid_portraiture', labelKey: 'works.filterPortraits' },
    { key: 'cinematic_reels', labelKey: 'works.filterCinema' },
  ];

  const showCinemaShowcase = activeTab === 'all' || activeTab === 'cinematic_reels';
  const { featuredCinema, portraitReels } = landingMediaConfig.works;

  return (
    <section
      id="portfolio"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-24 border-b border-[var(--color-border-dark-subtle)] bg-[var(--color-bg-crimson-dark)] text-[var(--color-text-on-dark-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Section Header & Minimalist Filter Bar */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[var(--color-border-dark-subtle)]">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-text-on-dark-primary)] leading-tight">
              {t('works.title')}
            </h2>
            <RoyalRule dark />
            <p className="font-body text-sm sm:text-base text-[var(--color-text-on-dark-muted)] leading-relaxed pt-1">
              {t('works.lead')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 border border-[var(--color-border-dark)] p-1 bg-[#220408] shrink-0 self-start lg:self-auto rounded-xs max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-1.5 text-xs font-body uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[var(--color-accent-on-dark)] text-[var(--color-bg-crimson-dark)] font-semibold shadow-xs'
                    : 'text-[var(--color-text-on-dark-muted)] hover:text-[var(--color-accent-on-dark)]'
                }`}
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Unified Adaptive Bento Box Container */}
        <div className="space-y-3 sm:space-y-4">
          {/* Band 1: Flush Cinema Hero (7×3 16:9) + Dual Vertical Reels (5×3 2×9:16) */}
          {showCinemaShowcase && (
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 lg:auto-rows-[100px] xl:auto-rows-[115px] gap-3 sm:gap-4">
              {/* C1: Widescreen 4K Highlight Film */}
              <div className="group relative lg:col-span-7 lg:row-span-3 aspect-[16/9] lg:aspect-auto lg:h-full rounded-xs overflow-hidden">
                <MediaSlot
                  type={featuredCinema.type}
                  src={featuredCinema.src}
                  poster={featuredCinema.poster}
                  fillContainer
                  surface="dark"
                  mutePosition="top-right"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  alt={isOr ? featuredCinema.altOr : featuredCinema.altEn}
                />

                {/* Top-left Cinema Badge */}
                <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-bg-crimson-dark)]/90 border border-[var(--color-border-dark)] text-[10px] font-body uppercase tracking-[0.18em] text-[var(--color-accent-on-dark)]">
                  <Film className="w-3 h-3" />
                  <span>{isOr ? '4K ହାଇଲାଇଟ୍ ଫିଲ୍ମ' : '4K Highlight Film'}</span>
                </div>

                {/* Solid Translucent Caption Bar (No Gradient) */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-[var(--color-bg-crimson-dark)]/90 border-t border-[var(--color-border-dark)]/40 px-4 py-3 sm:px-5 sm:py-3.5">
                  <p className="font-display text-sm sm:text-base lg:text-lg text-[var(--color-text-on-dark-primary)] leading-snug line-clamp-1">
                    {isOr ? featuredCinema.altOr : featuredCinema.altEn}
                  </p>
                </div>
              </div>

              {/* C2 & C3: Dual Flush 9:16 Portrait Reels */}
              <div className="lg:col-span-5 lg:row-span-3 grid grid-cols-2 gap-3 sm:gap-4">
                {portraitReels.map((reel, reelIdx) => (
                  <div
                    key={reel.id}
                    className="group relative aspect-[9/16] md:aspect-[3/4] lg:aspect-auto lg:h-full rounded-xs overflow-hidden"
                  >
                    <MediaSlot
                      type={reel.type}
                      src={reel.src}
                      poster={reel.poster}
                      fillContainer
                      surface="dark"
                      mutePosition="top-right"
                      sizes="(max-width: 1024px) 50vw, 21vw"
                      alt={isOr ? reel.altOr : reel.altEn}
                    />

                    {/* Top-left Reel Badge */}
                    <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--color-bg-crimson-dark)]/90 border border-[var(--color-border-dark)] text-[9px] sm:text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-accent-on-dark)]">
                      <span>{isOr ? `ରିଲ୍ 0${reelIdx + 1}` : `Reel 0${reelIdx + 1}`}</span>
                    </div>

                    {/* Solid Translucent Caption Bar (No Gradient) */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-[var(--color-bg-crimson-dark)]/90 border-t border-[var(--color-border-dark)]/40 px-3 py-2.5 sm:px-3.5 sm:py-3">
                      <p className="font-display text-xs sm:text-sm text-[var(--color-text-on-dark-primary)] leading-snug line-clamp-2">
                        {isOr ? reel.altOr : reel.altEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* Band 2: Interlocking Adaptive Editorial Stills Bento Grid */}
          {visibleItems.length === 0 ? (
            <EmptyState
              icon={<Camera className="w-6 h-6 text-[var(--color-accent-on-dark)]" />}
              title={t('portfolioPage.empty')}
              description={t('hero.lead')}
              actionLabel={t('hero.ctaInquire')}
              actionHref="/contact"
            />
          ) : (
            <AnimatePresence mode="wait">
              <m.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 md:auto-rows-[105px] lg:auto-rows-[100px] xl:auto-rows-[115px] gap-3 sm:gap-4"
              >
                {visibleItems.map((item, idx) => {
                  const slot = getAdaptiveBentoSpec(visibleItems, idx);

                  return (
                    <article
                      key={item.id}
                      className={`group relative overflow-hidden rounded-xs ${slot.className}`}
                    >
                      <MediaSlot
                        src={item.src}
                        fillContainer
                        surface="dark"
                        sizes={slot.sizes}
                        alt={`${item.title} — ${item.location}`}
                      />

                      {/* Subtle Film Stock Tag Revealed on Hover */}
                      {item.filmStock && (
                        <div className="pointer-events-none absolute top-3 left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:inline-flex items-center px-2.5 py-1 bg-[var(--color-bg-crimson-dark)]/90 border border-[var(--color-border-dark)] text-[10px] font-body uppercase tracking-[0.14em] text-[var(--color-text-on-dark-muted)]">
                          {item.filmStock}
                        </div>
                      )}

                      {/* Flush Solid Editorial Caption Bar (No Gradient, Never Breaks Bento Cell Height) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-[var(--color-bg-crimson-dark)]/90 border-t border-[var(--color-border-dark)]/40 px-3 py-2.5 sm:px-4 sm:py-3 lg:px-5 lg:py-3.5 flex flex-col justify-end">
                        <span className="font-body text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-on-dark)]">
                          {item.location}
                        </span>
                        <h3
                          className={`font-display ${slot.titleSizeClass} text-[var(--color-text-on-dark-primary)] group-hover:text-[var(--color-accent-on-dark)] transition-colors leading-snug mt-0.5 line-clamp-2`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </article>
                  );
                })}
              </m.div>
            </AnimatePresence>
          )}
        </div>

        {/* Bottom Editorial Archive Link */}
        <div className="pt-2 flex justify-end">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[var(--color-accent-on-dark)]/60 hover:border-[var(--color-accent-on-dark)] bg-transparent hover:bg-[var(--color-accent-on-dark)] text-xs font-body uppercase tracking-[0.2em] text-[var(--color-text-on-dark-primary)] hover:text-[var(--color-bg-crimson-dark)] transition-all duration-300 font-semibold"
          >
            <span>{t('common.exploreArchive')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
