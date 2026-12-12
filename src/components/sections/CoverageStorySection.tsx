import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { LocalizedPackage } from '@/types/service';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';

interface CoverageStorySectionProps {
  packages?: LocalizedPackage[];
}

export async function CoverageStorySection({ packages = [] }: CoverageStorySectionProps) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isOr = locale === 'or';

  const packageBySlug = new Map(packages.map((pkg) => [pkg.slug, pkg]));

  const ceremonyStories = [
    {
      num: isOr ? '୦୧' : '01',
      slug: 'bride-side-wedding',
      title: t('coverageStory.ceremony1Title'),
      desc: t('coverageStory.ceremony1Desc'),
    },
    {
      num: isOr ? '୦୨' : '02',
      slug: 'groom-side-wedding',
      title: t('coverageStory.ceremony2Title'),
      desc: t('coverageStory.ceremony2Desc'),
    },
    {
      num: isOr ? '୦୩' : '03',
      slug: 'complete-both-sides-wedding',
      title: t('coverageStory.ceremony3Title'),
      desc: t('coverageStory.ceremony3Desc'),
    },
    {
      num: isOr ? '୦୪' : '04',
      slug: 'pre-wedding-shoot',
      title: t('coverageStory.ceremony4Title'),
      desc: t('coverageStory.ceremony4Desc'),
    },
  ];

  return (
    <section
      id="odisha-weddings"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-14">
        {/* Section Header */}
        <Reveal className="max-w-3xl space-y-3">
          <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
            {t('coverageStory.title')}
          </h2>
          <RoyalRule />
          <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
            {t('coverageStory.lead')}
          </p>
        </Reveal>

        {/* 4 Ceremony Story Cards Linked Dynamically to Live DB Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {ceremonyStories.map((story, idx) => {
            const matchedPkg = packageBySlug.get(story.slug);
            const href = matchedPkg ? `/services/${matchedPkg.slug}` : '/services';

            return (
              <Reveal
                key={story.slug}
                delay={(idx % 2) * 0.08}
                className="group p-6 sm:p-7 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-2xs hover:shadow-xs"
              >
                <div className="space-y-3.5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-3">
                    <span className="font-display text-xl sm:text-2xl text-[var(--color-accent)]">
                      {story.num}
                    </span>
                    {matchedPkg && (
                      <span className="font-body text-xs text-[var(--color-highlight)] font-semibold">
                        {t('rates.startingAt')} {matchedPkg.formattedStartingPrice}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-snug">
                    {story.title}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {story.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-4 border-t border-[var(--color-border)]/70">
                  <span className="font-body text-xs text-[var(--color-text-faint)] truncate">
                    {matchedPkg ? matchedPkg.title : t('coverageStory.ctaPackage')}
                  </span>

                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-[0.16em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold transition-colors shrink-0 pt-2"
                  >
                    <span>{t('coverageStory.ctaPackage')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Pan-Odisha 30-Districts & Secondary Destination Narrative Strip */}
        <Reveal
          delay={0.12}
          className="p-6 sm:p-8 lg:p-10 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10"
        >
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
              <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)] leading-snug">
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
