'use client';

import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { faqConfig, buildDynamicRateSummary } from '@/config/faq';
import { Reveal, FaqAccordion, SectionHeader } from '@/components/ui';
import { LocalizedPackage } from '@/types/service';

interface FaqSectionProps {
  packages?: LocalizedPackage[];
}

export function FaqSection({ packages = [] }: FaqSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isOr = locale === 'or';

  const dynamicRateSummary = buildDynamicRateSummary(packages, locale);

  const accordionItems = faqConfig.items.slice(0, 5).map((item) => ({
    id: item.id,
    question: t(item.questionKey),
    answer:
      item.id === 'faq-1' && dynamicRateSummary
        ? dynamicRateSummary
        : t(item.answerKey),
  }));

  return (
    <section
      id="faq"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Heading, Lead & Full FAQ Link (Zero Empty Reel Box) */}
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeader
              title={t(faqConfig.sectionTitleKey)}
              description={t(faqConfig.sectionLeadKey)}
              align="left"
            />

            <Link
              href="/faq"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-xs font-body uppercase tracking-[0.16em] text-[var(--color-highlight)] hover:text-[var(--color-accent)] font-semibold transition-colors"
            >
              <span>
                {isOr
                  ? `ସମସ୍ତ ${faqConfig.items.length}ଟି ପ୍ରଶ୍ନ ଦେଖନ୍ତୁ`
                  : `View All ${faqConfig.items.length} Questions`}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {/* Right Column: Top 5 Essential Booking FAQs */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <FaqAccordion
              items={accordionItems}
              variant="minimal"
              defaultOpenIndex={0}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
