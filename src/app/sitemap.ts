import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { heroImages } from '@/config/hero';
import { cityLocationsConfig } from '@/config/locations';
import { getAllServiceSlugs } from '@/lib/services';
import { getAllPublishedStories } from '@/lib/stories';
import { getAllWorks } from '@/lib/works';
import { getCanonicalUrl, getLanguageAlternates, resolveAbsoluteUrl } from '@/lib/seo';

const STATIC_LAST_MODIFIED = new Date('2026-12-13T00:00:00.000Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [worksItems, serviceSlugs, publishedStories] = await Promise.all([
    getAllWorks(routing.defaultLocale),
    getAllServiceSlugs(),
    getAllPublishedStories(routing.defaultLocale),
  ]);

  const homeAndArchiveImages = Array.from(
    new Set([
      resolveAbsoluteUrl(siteConfig.ogImage),
      ...heroImages.slice(0, 5).map((img) => resolveAbsoluteUrl(img.src)),
      ...worksItems
        .filter((item) => item.mediaType !== 'video' && Boolean(item.src))
        .map((item) => resolveAbsoluteUrl(item.src)),
    ])
  );

  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    images?: string[];
  }[] = [
    {
      path: '',
      priority: 1.0,
      changeFrequency: 'weekly',
      images: homeAndArchiveImages,
    },
    {
      path: 'stories',
      priority: 0.95,
      changeFrequency: 'weekly',
      images: homeAndArchiveImages,
    },
    { path: 'services', priority: 0.9, changeFrequency: 'weekly' },
    { path: 'locations', priority: 0.9, changeFrequency: 'weekly' },
    { path: 'about', priority: 0.8, changeFrequency: 'monthly' },
    { path: 'contact', priority: 0.85, changeFrequency: 'monthly' },
    { path: 'faq', priority: 0.75, changeFrequency: 'monthly' },
    { path: 'privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: 'terms', priority: 0.3, changeFrequency: 'yearly' },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    const alternates = getLanguageAlternates(route.path);
    for (const locale of routing.locales) {
      entries.push({
        url: getCanonicalUrl(locale, route.path),
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: route.changeFrequency,
        priority:
          locale === routing.defaultLocale
            ? route.priority
            : Number((route.priority * 0.95).toFixed(2)),
        alternates: { languages: alternates.languages },
        ...(route.images ? { images: route.images } : {}),
      });
    }
  }

  for (const city of cityLocationsConfig) {
    const path = `locations/${city.slug}`;
    const alternates = getLanguageAlternates(path);
    for (const locale of routing.locales) {
      entries.push({
        url: getCanonicalUrl(locale, path),
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: locale === routing.defaultLocale ? 0.88 : 0.83,
        alternates: { languages: alternates.languages },
      });
    }
  }

  for (const slug of serviceSlugs) {
    const path = `services/${slug}`;
    const alternates = getLanguageAlternates(path);
    for (const locale of routing.locales) {
      entries.push({
        url: getCanonicalUrl(locale, path),
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: locale === routing.defaultLocale ? 0.85 : 0.8,
        alternates: { languages: alternates.languages },
      });
    }
  }

  for (const story of publishedStories) {
    const path = `stories/${story.slug}`;
    const alternates = getLanguageAlternates(path);
    const storyDate = story.publishedAt || story.weddingDate;
    const lastModified = storyDate ? new Date(storyDate) : STATIC_LAST_MODIFIED;
    const storyImages = [
      ...(story.coverImage ? [resolveAbsoluteUrl(story.coverImage)] : []),
      ...story.galleryImages
        .filter((g) => Boolean(g.url))
        .slice(0, 4)
        .map((g) => resolveAbsoluteUrl(g.url)),
    ];

    for (const locale of routing.locales) {
      entries.push({
        url: getCanonicalUrl(locale, path),
        lastModified,
        changeFrequency: 'monthly',
        priority: locale === routing.defaultLocale ? 0.85 : 0.8,
        alternates: { languages: alternates.languages },
        ...(storyImages.length > 0 ? { images: Array.from(new Set(storyImages)) } : {}),
      });
    }
  }

  return entries;
}
