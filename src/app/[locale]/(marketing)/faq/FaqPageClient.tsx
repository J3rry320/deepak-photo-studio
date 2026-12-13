'use client';

import { useState, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Search, HelpCircle } from 'lucide-react';
import { faqConfig, faqCategories, FaqItem, buildDynamicRateSummary } from '@/config/faq';
import { siteConfig } from '@/config/site';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { FilterTabs, FaqAccordion, CtaBanner } from '@/components/ui';
import { LocalizedPackage } from '@/types/service';

interface FaqPageClientProps {
  initialCategory?: string;
  packages?: LocalizedPackage[];
}

export function FaqPageClient({
  initialCategory = 'all',
  packages = [],
}: FaqPageClientProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const dynamicRateSummary = useMemo(
    () => buildDynamicRateSummary(packages, locale),
    [packages, locale]
  );

  const filterTabs = useMemo(() => {
    const allTab = {
      id: 'all',
      label: 'All Questions',
      count: faqConfig.items.length,
    };

    const categoryTabs = faqCategories.map((cat) => ({
      id: cat.key,
      label: t(cat.titleKey),
      count: faqConfig.items.filter((i) => i.category === cat.key).length,
    }));

    return [allTab, ...categoryTabs];
  }, [t]);

  const filteredItems = useMemo(() => {
    return faqConfig.items.filter((item: FaqItem) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = t(item.questionKey).toLowerCase();
      const rawAnswer =
        item.id === 'faq-1' && dynamicRateSummary
          ? dynamicRateSummary
          : t(item.answerKey);
      const a = rawAnswer.toLowerCase();
      const query = searchQuery.toLowerCase();

      return q.includes(query) || a.includes(query);
    });
  }, [selectedCategory, searchQuery, t, dynamicRateSummary]);

  const accordionItems = useMemo(() => {
    return filteredItems.map((item) => ({
      id: item.id,
      question: t(item.questionKey),
      answer:
        item.id === 'faq-1' && dynamicRateSummary
          ? dynamicRateSummary
          : t(item.answerKey),
    }));
  }, [filteredItems, t, dynamicRateSummary]);

  const whatsappLink = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    'Hello Deepak Photo Films, I have a specific question about wedding photography packages in Odisha.'
  )}`;

  return (
    <div className="space-y-12">
      {/* Search & Category Filter Navigation */}
      <div className="space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-faint)] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('faqPage.searchPlaceholder')}
            className="w-full pl-12 pr-4 py-4 bg-[var(--color-bg-secondary)]/60 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
          />
        </div>

        {/* Reusable Category Filter Tabs */}
        <FilterTabs
          tabs={filterTabs}
          activeTab={selectedCategory}
          onChange={setSelectedCategory}
          align="center"
          ariaLabel="Filter FAQ categories"
        />
      </div>

      {/* Accordion Questions List */}
      <div className="max-w-4xl mx-auto">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center space-y-3 border-y border-[var(--color-border)]">
            <HelpCircle className="w-10 h-10 text-[var(--color-text-faint)] mx-auto" />
            <p className="font-body text-sm text-[var(--color-text-muted)]">
              No matching questions found for &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <FaqAccordion
            items={accordionItems}
            variant="boxed"
            allowMultiple={true}
            defaultOpenIndex={0}
          />
        )}
      </div>

      {/* Reusable Still Have Questions Bottom Banner */}
      <div className="max-w-4xl mx-auto">
        <CtaBanner
          variant="contained"
          align="between"
          title={t('faqPage.stillHaveQuestions')}
          description="Deepak and our collective are always happy to discuss rituals, timings, and packages."
          primaryAction={{
            label: t('faqPage.chatWithUs'),
            href: whatsappLink,
            isExternal: true,
            icon: <WhatsAppIcon className="w-4 h-4 text-[var(--color-bg-primary)]" />,
            showArrow: false,
          }}
          secondaryAction={{
            label: t('hero.ctaInquire'),
            href: '/contact',
            showArrow: true,
          }}
        />
      </div>
    </div>
  );
}
