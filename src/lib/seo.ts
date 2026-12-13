import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';
import { LocalizedPackage } from '@/types/service';
import { LocalizedStory } from '@/lib/stories';
import { LocalizedTestimonial } from '@/lib/testimonials';

export interface MetadataOptions {
  locale: string;
  pathname?: string;
  title: string;
  titleAbsolute?: boolean;
  description: string;
  keywords?: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  ogEyebrow?: string;
  ogSubtitle?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  authors?: string[];
  noIndex?: boolean;
}

const ORIYA_CHAR_RE = /[\u0B00-\u0B7F]/;

/**
 * Resolves relative paths or absolute URLs against `siteConfig.url`.
 */
export function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${siteConfig.url}${siteConfig.ogImage}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return `${baseUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/**
 * Strips any trailing brand suffix when `title.template` will append it automatically.
 */
export function stripBrandSuffix(rawTitle: string): string {
  return rawTitle
    .replace(/\s*\|\s*(?:Deepak Photo Films.*|ଦୀପକ ଫଟୋ ଫିଲ୍ମସ୍.*)\s*$/i, '')
    .trim();
}

/**
 * Constructs an absolute canonical URL adhering to `as-needed` locale routing.
 * English (default) has no prefix e.g. `https://deepakphotofilms.online/about`
 * Odia has `/or` prefix e.g. `https://deepakphotofilms.online/or/about`
 */
export function getCanonicalUrl(locale: string, pathname: string = ''): string {
  const cleanPath = pathname.replace(/^\/+/, '');
  const baseUrl = siteConfig.url.replace(/\/+$/, '');

  if (locale === routing.defaultLocale) {
    return cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl;
  }
  return cleanPath ? `${baseUrl}/${locale}/${cleanPath}` : `${baseUrl}/${locale}`;
}

/**
 * Builds bilingual hreflang alternates for Next.js Metadata and Sitemap.
 */
export function getLanguageAlternates(pathname: string = '') {
  const cleanPath = pathname.replace(/^\/+/, '');
  const baseUrl = siteConfig.url.replace(/\/+$/, '');

  return {
    canonical: getCanonicalUrl(routing.defaultLocale, cleanPath),
    languages: {
      'en-IN': cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl,
      'or-IN': cleanPath ? `${baseUrl}/or/${cleanPath}` : `${baseUrl}/or`,
      'x-default': cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl,
    },
  };
}

/**
 * Builds a dynamic 1200x630 OG card URL or falls back to the optimized static cover
 * when Odia script is present (since Satori renders Latin cleanly without external Indic font bundles).
 */
function resolveOpenGraphImage({
  locale,
  title,
  description,
  image,
  imageWidth,
  imageHeight,
  ogEyebrow,
  ogSubtitle,
}: Pick<
  MetadataOptions,
  'locale' | 'title' | 'description' | 'image' | 'imageWidth' | 'imageHeight' | 'ogEyebrow' | 'ogSubtitle'
>): {
  url: string;
  width?: number;
  height?: number;
  type?: string;
  alt: string;
} {
  const brandLabel = locale === 'or' ? siteConfig.nameOr : siteConfig.shortName;
  const alt = title.includes(brandLabel) ? title : `${title} | ${brandLabel}`;

  if (image && image.trim() !== '') {
    const resolved = resolveAbsoluteUrl(image.trim());
    return {
      url: resolved,
      ...(imageWidth && imageHeight ? { width: imageWidth, height: imageHeight } : {}),
      alt,
    };
  }

  const cardTitle = stripBrandSuffix(title);
  const canRenderDynamicCard =
    locale !== 'or' &&
    !ORIYA_CHAR_RE.test(cardTitle) &&
    !ORIYA_CHAR_RE.test(ogEyebrow || '') &&
    !ORIYA_CHAR_RE.test(ogSubtitle || '');

  if (canRenderDynamicCard) {
    const params = new URLSearchParams({
      title: cardTitle,
      eyebrow: ogEyebrow || siteConfig.shortName,
      subtitle: ogSubtitle || description.slice(0, 110),
    });
    return {
      url: resolveAbsoluteUrl(`/api/og?${params.toString()}`),
      width: 1200,
      height: 630,
      type: 'image/png',
      alt,
    };
  }

  return {
    url: resolveAbsoluteUrl(siteConfig.ogImage),
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt,
  };
}

/**
 * Centralized Metadata Builder with full GEO, Open Graph, and Twitter Card tags.
 */
export function constructMetadata({
  locale,
  pathname = '',
  title,
  titleAbsolute = false,
  description,
  keywords = [],
  image,
  imageWidth,
  imageHeight,
  ogEyebrow,
  ogSubtitle,
  type = 'website',
  publishedTime,
  modifiedTime,
  section,
  tags,
  authors,
  noIndex = false,
}: MetadataOptions): Metadata {
  const canonicalUrl = getCanonicalUrl(locale, pathname);
  const alternates = getLanguageAlternates(pathname);
  const ogImage = resolveOpenGraphImage({
    locale,
    title,
    description,
    image,
    imageWidth,
    imageHeight,
    ogEyebrow,
    ogSubtitle,
  });

  const brandDisplay = locale === 'or' ? siteConfig.nameOr : siteConfig.shortName;
  const fullOgTitle = titleAbsolute || title.includes(brandDisplay) ? title : `${title} | ${brandDisplay}`;

  const allKeywords = Array.from(
    new Set([...keywords, ...siteConfig.serviceKeywords, siteConfig.shortName, 'Odisha Wedding Photography'])
  );

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    keywords: allKeywords,
    authors: authors ? authors.map((a) => ({ name: a })) : [{ name: siteConfig.author.name, url: getCanonicalUrl(locale, siteConfig.author.path) }],
    creator: siteConfig.shortName,
    publisher: siteConfig.shortName,
    alternates: {
      canonical: canonicalUrl,
      languages: alternates.languages,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: fullOgTitle,
      description,
      url: canonicalUrl,
      siteName: brandDisplay,
      locale: locale === 'or' ? 'or_IN' : 'en_IN',
      alternateLocale: locale === 'or' ? ['en_IN'] : ['or_IN'],
      type,
      images: [ogImage],
      ...(type === 'article'
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime || publishedTime ? { modifiedTime: modifiedTime || publishedTime } : {}),
            ...(section ? { section } : {}),
            ...(tags && tags.length > 0 ? { tags } : {}),
            authors: authors || [siteConfig.author.name],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.socials.twitterHandle,
      creator: siteConfig.socials.twitterHandle,
      title: fullOgTitle,
      description,
      images: [
        {
          url: ogImage.url,
          alt: ogImage.alt,
        },
      ],
    },
    other: {
      'geo.region': siteConfig.geo.region,
      'geo.placename': siteConfig.geo.placename,
      'geo.position': `${siteConfig.locations.headquarters.geo.latitude};${siteConfig.locations.headquarters.geo.longitude}`,
      ICBM: `${siteConfig.locations.headquarters.geo.latitude}, ${siteConfig.locations.headquarters.geo.longitude}`,
    },
  };
}

/**
 * Builds Schema.org WebSite JSON-LD referencing the studio Organization node.
 */
export function buildWebSiteJsonLd(locale: string = 'en') {
  const isOr = locale === 'or';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: isOr ? siteConfig.nameOr : siteConfig.shortName,
    alternateName: isOr ? siteConfig.shortName : siteConfig.nameOr,
    description: isOr ? siteConfig.taglineOr : siteConfig.tagline,
    inLanguage: ['en-IN', 'or-IN'],
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

/**
 * Builds Schema.org LocalBusiness / PhotographyBusiness JSON-LD.
 */
export function buildLocalBusinessJsonLd(
  locale: string = 'en',
  customDescription?: string,
  packages: LocalizedPackage[] = []
) {
  const isOr = locale === 'or';
  const hq = siteConfig.locations.headquarters;
  const bbsr = siteConfig.locations.bhubaneswarPoint;

  const pricedPackages = packages.filter((p) => p.startingPrice > 0);
  const dynamicPriceRange =
    pricedPackages.length > 0
      ? (() => {
          const sorted = [...pricedPackages].sort((a, b) => a.startingPrice - b.startingPrice);
          const min = sorted[0].formattedStartingPrice;
          const max = sorted[sorted.length - 1].formattedStartingPrice;
          return min === max ? min : `${min} - ${max}`;
        })()
      : siteConfig.priceRange;

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService', 'PhotographyBusiness'],
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.shortName,
    alternateName: isOr ? siteConfig.nameOr : siteConfig.legalName,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: resolveAbsoluteUrl(siteConfig.logo),
      width: 512,
      height: 512,
    },
    image: [
      resolveAbsoluteUrl(siteConfig.ogImage),
      resolveAbsoluteUrl('/assets/images/Deepu_compressed.jpg'),
    ],
    description:
      customDescription ||
      (isOr
        ? 'କଟକ, ଭୁବନେଶ୍ୱର, ପୁରୀ ସମେତ ସାରା ଓଡ଼ିଶାରେ ଆପଣଙ୍କ ବାହାଘର ପାଇଁ କ୍ୟାଣ୍ଡିଡ୍ ଫଟୋଗ୍ରାଫି, 4K ଭିଡିଓ ଓ ଘରେ ଆଲବମ୍ ଡେଲିଭରି ସେବା।'
        : 'Book candid Odia wedding photography, 4K wedding films, and printed heirloom albums across Cuttack, Bhubaneswar, Puri, and all 30 districts of Odisha.'),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: dynamicPriceRange,
    currenciesAccepted: siteConfig.currenciesAccepted,
    paymentAccepted: siteConfig.paymentAccepted,
    foundingDate: String(siteConfig.foundingYear),
    founder: {
      '@type': 'Person',
      name: siteConfig.author.name,
      jobTitle: siteConfig.author.role,
      url: getCanonicalUrl(locale, siteConfig.author.path),
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: hq.streetAddress,
      addressLocality: hq.addressLocality,
      addressRegion: hq.addressRegion,
      postalCode: hq.postalCode,
      addressCountry: hq.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: hq.geo.latitude,
      longitude: hq.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: siteConfig.districtsServed.map((district) => ({
      '@type': 'AdministrativeArea',
      name: `${district}, Odisha`,
    })),
    department: [
      {
        '@type': 'ProfessionalService',
        name: bbsr.name,
        telephone: bbsr.telephone,
        email: bbsr.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: bbsr.streetAddress,
          addressLocality: bbsr.addressLocality,
          addressRegion: bbsr.addressRegion,
          postalCode: bbsr.postalCode,
          addressCountry: bbsr.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: bbsr.geo.latitude,
          longitude: bbsr.geo.longitude,
        },
      },
    ],
    ...(packages.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Wedding Photography & Cinema Collections',
            itemListElement: packages.map((pkg) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: pkg.title,
                description: pkg.tagline,
                url: getCanonicalUrl(locale, `/services/${pkg.slug}`),
              },
              ...(pkg.startingPrice > 0
                ? {
                    price: String(pkg.startingPrice),
                    priceCurrency: siteConfig.currenciesAccepted,
                  }
                : {}),
            })),
          },
        }
      : {}),
    sameAs: [
      siteConfig.socials.instagram,
      siteConfig.socials.youtube,
      siteConfig.socials.whatsapp,
    ],
  };
}

/**
 * Builds Schema.org AggregateRating + Review nodes from live published testimonials.
 */
export function buildReviewsJsonLd(testimonials: LocalizedTestimonial[], locale: string = 'en') {
  if (!testimonials || testimonials.length === 0) return null;

  const validRatings = testimonials.filter((t) => t.rating >= 1 && t.rating <= 5);
  const avg =
    validRatings.length > 0
      ? Number(
          (validRatings.reduce((sum, t) => sum + t.rating, 0) / validRatings.length).toFixed(1)
        )
      : 5;

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#organization`,
    name: locale === 'or' ? siteConfig.nameOr : siteConfig.shortName,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avg,
      reviewCount: testimonials.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: testimonials.slice(0, 6).map((t) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: t.coupleNames,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating || 5,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: t.quote,
    })),
  };
}

/**
 * Builds Schema.org BreadcrumbList JSON-LD.
 */
export function buildBreadcrumbJsonLd(items: { name: string; path: string }[], locale: string = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(locale, item.path),
    })),
  };
}

/**
 * Builds Schema.org FAQPage JSON-LD.
 */
export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Builds Schema.org Service JSON-LD for single package page.
 */
export function buildServiceJsonLd(service: LocalizedPackage, locale: string = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${getCanonicalUrl(locale, `/services/${service.slug}`)}#service`,
    name: service.title,
    description: service.tagline,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.shortName,
      url: siteConfig.url,
      telephone: siteConfig.contact.phone,
    },
    areaServed: siteConfig.districtsServed.map((d) => ({
      '@type': 'AdministrativeArea',
      name: `${d}, Odisha`,
    })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: siteConfig.currenciesAccepted,
      lowPrice: service.startingPrice,
      offerCount: service.tiers?.length || 1,
      offers: service.tiers?.map((tier) => ({
        '@type': 'Offer',
        name: tier.name,
        description: tier.tagline,
        price: tier.priceDisplay.replace(/\D/g, ''),
        priceCurrency: siteConfig.currenciesAccepted,
      })),
    },
  };
}

/**
 * Builds Schema.org BlogPosting JSON-LD for story detail page.
 */
export function buildStoryJsonLd(story: LocalizedStory, locale: string = 'en') {
  const canonical = getCanonicalUrl(locale, `/stories/${story.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    headline: story.title,
    description: story.metaDescription || story.excerpt,
    image: resolveAbsoluteUrl(story.coverImage || siteConfig.ogImage),
    datePublished: story.publishedAt || story.weddingDate || '2025-01-01',
    dateModified: story.publishedAt || story.weddingDate || '2025-01-01',
    inLanguage: locale === 'or' ? 'or-IN' : 'en-IN',
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: getCanonicalUrl(locale, siteConfig.author.path),
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.shortName,
      logo: {
        '@type': 'ImageObject',
        url: resolveAbsoluteUrl(siteConfig.logo),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    keywords: story.seoKeywords.join(', '),
  };
}
