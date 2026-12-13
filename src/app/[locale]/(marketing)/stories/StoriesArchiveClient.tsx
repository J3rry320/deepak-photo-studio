'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { LocalizedStory } from '@/lib/stories';
import { LocalizedWorkItem } from '@/lib/works';
import { MediaSlot } from '@/components/MediaSlot';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Calendar, MapPin, BookOpen, Camera } from 'lucide-react';
import { PageHeader, FilterTabs, CtaBanner, EmptyState, SectionHeader } from '@/components/ui';

interface StoriesArchiveClientProps {
  stories: LocalizedStory[];
  works?: LocalizedWorkItem[];
}

export function StoriesArchiveClient({
  stories,
  works = [],
}: StoriesArchiveClientProps) {
  const t = useTranslations();
  const [activeStoryTab, setActiveStoryTab] = useState<string>('all');
  const [activeWorkTab, setActiveWorkTab] = useState<string>('all');

  const storyCategories = useMemo(
    () => [
      { id: 'all', label: t('stories.filterAll'), count: stories.length },
      {
        id: 'real_wedding',
        label: t('stories.filterRealWedding'),
        count: stories.filter((s) => s.category === 'real_wedding').length,
      },
      {
        id: 'editorial',
        label: t('stories.filterEditorial'),
        count: stories.filter((s) => s.category === 'editorial').length,
      },
      {
        id: 'traditions_guide',
        label: t('stories.filterTraditions'),
        count: stories.filter((s) => s.category === 'traditions_guide').length,
      },
      {
        id: 'film_journal',
        label: t('stories.filterJournal'),
        count: stories.filter((s) => s.category === 'film_journal').length,
      },
    ],
    [stories, t]
  );

  const filteredStories = useMemo(() => {
    if (activeStoryTab === 'all') return stories;
    return stories.filter((story) => story.category === activeStoryTab);
  }, [stories, activeStoryTab]);

  const workCategories = useMemo(
    () => [
      { id: 'all', label: t('stories.workFilterAll'), count: works.length },
      {
        id: 'mandap_rituals',
        label: t('stories.workFilterCeremony'),
        count: works.filter((i) => i.category === 'mandap_rituals').length,
      },
      {
        id: 'candid_portraiture',
        label: t('stories.workFilterPortraits'),
        count: works.filter((i) => i.category === 'candid_portraiture').length,
      },
      {
        id: 'twilight_celebration',
        label: t('stories.workFilterCelebration'),
        count: works.filter((i) => i.category === 'twilight_celebration').length,
      },
      {
        id: 'cinematic_reels',
        label: t('stories.workFilterCinema'),
        count: works.filter((i) => i.category === 'cinematic_reels').length,
      },
      {
        id: 'analog_stills',
        label: t('stories.workFilterAnalog'),
        count: works.filter((i) => i.category === 'analog_stills').length,
      },
    ],
    [works, t]
  );

  const filteredWorks = useMemo(() => {
    if (activeWorkTab === 'all') return works;
    return works.filter((item) => item.category === activeWorkTab);
  }, [works, activeWorkTab]);

  return (
    <>
      {/* Editorial Masthead with Story Filter Tabs */}
      <PageHeader
        title={t('stories.archiveTitle')}
        description={t('stories.archiveLead')}
        mandala="chakra"
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
            >
              <span>{t('hero.ctaExplore')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] text-[var(--color-highlight)] transition-colors"
            >
              <span>{t('hero.ctaInquire')}</span>
            </Link>
          </>
        }
      >
        <div>
          <FilterTabs
            tabs={storyCategories}
            activeTab={activeStoryTab}
            onChange={setActiveStoryTab}
            align="left"
            ariaLabel="Filter stories categories"
          />
        </div>
      </PageHeader>

      {/* Main Real Wedding Stories & Guides Grid */}
      <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto">
          {filteredStories.length === 0 ? (
            <div className="py-12">
              <EmptyState
                icon={<BookOpen className="w-6 h-6" />}
                title={t('stories.empty')}
                description={t('stories.inquireLead')}
                actionLabel={t('hero.ctaInquire')}
                actionHref="/contact"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStories.map((story) => (
                <article
                  key={story.slug}
                  className="group p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col justify-between space-y-6 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="space-y-4">
                    <Link href={`/stories/${story.slug}`} className="block">
                      <MediaSlot
                        src={story.coverImage}
                        aspectRatio="16/9"
                        label={story.city.toUpperCase()}
                        descriptor={story.category.replace('_', ' ').toUpperCase()}
                        alt={story.title}
                      />
                    </Link>

                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs font-mono text-[var(--color-text-faint)]">
                        {story.weddingDate && (
                          <>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                              <span>{new Date(story.weddingDate).toLocaleDateString()}</span>
                            </span>
                            <span>•</span>
                          </>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                          <span>{story.city}</span>
                        </span>
                      </div>

                      {story.coupleNames && (
                        <p className="text-xs uppercase tracking-wider text-[var(--color-accent)] font-semibold">
                          {story.coupleNames}
                        </p>
                      )}

                      <h2 className="font-display text-2xl text-[var(--color-highlight)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                        <Link href={`/stories/${story.slug}`}>{story.title}</Link>
                      </h2>

                      <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-3">
                        {story.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border)]">
                    <Link
                      href={`/stories/${story.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold transition-colors"
                    >
                      <span>{t('stories.readStory')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Integrated Visual Archive & 35mm Film Stills (Curated from Config) */}
      {works.length > 0 && (
        <section
          id="visual-archive"
          className="px-6 sm:px-10 lg:px-12 py-16 sm:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-warm-parchment)]"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeader
                title={t('stories.visualArchiveTitle')}
                description={t('stories.visualArchiveLead')}
                align="left"
              />
            </div>

            <div className="pt-2 border-t border-[var(--color-border)]/50">
              <FilterTabs
                tabs={workCategories}
                activeTab={activeWorkTab}
                onChange={setActiveWorkTab}
                align="left"
                ariaLabel="Filter visual archive categories"
              />
            </div>

            {filteredWorks.length === 0 ? (
              <EmptyState
                icon={<Camera className="w-6 h-6" />}
                title={t('stories.empty')}
                description={t('hero.lead')}
                actionLabel={t('hero.ctaInquire')}
                actionHref="/contact"
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredWorks.map((item) => (
                  <article
                    key={item.id}
                    className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex flex-col justify-between space-y-5 hover:border-[var(--color-accent)] transition-colors"
                  >
                    <div className="space-y-4">
                      <MediaSlot
                        type={item.mediaType}
                        src={item.src}
                        poster={item.poster}
                        objectPosition={item.objectPosition}
                        aspectRatio={item.aspectRatio}
                        label={item.location.toUpperCase()}
                        descriptor={item.descriptor}
                        alt={`${item.title} — ${item.location}`}
                      />

                      <div className="space-y-1.5 pt-1">
                        <h3 className="font-display text-xl text-[var(--color-highlight)] leading-snug">
                          {item.title}
                        </h3>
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
          </div>
        </section>
      )}

      {/* Bottom Inquire Banner */}
      <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 bg-[var(--color-bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <CtaBanner
            variant="contained"
            align="between"
            title={t('stories.inquireAboutWedding')}
            description={t('stories.inquireLead')}
            primaryAction={{
              label: t('hero.ctaInquire'),
              href: '/contact',
              showArrow: true,
            }}
            secondaryAction={{
              label: t('nav.investment'),
              href: '/services',
              showArrow: false,
            }}
          />
        </div>
      </section>
    </>
  );
}
