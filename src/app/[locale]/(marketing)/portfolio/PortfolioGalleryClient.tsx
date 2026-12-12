'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { LocalizedPortfolioItem } from '@/lib/portfolio';
import { MediaSlot } from '@/components/MediaSlot';
import { Camera } from 'lucide-react';
import { PageHeader, FilterTabs, CtaBanner, EmptyState } from '@/components/ui';

interface PortfolioGalleryClientProps {
  items: LocalizedPortfolioItem[];
}

export function PortfolioGalleryClient({ items }: PortfolioGalleryClientProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = useMemo(
    () => [
      { id: 'all', label: t('portfolioPage.filterAll'), count: items.length },
      {
        id: 'mandap_rituals',
        label: t('portfolioPage.filterCeremony'),
        count: items.filter((i) => i.category === 'mandap_rituals').length,
      },
      {
        id: 'candid_portraiture',
        label: t('portfolioPage.filterPortraits'),
        count: items.filter((i) => i.category === 'candid_portraiture').length,
      },
      {
        id: 'twilight_celebration',
        label: t('portfolioPage.filterCelebration'),
        count: items.filter((i) => i.category === 'twilight_celebration').length,
      },
      {
        id: 'cinematic_reels',
        label: t('portfolioPage.filterCinema'),
        count: items.filter((i) => i.category === 'cinematic_reels').length,
      },
      {
        id: 'analog_stills',
        label: t('portfolioPage.filterAnalog'),
        count: items.filter((i) => i.category === 'analog_stills').length,
      },
    ],
    [items, t]
  );

  const filteredItems = useMemo(() => {
    if (activeTab === 'all') return items;
    return items.filter((item) => item.category === activeTab);
  }, [items, activeTab]);

  return (
    <>
      {/* Editorial Masthead with Filter Tabs */}
      <PageHeader
        title={t('portfolioPage.title')}
        description={t('portfolioPage.lead')}
        align="left"
        maxWidth="5xl"
      >
        <div className="pt-4 border-t border-[var(--color-border)]/50">
          <FilterTabs
            tabs={categories}
            activeTab={activeTab}
            onChange={setActiveTab}
            align="left"
            ariaLabel="Filter portfolio categories"
          />
        </div>
      </PageHeader>

      {/* Grid Display */}
      <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="py-12">
              <EmptyState
                icon={<Camera className="w-6 h-6" />}
                title={t('portfolioPage.empty')}
                description={t('hero.lead')}
                actionLabel={t('hero.ctaInquire')}
                actionHref="/contact"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col justify-between space-y-5 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="space-y-4">
                    <MediaSlot
                      src={item.src}
                      aspectRatio={item.aspectRatio}
                      label={item.location.toUpperCase()}
                      descriptor={item.descriptor}
                    />

                    <div className="space-y-1.5 pt-1">
                      <h2 className="font-display text-xl text-[var(--color-highlight)] leading-snug">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-[11px] font-mono text-[var(--color-text-faint)]">
                    <span>{item.filmStock}</span>
                    <span>{item.location}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom Inquire Banner */}
          <div className="mt-20">
            <CtaBanner
              variant="contained"
              align="between"
              title="Planning Your Wedding Celebration in Odisha?"
              description="Our 3-artist Cuttack crew travels across all 30 districts of Odisha."
              primaryAction={{
                label: t('hero.ctaInquire'),
                href: '/contact',
                showArrow: true,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
