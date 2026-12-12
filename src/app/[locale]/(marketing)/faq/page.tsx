import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildFaqJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqConfig } from '@/config/faq';
import { FaqPageClient } from './FaqPageClient';
import { Breadcrumbs, PageHeader } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'faq',
    title: t('seo.faqTitle'),
    description: t('seo.faqDescription'),
    ogEyebrow: `${siteConfig.shortName} • FAQ`,
    keywords: [
      'Odia Wedding Photography FAQ',
      'Wedding Photography Cost Cuttack',
      'Bhubaneswar Wedding Cinema Pricing',
      'Wedding Album Delivery Odisha',
      'Outstation Wedding Photographer Odisha',
    ],
  });
}

export default async function FaqPage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.faq') },
  ];

  const allFaqs = faqConfig.items.map((item) => ({
    question: t(item.questionKey),
    answer: t(item.answerKey),
  }));

  const jsonLdData = [
    buildFaqJsonLd(allFaqs),
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.faq'), path: '/faq' },
      ],
      locale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={isOr ? '୧୨ଟି ସାଧାରଣ ପ୍ରଶ୍ନ' : '12 Essential Questions'}
        />

        {/* Hero Masthead */}
        <PageHeader
          title={t('faqPage.title')}
          description={t('faqPage.lead')}
          align="left"
          maxWidth="5xl"
        />

        {/* Interactive FAQ Client Section */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
          <div className="max-w-7xl mx-auto">
            <FaqPageClient />
          </div>
        </section>
      </div>
    </>
  );
}
