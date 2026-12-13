import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getAllPublishedStories } from '@/lib/stories';
import { getAllWorks } from '@/lib/works';
import { StoriesArchiveClient } from './StoriesArchiveClient';
import { constructMetadata, buildBreadcrumbJsonLd, getCanonicalUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/ui';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);

  return constructMetadata({
    locale,
    pathname: 'stories',
    title: t('stories.archiveTitle'),
    description: t('stories.archiveLead'),
    ogEyebrow: `${siteConfig.shortName} • Stories & Visual Archive`,
    keywords: [
      'Odia Real Wedding Stories',
      'Odia Wedding Photo Gallery',
      `Puri Wedding Blog ${siteConfig.shortName}`,
      'Cuttack Traditional Wedding Film',
      'Khandua Pata Wedding Traditions Guide',
      '35mm Wedding Film Stills Odisha',
    ],
  });
}

export default async function StoriesArchivePage() {
  const locale = await getLocale();
  const [t, stories, works] = await Promise.all([
    getTranslations(),
    getAllPublishedStories(locale),
    getAllWorks(locale),
  ]);
  const isOr = locale === 'or';

  const breadcrumbs = [
    { label: isOr ? 'ମୁଖ୍ୟ' : 'Home', href: '/' },
    { label: t('nav.stories') },
  ];

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': ['Blog', 'CollectionPage'],
      name: t('stories.archiveTitle'),
      description: t('stories.archiveLead'),
      url: getCanonicalUrl(locale, 'stories'),
      blogPost: stories.map((s) => ({
        '@type': 'BlogPosting',
        headline: s.title,
        url: getCanonicalUrl(locale, `stories/${s.slug}`),
      })),
    },
    buildBreadcrumbJsonLd(
      [
        { name: isOr ? 'ମୁଖ୍ୟ' : 'Home', path: '/' },
        { name: t('nav.stories'), path: '/stories' },
      ],
      locale
    ),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />
      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <Breadcrumbs
          items={breadcrumbs}
          rightBadge={isOr ? 'ବାହାଘର କାହାଣୀ ଓ ଫଟୋ' : 'Stories & Visual Archive'}
        />
        <StoriesArchiveClient stories={stories} works={works} />
      </div>
    </>
  );
}
