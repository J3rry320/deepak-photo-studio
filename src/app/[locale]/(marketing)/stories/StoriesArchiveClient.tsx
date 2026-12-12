'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { LocalizedStory } from '@/lib/stories';
import { MediaSlot } from '@/components/MediaSlot';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Calendar, MapPin, BookOpen } from 'lucide-react';
import { PageHeader, FilterTabs, CtaBanner, EmptyState } from '@/components/ui';

interface StoriesArchiveClientProps {
  stories: LocalizedStory[];
}

export function StoriesArchiveClient({ stories }: StoriesArchiveClientProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = useMemo(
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
    if (activeTab === 'all') return stories;
    return stories.filter((story) => story.category === activeTab);
  }, [stories, activeTab]);

  return (
    <>
      {/* Masthead with Filter Tabs */}
      <PageHeader
        title={t('stories.archiveTitle')}
        description={t('stories.archiveLead')}
        align="left"
        maxWidth="5xl"
      >
        <div className="pt-4 border-t border-[var(--color-border)]/50">
          <FilterTabs
            tabs={categories}
            activeTab={activeTab}
            onChange={setActiveTab}
            align="left"
            ariaLabel="Filter stories categories"
          />
        </div>
      </PageHeader>

      {/* Main Grid */}
      <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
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
                  className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col justify-between space-y-6 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="space-y-4">
                    <MediaSlot
                      src={story.coverImage}
                      aspectRatio="16/9"
                      label={story.city.toUpperCase()}
                      descriptor={story.category.replace('_', ' ').toUpperCase()}
                    />

                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs font-mono text-[var(--color-text-faint)]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                          <span>{story.weddingDate ? new Date(story.weddingDate).toLocaleDateString() : ''}</span>
                        </span>
                        <span>•</span>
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

                      <h2 className="font-display text-2xl text-[var(--color-highlight)] leading-snug">
                        {story.title}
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

          {/* Bottom Inquire Banner */}
          <div className="mt-20">
            <CtaBanner
              variant="contained"
              align="between"
              title="Have an Auspicious Wedding to Document?"
              description="Connect with Deepak to discuss our candid ritual cinema and fine-art heirloom photography across Odisha."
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
        </div>
      </section>
    </>
  );
}
