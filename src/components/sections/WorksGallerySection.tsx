'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight, Camera, Film } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { MediaSlot } from '@/components/MediaSlot';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { EmptyState } from '@/components/ui/EmptyState';
import { LocalizedWorkItem } from '@/lib/works';
import { getWorksFromConfig } from '@/config/works';

interface WorksGallerySectionProps {
  items?: LocalizedWorkItem[];
}

interface BentoSlotSpec {
  className: string;
  sizes: string;
  titleSizeClass: string;
}

const SIX_TILE_BENTO_SPECS: readonly BentoSlotSpec[] = [
  {
    className:
      'col-span-2 aspect-[16/10] md:col-start-1 md:col-span-6 md:row-start-1 md:row-span-3 md:aspect-auto md:h-full lg:col-start-1 lg:col-span-8 lg:row-start-1 lg:row-span-3',
    sizes: '(max-width: 1024px) 100vw, 66vw',
    titleSizeClass: 'text-base sm:text-lg lg:text-2xl',
  },
  {
    className:
      'col-span-1 aspect-[3/4] md:col-start-1 md:col-span-3 md:row-start-4 md:row-span-4 md:aspect-auto md:h-full lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-4',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
  {
    className:
      'col-span-1 aspect-[3/4] md:col-start-1 md:col-span-3 md:row-start-8 md:row-span-3 md:aspect-auto md:h-full lg:col-start-1 lg:col-span-4 lg:row-start-4 lg:row-span-4',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
  {
    className:
      'col-span-1 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-4 md:row-span-2 md:aspect-auto md:h-full lg:col-start-5 lg:col-span-4 lg:row-start-4 lg:row-span-2',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-xs sm:text-sm lg:text-base',
  },
  {
    className:
      'col-span-1 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-6 md:row-span-2 md:aspect-auto md:h-full lg:col-start-5 lg:col-span-4 lg:row-start-6 lg:row-span-2',
    sizes: '(max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-xs sm:text-sm lg:text-base',
  },
  {
    className:
      'col-span-2 aspect-[4/3] md:col-start-4 md:col-span-3 md:row-start-8 md:row-span-3 md:aspect-auto md:h-full lg:col-start-9 lg:col-span-4 lg:row-start-5 lg:row-span-3',
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    titleSizeClass: 'text-sm sm:text-base lg:text-lg',
  },
];

function orderForSixTileBento(items: LocalizedWorkItem[]): LocalizedWorkItem[] {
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

  const ordered: LocalizedWorkItem[] = [];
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

function orderForThreeTileBento(items: LocalizedWorkItem[]): LocalizedWorkItem[] {
  const landscapes = items.filter((item) => item.aspect === 'landscape');
  const portraits = items.filter((item) => item.aspect !== 'landscape');
  return [...landscapes, ...portraits];
}

function getAdaptiveBentoSpec(
  items: LocalizedWorkItem[],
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
  const [activeTab, setActiveTab] = useState<string>('all');

  const activeItems = useMemo(
    () => (items && items.length > 0 ? items : getWorksFromConfig(locale)),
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

  return (
    <section
      id="portfolio"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border-dark-subtle)] bg-[var(--color-bg-crimson-dark)] text-[var(--color-text-on-dark-primary)] transition-colors duration-300"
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

        {/* Curated 6-Tile Adaptive Bento Grid (Supports both Images & Videos from Config) */}
        {visibleItems.length === 0 ? (
          <EmptyState
            icon={<Camera className="w-6 h-6 text-[var(--color-accent-on-dark)]" />}
            title={t('stories.empty')}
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
                      type={item.mediaType}
                      src={item.src}
                      poster={item.poster}
                      objectPosition={item.objectPosition}
                      fillContainer
                      surface="dark"
                      mutePosition="top-right"
                      sizes={slot.sizes}
                      alt={`${item.title} — ${item.location}`}
                    />

                    {/* Subtle Video or Film Stock Badge */}
                    {item.mediaType === 'video' ? (
                      <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-bg-crimson-dark)]/90 border border-[var(--color-border-dark)] text-[10px] font-body uppercase tracking-[0.16em] text-[var(--color-accent-on-dark)]">
                        <Film className="w-3 h-3" />
                        <span>4K Film</span>
                      </div>
                    ) : (
                      item.filmStock && (
                        <div className="pointer-events-none absolute top-3 left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:inline-flex items-center px-2.5 py-1 bg-[var(--color-bg-crimson-dark)]/90 border border-[var(--color-border-dark)] text-[10px] font-body uppercase tracking-[0.14em] text-[var(--color-text-on-dark-muted)]">
                          {item.filmStock}
                        </div>
                      )
                    )}

                    {/* Flush Solid Editorial Caption Bar */}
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

        {/* Bottom Editorial Stories & Archive Link */}
        <div className="pt-2 flex justify-end">
          <Link
            href="/stories"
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
