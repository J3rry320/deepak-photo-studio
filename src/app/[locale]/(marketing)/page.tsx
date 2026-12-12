import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorksGallerySection } from '@/components/sections/WorksGallerySection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { RatesPreviewSection } from '@/components/sections/RatesPreviewSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CoverageStorySection } from '@/components/sections/CoverageStorySection';
import { InquirySection } from '@/components/sections/InquirySection';
import { FaqSection } from '@/components/sections/FaqSection';
import { getLocale, getTranslations } from 'next-intl/server';
import { getAllServices } from '@/lib/services';
import { getAllPortfolioItems } from '@/lib/portfolio';
import { getFeaturedTestimonials } from '@/lib/testimonials';
import { faqConfig } from '@/config/faq';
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
  const [t, packages, portfolioItems, testimonials] = await Promise.all([
    getTranslations(),
    getAllServices(locale),
    getAllPortfolioItems(locale),
    getFeaturedTestimonials(locale),
  ]);

  const topFaqs = faqConfig.items.slice(0, 5).map((item) => ({
    question: t(item.questionKey),
    answer: t(item.answerKey),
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

      {/* 1. Hero & Staggered Masonry Showcase (White) */}
      <HeroSection />

      {/* 2. Selected Wedding Works, 4K Highlight Film & Vertical Reels (Red) */}
      <WorksGallerySection items={portfolioItems} />

      {/* 3. Studio Philosophy & Sacred Odia Wedding Craft (Cream) */}
      <PhilosophySection />

      {/* 4. Curated Collections & Transparent Starting Rates (White) */}
      <RatesPreviewSection packages={packages} />

      {/* 5. The Heirloom Journey (Cream) */}
      <ProcessSection />

      {/* 6. Real Couples & Family Voices (Red) */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 7. Odia Ceremonies & Pan-Odisha Coverage Story (White) */}
      <CoverageStorySection packages={packages} />

      {/* 8. Date Availability Intake & Direct WhatsApp (Cream) */}
      <InquirySection />

      {/* 9. Essential Inquiries & Portrait Reel (White) */}
      <FaqSection packages={packages} />
    </>
  );
}
