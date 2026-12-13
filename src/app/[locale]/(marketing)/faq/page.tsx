import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildFaqJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqConfig, buildDynamicRateSummary } from '@/config/faq';
import { getAllServices } from '@/lib/services';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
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
  const [t, packages] = await Promise.all([
    getTranslations(),
    getAllServices(locale),
  ]);
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.faq') },
  ];

  const dynamicRateSummary = buildDynamicRateSummary(packages, locale);
  const allFaqs = faqConfig.items.map((item) => ({
    question: t(item.questionKey),
    answer:
      item.id === 'faq-1' && dynamicRateSummary
        ? dynamicRateSummary
        : t(item.answerKey),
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

  const whatsappLink = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    'Hello Deepak Photo Films, I have a question about booking wedding photography & 4K films in Odisha.'
  )}`;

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
          eyebrow={isOr ? 'ବୁକିଂ ସହାୟତା' : 'Booking Guide & Clarity'}
          title={t('faqPage.title')}
          description={t('faqPage.lead')}
          mandala="torana"
          actions={
            <>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>{t('hero.ctaExplore')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-bg-primary)]" />
                <span>{t('faqPage.chatWithUs')}</span>
              </a>
            </>
          }
        />

        {/* Interactive FAQ Client Section */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
          <div className="max-w-7xl mx-auto">
            <FaqPageClient packages={packages} />
          </div>
        </section>
      </div>
    </>
  );
}
