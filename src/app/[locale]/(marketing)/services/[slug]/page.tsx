import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getServiceBySlug, getAllServices } from '@/lib/services';
import { navigationConfig } from '@/config/navigation';
import { Clock, Users, Package, Sparkles, BookOpen, Truck, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildServiceJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, stripBrandSuffix } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs, PageHeader, SectionHeader, CheckList, CtaBanner } from '@/components/ui';

interface ServiceDetailPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const allParams: Array<{ locale: string; slug: string }> = [];

  for (const locale of routing.locales) {
    const services = await getAllServices(locale);
    for (const service of services) {
      allParams.push({
        locale,
        slug: service.slug,
      });
    }
  }

  if (allParams.length === 0) {
    return routing.locales.map((locale) => ({ locale, slug: 'complete-wedding' }));
  }

  return allParams;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(locale, slug);

  if (!service) {
    return constructMetadata({
      locale,
      pathname: `services/${slug}`,
      title: 'Service Not Found',
      description: 'Requested wedding photography collection could not be found.',
      noIndex: true,
    });
  }

  const rawTitle = service.seo?.metaTitle || service.title;
  const customImage =
    service.media?.src && !service.media.src.endsWith('Landing.png')
      ? service.media.src
      : undefined;

  return constructMetadata({
    locale,
    pathname: `services/${slug}`,
    title: stripBrandSuffix(rawTitle),
    description: service.seo?.metaDescription || service.tagline,
    keywords: service.seo?.keywords,
    image: customImage,
    ogEyebrow: `${siteConfig.shortName} • ${service.category}`,
    ogSubtitle: `${service.formattedStartingPrice} • ${service.duration}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(locale, slug);
  const activeLocale = await getLocale();

  if (!service) {
    notFound();
  }

  const isOdia = activeLocale === 'or';

  const breadcrumbs = [
    { label: isOdia ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: isOdia ? 'ସମସ୍ତ ପ୍ୟାକେଜ୍' : 'All Packages', href: '/services' },
    { label: service.title },
  ];

  const jsonLdData: Record<string, unknown>[] = [
    buildServiceJsonLd(service, locale),
    buildBreadcrumbJsonLd(
      [
        { name: isOdia ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: isOdia ? 'ସମସ୍ତ ପ୍ୟାକେଜ୍' : 'All Packages', path: '/services' },
        { name: service.title, path: `/services/${service.slug}` },
      ],
      locale
    ),
  ];

  if (service.faqs && service.faqs.length > 0) {
    jsonLdData.push(
      buildFaqJsonLd(
        service.faqs.map((f) => ({
          question: f.question,
          answer: f.answer,
        }))
      )
    );
  }

  const phoneRaw = navigationConfig.contact.whatsapp.replace(/\D/g, '');
  const waPreFill = encodeURIComponent(
    `Hello ${siteConfig.shortName}, I am interested in inquiring for the "${service.title}" (${service.formattedStartingPrice}) for my upcoming event.`
  );
  const whatsappUrl = `https://wa.me/${phoneRaw}?text=${waPreFill}`;

  return (
    <>
      <JsonLd data={jsonLdData} />

      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Editorial Breadcrumbs */}
        <Breadcrumbs items={breadcrumbs} rightBadge={service.category} />

        {/* Hero Masthead Section */}
        <PageHeader
          title={service.title}
          description={service.tagline}
          align="left"
          maxWidth="5xl"
        >
          {/* Starting Price & Direct Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[var(--color-border)]">
            <div>
              <span className="block text-[11px] font-body uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                {isOdia ? 'ଆରମ୍ଭ ମୂଲ୍ୟ' : 'Starting Price'}
              </span>
              <span className="font-display text-3xl sm:text-4xl text-[var(--color-highlight)]">
                {service.formattedStartingPrice}
              </span>
              <span className="block text-xs font-body text-[var(--color-text-muted)] mt-1">
                {service.startingPriceNote}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <a
                href="#tiers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.2em] transition-colors shadow-xs"
              >
                <span>{isOdia ? 'ପ୍ୟାକେଜ୍ ଦେଖନ୍ତୁ' : 'Explore Tiers'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg-primary)] text-[var(--color-highlight)] text-xs font-body uppercase tracking-[0.2em] transition-colors group"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-bg-primary)]" />
                <span>{isOdia ? 'ହ୍ୱାଟ୍ସଆପ୍ ପଚାରନ୍ତୁ' : 'WhatsApp Inquiry'}</span>
              </a>
            </div>
          </div>
        </PageHeader>

        {/* 3-Box Fast Specs: Duration, Team, Deliverables */}
        <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)]">
            <div className="space-y-2 pt-4 md:pt-0">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                <Clock className="w-4 h-4" />
                <span>{isOdia ? 'ସମୟସୀମା' : 'Coverage Duration'}</span>
              </div>
              <p className="font-display text-lg text-[var(--color-highlight)]">
                {service.duration}
              </p>
            </div>

            <div className="space-y-2 pt-4 md:pt-0 md:pl-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                <Users className="w-4 h-4" />
                <span>{isOdia ? 'କଟକ କ୍ରୁ' : 'Cuttack Team Crew'}</span>
              </div>
              <p className="font-display text-lg text-[var(--color-highlight)]">
                {service.teamCrew}
              </p>
            </div>

            <div className="space-y-2 pt-4 md:pt-0 md:pl-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                <Package className="w-4 h-4" />
                <span>{isOdia ? 'ପ୍ରିଣ୍ଟ୍ ଓ ଆଲବମ୍' : 'Physical Delivery'}</span>
              </div>
              <p className="font-display text-lg text-[var(--color-highlight)]">
                {isOdia ? 'ହସ୍ତନିର୍ମିତ ଆଲବମ୍ ଓ ଘରେ ବିତରଣ' : 'Fine-Art Flushmount Album & Doorstep Delivery'}
              </p>
            </div>
          </div>
        </section>

        {/* Tiered Packages & Upsells Section */}
        <section id="tiers" className="px-6 sm:px-10 lg:px-12 py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/20">
          <div className="max-w-7xl mx-auto space-y-12">
            <SectionHeader
              title={isOdia ? 'ପ୍ୟାକେଜ୍ ବିକଳ୍ପ ଓ ଅପଗ୍ରେଡ୍' : 'Curated Package Tiers & Upgrades'}
              description={
                isOdia
                  ? 'ଏହି ସେବାର ଆରମ୍ଭ ବେସ୍ ପ୍ୟାକେଜ୍ ଠାରୁ ଆରମ୍ଭ କରି ସମ୍ପୂର୍ଣ୍ଣ ଆଲବମ୍ ଓ ଡ୍ରୋନ୍ ସେବା ବିଶିଷ୍ଟ ଉଚ୍ଚ ପ୍ୟାକେଜ୍ ଚୟନ କରନ୍ତୁ।'
                  : 'Choose between our base essential coverage or upgrade to our full cinema, drone, and handcrafted leather album packages.'
              }
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {service.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-8 border flex flex-col justify-between ${
                    tier.isPopular
                      ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] relative shadow-md'
                      : 'border-[var(--color-border)] bg-[var(--color-bg-primary)]'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      {tier.isPopular && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-body uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                          <Sparkles className="w-3 h-3" />
                          <span>{isOdia ? 'ସର୍ବାଧିକ ପସନ୍ଦ' : 'Most Popular Choice'}</span>
                        </span>
                      )}
                      <h3 className="font-display text-2xl text-[var(--color-highlight)]">
                        {tier.name}
                      </h3>
                      <p className="text-xs font-body text-[var(--color-text-muted)]">
                        {tier.tagline}
                      </p>
                    </div>

                    <div className="py-4 border-y border-[var(--color-border)]">
                      <span className="font-display text-3xl text-[var(--color-highlight)]">
                        {tier.priceDisplay}
                      </span>
                    </div>

                    <CheckList items={tier.deliverables} columns={1} />
                  </div>

                  <div className="pt-8">
                    <a
                      href="#book"
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-body uppercase tracking-[0.2em] transition-colors ${
                        tier.isPopular
                          ? 'bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-semibold hover:bg-[var(--color-accent-hover)] shadow-xs'
                          : 'border border-[var(--color-border)] text-[var(--color-highlight)] hover:border-[var(--color-accent)]'
                      }`}
                    >
                      <span>{isOdia ? 'ଏହି ପ୍ୟାକେଜ୍ ବୁକ୍ କରନ୍ତୁ' : 'Select This Tier'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Print, Album & Doorstep Delivery Guarantee Section */}
        <section className="px-6 sm:px-10 lg:px-12 py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  <Truck className="w-4 h-4" />
                  <span>{isOdia ? 'ପ୍ରିଣ୍ଟ୍ ଓ ଡେଲିଭରି ସହାୟତା' : 'Physical Delivery Support'}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--color-highlight)]">
                  {service.printAndDeliverySupport.title}
                </h2>
                <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {service.printAndDeliverySupport.description}
                </p>
              </div>

              <div className="md:col-span-7 p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-body uppercase tracking-[0.2em] text-[var(--color-highlight)] font-semibold">
                  <BookOpen className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>{isOdia ? 'ହସ୍ତନିର୍ମିତ ଆଲବମ୍ ବୈଶିଷ୍ଟ୍ୟ' : 'Handcrafted Album Specifications'}</span>
                </div>
                <CheckList items={service.printAndDeliverySupport.items} columns={1} />
              </div>
            </div>
          </div>
        </section>

        {/* Ceremonies & Rituals Covered */}
        <section className="px-6 sm:px-10 lg:px-12 py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/30">
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              title={isOdia ? 'ଅନ୍ତର୍ଭୁକ୍ତ ରୀତିନୀତି ଓ କାର୍ଯ୍ୟକ୍ରମ' : 'Rituals & Key Moments Documented'}
              description={
                isOdia
                  ? 'ଆମେ ପ୍ରତ୍ୟେକ ପବିତ୍ର ବିଧିବିଧାନକୁ ସମ୍ମାନର ସହ ନୀରବରେ ଚିତ୍ରାୟନ କରିଥାଉ।'
                  : 'Every sacred vow, unscripted glance, and family ritual is preserved with documentary reverence.'
              }
              align="left"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {service.ritualsCovered.map((ritual, idx) => (
                <div
                  key={idx}
                  className="p-5 border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-start gap-3"
                >
                  <span className="font-display text-lg text-[var(--color-accent)] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="font-body text-xs sm:text-sm text-[var(--color-highlight)] leading-snug">
                    {ritual}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-Ons Section */}
        {service.addOns.length > 0 && (
          <section className="px-6 sm:px-10 lg:px-12 py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
            <div className="max-w-5xl mx-auto space-y-10">
              <SectionHeader
                title={isOdia ? 'ଇଚ୍ଛାଧୀନ କଷ୍ଟମ୍ ଆଡ୍-ଅନ୍ସ' : 'Bespoke Upgrades & Add-Ons'}
                description={
                  isOdia
                    ? 'ଆପଣଙ୍କ ଆବଶ୍ୟକତା ଅନୁଯାୟୀ ଏହି ସେବାଗୁଡ଼ିକୁ ଯୋଡ଼ିପାରିବେ।'
                    : 'Tailor your package with aerial drone cinematography, vintage film rolls, or extra parent albums.'
                }
                align="left"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {service.addOns.map((addon) => (
                  <div
                    key={addon.name}
                    className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-border)] pb-2.5">
                        <h3 className="font-display text-lg text-[var(--color-highlight)] leading-snug">
                          {addon.name}
                        </h3>
                        <span className="font-body font-bold text-sm text-[var(--color-accent)] whitespace-nowrap tracking-wide">
                          {addon.price}
                        </span>
                      </div>
                      <p className="text-xs font-body text-[var(--color-text-muted)] leading-relaxed">
                        {addon.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Booking Intake CTA Banner */}
        <div id="book">
          <CtaBanner
            variant="section"
            align="center"
            title={isOdia ? `ବୁକ୍ କରନ୍ତୁ: ${service.title}` : `Inquire for ${service.title}`}
            description={
              isOdia
                ? 'କଟକରୁ ଆମ ଟିମ୍ ଓଡ଼ିଶାର ଯେକୌଣସି ସ୍ଥାନକୁ ଯାତ୍ରା କରିଥାନ୍ତି। ଆପଣଙ୍କ ତାରିଖ ଜଣାନ୍ତୁ।'
                : 'Our 3-artist Cuttack team accepts a limited number of weddings per season. Contact us to reserve your dates.'
            }
            primaryAction={{
              label: isOdia ? 'ହ୍ୱାଟ୍ସଆପ୍‌ରେ ତୁରନ୍ତ କଥା ହୁଅନ୍ତୁ' : 'Instant WhatsApp Reservation',
              href: whatsappUrl,
              isExternal: true,
              icon: <WhatsAppIcon className="w-4 h-4 text-[var(--color-bg-primary)]" />,
              showArrow: false,
            }}
            secondaryAction={{
              label: isOdia ? 'ୱେବସାଇଟ୍ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' : 'Fill Online Inquiry Form',
              href: `/contact?service=${service.slug}`,
              showArrow: true,
            }}
          />
        </div>
      </div>
    </>
  );
}
