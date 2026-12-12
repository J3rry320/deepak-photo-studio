export type FaqCategory = 'pricing' | 'coverage' | 'delivery' | 'booking';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  questionKey: string;
  answerKey: string;
}

export const faqCategories: { key: FaqCategory; titleKey: string; descKey: string }[] = [
  {
    key: 'pricing',
    titleKey: 'faqPage.categories.pricing.title',
    descKey: 'faqPage.categories.pricing.desc',
  },
  {
    key: 'coverage',
    titleKey: 'faqPage.categories.coverage.title',
    descKey: 'faqPage.categories.coverage.desc',
  },
  {
    key: 'delivery',
    titleKey: 'faqPage.categories.delivery.title',
    descKey: 'faqPage.categories.delivery.desc',
  },
  {
    key: 'booking',
    titleKey: 'faqPage.categories.booking.title',
    descKey: 'faqPage.categories.booking.desc',
  },
];

export const faqConfig: {
  sectionTitleKey: string;
  sectionLeadKey: string;
  items: FaqItem[];
} = {
  sectionTitleKey: 'faq.title',
  sectionLeadKey: 'faq.lead',
  items: [
    // Top 5 essential (displayed on homepage)
    {
      id: 'faq-1',
      category: 'pricing',
      questionKey: 'faq.q1',
      answerKey: 'faq.a1',
    },
    {
      id: 'faq-2',
      category: 'coverage',
      questionKey: 'faq.q2',
      answerKey: 'faq.a2',
    },
    {
      id: 'faq-3',
      category: 'coverage',
      questionKey: 'faq.q3',
      answerKey: 'faq.a3',
    },
    {
      id: 'faq-4',
      category: 'delivery',
      questionKey: 'faq.q4',
      answerKey: 'faq.a4',
    },
    {
      id: 'faq-5',
      category: 'pricing',
      questionKey: 'faq.q5',
      answerKey: 'faq.a5',
    },
    // Extended questions (displayed on /faq page)
    {
      id: 'faq-6',
      category: 'booking',
      questionKey: 'faq.q6',
      answerKey: 'faq.a6',
    },
    {
      id: 'faq-7',
      category: 'coverage',
      questionKey: 'faq.q7',
      answerKey: 'faq.a7',
    },
    {
      id: 'faq-8',
      category: 'delivery',
      questionKey: 'faq.q8',
      answerKey: 'faq.a8',
    },
    {
      id: 'faq-9',
      category: 'pricing',
      questionKey: 'faq.q9',
      answerKey: 'faq.a9',
    },
    {
      id: 'faq-10',
      category: 'booking',
      questionKey: 'faq.q10',
      answerKey: 'faq.a10',
    },
    {
      id: 'faq-11',
      category: 'coverage',
      questionKey: 'faq.q11',
      answerKey: 'faq.a11',
    },
    {
      id: 'faq-12',
      category: 'delivery',
      questionKey: 'faq.q12',
      answerKey: 'faq.a12',
    },
  ],
};
