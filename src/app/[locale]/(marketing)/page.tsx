import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorksGallerySection } from '@/components/sections/WorksGallerySection';
import { RatesPreviewSection } from '@/components/sections/RatesPreviewSection';
import { TrustAndProcessSection } from '@/components/sections/TrustAndProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { InquirySection } from '@/components/sections/InquirySection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ApiErrorBoundary } from '@/components/ui';
import { getLocale, getTranslations } from 'next-intl/server';
import { getAllServices } from '@/lib/services';
import { getAllWorks } from '@/lib/works';
import { getFeaturedTestimonials } from '@/lib/testimonials';
import { faqConfig, buildDynamicRateSummary } from '@/config/faq';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';
import {
  constructMetadata,
  buildWebSiteJsonLd,
  buildLocalBusinessJsonLd,
  buildFaqJsonLd,
  buildReviewsJsonLd,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);
  const isOr = locale === 'or';

  return constructMetadata({
    locale,
    pathname: '',
    title: t('seo.homeTitle'),
    titleAbsolute: true,
    description: t('seo.homeDescription'),
    ogEyebrow: isOr ? siteConfig.nameOr : siteConfig.tagline,
    ogSubtitle: isOr ? siteConfig.taglineOr : siteConfig.contact.locationSummary,
    keywords: [
      siteConfig.shortName,
      'Odia Wedding Photography',
      'Candid Wedding Photographer Cuttack',
      '4K Wedding Film Bhubaneswar',
      'Pre Wedding Shoot Odisha',
      'Khandua Pata Wedding Alta Photography',
    ],
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const [t, packages, worksItems, testimonials] = await Promise.all([
    getTranslations(),
    getAllServices(locale),
    getAllWorks(locale),
    getFeaturedTestimonials(locale),
  ]);

  const lowestStartingPrice =
    packages.length > 0
      ? [...packages].sort((a, b) => a.startingPrice - b.startingPrice)[0]
          .formattedStartingPrice
      : undefined;

  const dynamicRateSummary = buildDynamicRateSummary(packages, locale);
  const topFaqs = faqConfig.items.slice(0, 5).map((item) => ({
    question: t(item.questionKey),
    answer:
      item.id === 'faq-1' && dynamicRateSummary
        ? dynamicRateSummary
        : t(item.answerKey),
  }));

  const reviewsJsonLd = buildReviewsJsonLd(testimonials, locale);
  const jsonLdData = [
    buildWebSiteJsonLd(locale),
    buildLocalBusinessJsonLd(locale, t('hero.lead'), packages),
    buildFaqJsonLd(topFaqs),
    ...(reviewsJsonLd ? [reviewsJsonLd] : []),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      {/* 1. Hero & Staggered Masonry Showcase + Trust Strip (Ivory) */}
      <HeroSection startingPrice={lowestStartingPrice} />

      {/* 2. Selected Wedding Works Bento (Crimson) */}
      <WorksGallerySection items={worksItems} />

      {/* 3. Curated DB Collections & Transparent Starting Rates (Ivory) */}
      <RatesPreviewSection packages={packages} />

      {/* 4. Studio Craft, 4-Step Booking Journey & 30-District Coverage (Sandalwood) */}
      <TrustAndProcessSection />

      {/* 5. Verified Couple & Family Voices (Crimson) */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 6. Date Availability Intake & Direct WhatsApp (Sandalwood) */}
      <ApiErrorBoundary contactHref="/contact">
        <InquirySection packages={packages} />
      </ApiErrorBoundary>

      {/* 7. Essential Booking Inquiries (Ivory) */}
      <FaqSection packages={packages} />
    </>
  );
}
