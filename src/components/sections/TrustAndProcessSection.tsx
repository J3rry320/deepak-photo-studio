import { getTranslations } from 'next-intl/server';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import {
  ArchivalAlbumIcon,
  AudioVowsIcon,
  StudioTrioIcon,
} from '@/components/WeddingIcons';
import { ProcessStepsGrid } from './ProcessSection';

export async function TrustAndProcessSection() {
  const t = await getTranslations();

  const pillars = [
    {
      id: 'pillar-1',
      icon: StudioTrioIcon,
      title: t('philosophy.pillar1Title'),
      desc: t('philosophy.pillar1Desc'),
    },
    {
      id: 'pillar-2',
      icon: AudioVowsIcon,
      title: t('philosophy.pillar2Title'),
      desc: t('philosophy.pillar2Desc'),
    },
    {
      id: 'pillar-3',
      icon: ArchivalAlbumIcon,
      title: t('philosophy.pillar3Title'),
      desc: t('philosophy.pillar3Desc'),
    },
  ];

  return (
    <section
      id="about"
      className="relative px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] transition-colors duration-300"
    >
      <span id="philosophy" className="sr-only" aria-hidden="true" />
      <span id="odisha-weddings" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14">
        {/* Part 1: Why Families Trust Us + Founder Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-3">
            <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
              {t('philosophy.title')}
            </h2>
            <RoyalRule />
            <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1 max-w-xl">
              {t('philosophy.lead')}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 border-l-3 border-[var(--color-highlight)] pl-5 sm:pl-6 py-1 space-y-2.5">
            <blockquote className="font-display text-lg sm:text-xl lg:text-2xl text-[var(--color-highlight)] leading-relaxed">
              {t('philosophy.quote')}
            </blockquote>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
              {t('philosophy.author')}
            </p>
          </Reveal>
        </div>

        {/* 3 Craft Pillars (Clean SVG Icons, Zero Empty Media Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.id}
                delay={idx * 0.06}
                className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-2xs flex flex-col justify-between space-y-4 transition-all duration-300 hover:border-[var(--color-accent)] hover:shadow-xs"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl text-[var(--color-highlight)] leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {pillar.desc}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Part 2: 4-Step Booking Timeline */}
        <div className="pt-10 border-t border-[var(--color-border)] space-y-8 sm:space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl text-[var(--color-highlight)] leading-tight">
              {t('process.title')}
            </h2>
            <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
              {t('process.lead')}
            </p>
          </Reveal>

          <ProcessStepsGrid />
        </div>

        {/* Compact Pan-Odisha 30-Districts Coverage Strip */}
        <Reveal
          delay={0.08}
          className="p-6 sm:p-7 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
              <h3 className="font-display text-lg sm:text-2xl text-[var(--color-highlight)] leading-snug">
                {t('coverageStory.districtsHeading')}
              </h3>
            </div>
            <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed pl-7">
              {t('coverageStory.districtsBody')}
            </p>
          </div>

          <Link
            href="#inquire"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shrink-0 shadow-xs"
          >
            <span>{t('coverageStory.districtsCta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
