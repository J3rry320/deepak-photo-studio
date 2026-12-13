import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CalendarCheck,
  MessageSquare,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { siteConfig } from '@/config/site';
import { getAllServices } from '@/lib/services';
import { constructMetadata, buildLocalBusinessJsonLd, buildBreadcrumbJsonLd, getCanonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { InquirySection } from '@/components/sections/InquirySection';
import { CopyContactButton } from '@/components/sections/CopyContactButton';
import { Breadcrumbs, PageHeader, SectionHeader, ApiErrorBoundary } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'contact',
    title: t('seo.contactTitle'),
    description: t('seo.contactDescription'),
    ogEyebrow: `${siteConfig.shortName} • Bookings`,
    keywords: [
      `Contact ${siteConfig.shortName} ${siteConfig.locations.headquarters.addressLocality}`,
      'Hire Odia Wedding Photographer',
      'Book Wedding Cinema Odisha',
      'Wedding Photography Inquiries Cuttack Bhubaneswar',
    ],
  });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const [t, packages] = await Promise.all([
    getTranslations(),
    getAllServices(locale),
  ]);
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.contact') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: t('contactPage.title'),
      description: t('contactPage.lead'),
      url: getCanonicalUrl(locale, 'contact'),
      mainEntity: { '@id': `${siteConfig.url}/#organization` },
    },
    buildLocalBusinessJsonLd(locale, t('contactPage.lead')),
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.contact'), path: '/contact' },
      ],
      locale
    ),
  ];

  const phoneLink = `tel:${siteConfig.contact.phoneRaw}`;
  const whatsappLink = `${siteConfig.socials.whatsapp}?text=${encodeURIComponent(
    `Hello ${siteConfig.shortName}, I would like to inquire about date availability and packages for an upcoming wedding in Odisha.`
  )}`;

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs items={breadcrumbs} rightBadge={t('contactPage.badge')} />

        {/* Hero Masthead */}
        <PageHeader
          eyebrow={t('contactPage.badge')}
          title={t('contactPage.title')}
          description={t('contactPage.lead')}
          mandala="padma"
          actions={
            <>
              <a
                href="#inquire"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.18em] transition-colors shadow-xs"
              >
                <span>{isOr ? 'ତାରିଖ ପ୍ରଶ୍ନାବଳୀ ଆରମ୍ଭ କରନ୍ତୁ' : 'Start Date Questionnaire'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-accent)] hover:bg-[var(--color-accent)] bg-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-bg-primary)]" />
                <span>{t('contactPage.whatsappInstant')}</span>
              </a>
            </>
          }
        />

        {/* 4 Direct Studio Communication Cards */}
        <section className="px-6 sm:px-10 lg:px-12 py-12 sm:py-14 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
          <h2 className="sr-only">{t('contactPage.directChannelsTitle')}</h2>
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Phone */}
            <div className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/45 hover:border-[var(--color-accent)] transition-colors flex flex-col justify-between space-y-4 group">
              <a href={phoneLink} className="space-y-2 block">
                <div className="w-10 h-10 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] group-hover:text-[var(--color-highlight)] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base text-[var(--color-highlight)]">
                  {t('contactPage.phoneLabel')}
                </h3>
                <p className="font-body text-sm font-semibold text-[var(--color-accent)]">
                  {siteConfig.contact.phone}
                </p>
              </a>
              <div className="pt-2 border-t border-[var(--color-border)]/60 flex items-center justify-between gap-2">
                <span className="text-[11px] font-body uppercase tracking-wider text-[var(--color-text-faint)]">
                  {t('contactPage.directCallHint')}
                </span>
                <CopyContactButton
                  value={siteConfig.contact.phone}
                  label={isOr ? 'କପି' : 'Copy'}
                  copiedLabel={isOr ? 'କପି ହେଲା!' : 'Copied!'}
                />
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/45 hover:border-[var(--color-accent)] transition-colors flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] group-hover:text-[var(--color-highlight)] transition-colors">
                  <WhatsAppIcon className="w-4 h-4 text-[var(--color-accent)]" />
                </div>
                <h3 className="font-display text-base text-[var(--color-highlight)]">
                  {t('contactPage.whatsappLabel')}
                </h3>
                <p className="font-body text-sm font-semibold text-[var(--color-accent)]">
                  {t('contactPage.whatsappInstant')}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--color-border)]/60 flex items-center justify-between gap-2">
                <span className="text-[11px] font-body uppercase tracking-wider text-[var(--color-text-faint)]">
                  {t('contactPage.whatsappHint')}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              </div>
            </a>

            {/* Email */}
            <div className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/45 hover:border-[var(--color-accent)] transition-colors flex flex-col justify-between space-y-4 group">
              <a href={`mailto:${siteConfig.contact.email}`} className="space-y-2 block">
                <div className="w-10 h-10 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] group-hover:text-[var(--color-highlight)] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base text-[var(--color-highlight)]">
                  {t('contactPage.emailLabel')}
                </h3>
                <p className="font-body text-sm font-semibold text-[var(--color-accent)] break-all">
                  {siteConfig.contact.email}
                </p>
              </a>
              <div className="pt-2 border-t border-[var(--color-border)]/60 flex items-center justify-between gap-2">
                <span className="text-[11px] font-body uppercase tracking-wider text-[var(--color-text-faint)]">
                  {t('contactPage.emailHint')}
                </span>
                <CopyContactButton
                  value={siteConfig.contact.email}
                  label={isOr ? 'କପି' : 'Copy'}
                  copiedLabel={isOr ? 'କପି ହେଲା!' : 'Copied!'}
                />
              </div>
            </div>

            {/* Studio Hours */}
            <div className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/45 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)]">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base text-[var(--color-highlight)]">
                  {t('contactPage.timingsLabel')}
                </h3>
                <p className="font-body text-xs text-[var(--color-text-muted)]">
                  {siteConfig.contact.officeHours}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--color-border)]/60">
                <span className="text-[11px] font-body uppercase tracking-wider text-[var(--color-text-faint)]">
                  {t('contactPage.timingsHint')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Primary Interactive Inquiry Section */}
        <ApiErrorBoundary contactHref={whatsappLink}>
          <InquirySection id="inquire" packages={packages} />
        </ApiErrorBoundary>

        {/* Studio Physical Locations */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-24 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
          <div className="max-w-7xl mx-auto space-y-12">
            <SectionHeader
              title={t('contactPage.locationsSectionTitle')}
              description={t('contactPage.locationsSectionLead')}
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Cuttack Flagship Studio */}
              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>{t('contactPage.cuttackSectionTag')}</span>
                </div>
                <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                  {t('contactPage.cuttackSectionTitle')}
                </h3>
                <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {siteConfig.locations.headquarters.streetAddress},{' '}
                  {siteConfig.locations.headquarters.addressLocality},{' '}
                  {siteConfig.locations.headquarters.addressRegion} —{' '}
                  {siteConfig.locations.headquarters.postalCode}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-body text-[var(--color-text-faint)]">
                  <span>{t('contactPage.cuttackSectionNote')}</span>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${siteConfig.locations.headquarters.streetAddress}, ${siteConfig.locations.headquarters.addressLocality}, Odisha`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold uppercase tracking-wider text-[11px] shrink-0"
                  >
                    <span>{isOr ? 'ମ୍ୟାପ୍ ଦେଖନ୍ତୁ' : 'Directions'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Bhubaneswar Consultation Point */}
              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>{t('contactPage.bbsrSectionTag')}</span>
                </div>
                <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                  {t('contactPage.bbsrSectionTitle')}
                </h3>
                <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {siteConfig.locations.bhubaneswarPoint.streetAddress},{' '}
                  {siteConfig.locations.bhubaneswarPoint.addressLocality},{' '}
                  {siteConfig.locations.bhubaneswarPoint.addressRegion} —{' '}
                  {siteConfig.locations.bhubaneswarPoint.postalCode}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-body text-[var(--color-text-faint)]">
                  <span>{t('contactPage.bbsrSectionNote')}</span>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${siteConfig.locations.bhubaneswarPoint.streetAddress}, ${siteConfig.locations.bhubaneswarPoint.addressLocality}, Odisha`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:text-[var(--color-highlight)] font-semibold uppercase tracking-wider text-[11px] shrink-0"
                  >
                    <span>{isOr ? 'ମ୍ୟାପ୍ ଦେଖନ୍ତୁ' : 'Directions'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Steps: What Happens After You Inquire */}
        <section className="px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-t border-[var(--color-border)] bg-[var(--color-bg-warm-linen)]">
          <div className="max-w-7xl mx-auto space-y-12">
            <SectionHeader
              title={t('contactPage.processStepsTitle')}
              align="center"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-4">
                <div className="w-10 h-10 rounded-sm bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('contactPage.step1Title')}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {t('contactPage.step1Desc')}
                </p>
              </div>

              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-4">
                <div className="w-10 h-10 rounded-sm bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('contactPage.step2Title')}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {t('contactPage.step2Desc')}
                </p>
              </div>

              <div className="p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-4">
                <div className="w-10 h-10 rounded-sm bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-[var(--color-highlight)]">
                  {t('contactPage.step3Title')}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {t('contactPage.step3Desc')}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
