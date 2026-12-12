'use client';

import { useLocale, useTranslations } from 'next-intl';
import { faqConfig } from '@/config/faq';
import { MediaSlot } from '@/components/MediaSlot';
import { Reveal, FaqAccordion, SectionHeader } from '@/components/ui';
import { landingMediaConfig } from '@/config/landing-media';
import { LocalizedPackage } from '@/types/service';

interface FaqSectionProps {
  packages?: LocalizedPackage[];
}

export function FaqSection({ packages = [] }: FaqSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isOr = locale === 'or';

  const { portrait } = landingMediaConfig.faq;

  const dynamicRateSummary =
    packages.length > 0
      ? isOr
        ? `ଆମର ବର୍ତ୍ତମାନର ପ୍ୟାକେଜ୍‌ଗୁଡ଼ିକ: ${packages
            .map((pkg) => `${pkg.title} (${pkg.formattedStartingPrice} ରୁ ଆରମ୍ଭ)`)
            .join(', ')}। ସବୁ ପ୍ୟାକେଜ୍‌ରେ ଏଡିଟ୍ ହୋଇଥିବା ଫଟୋ, 4K ସିନେମା ଭିଡିଓ ଏବଂ କଟକର ଅଭିଜ୍ଞ ଟିମ୍ ସାମିଲ୍ ଅଛନ୍ତି।`
        : `Our current collections start at: ${packages
            .map((pkg) => `${pkg.title} (${pkg.formattedStartingPrice})`)
            .join(', ')}. Every package includes edited high-resolution photos, 4K cinematic video, and our dedicated Cuttack crew.`
      : null;

  const accordionItems = faqConfig.items.map((item) => ({
    id: item.id,
    question: t(item.questionKey),
    answer: item.id === 'pricing' && dynamicRateSummary ? dynamicRateSummary : t(item.answerKey),
  }));

  return (
    <section
      id="faq"
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Heading, Lead & Vertical 9:16 Portrait Reel */}
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeader
              title={t(faqConfig.sectionTitleKey)}
              description={t(faqConfig.sectionLeadKey)}
              align="left"
            />

            <div className="max-w-xs sm:max-w-sm">
              <MediaSlot
                type={portrait.type}
                src={portrait.src}
                aspectRatio="9/16"
                alt={isOr ? portrait.altOr : portrait.altEn}
                className="max-h-72"
              />
            </div>
          </Reveal>

          {/* Right Column: Animated Editorial Accordion */}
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
