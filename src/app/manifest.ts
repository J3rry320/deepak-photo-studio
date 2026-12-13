import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { activeTheme } from '@/config/theme';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: `${siteConfig.name} | ${siteConfig.tagline}`,
    short_name: siteConfig.shortName,
    description:
      'Book candid Odia wedding photography, 4K cinematic wedding films, and printed heirloom albums across Cuttack, Bhubaneswar, Puri, and all 30 districts of Odisha.',
    start_url: '/',
    scope: '/',
    lang: 'en-IN',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: activeTheme.colors.bgPrimary,
    theme_color: activeTheme.colors.highlight,
    categories: ['photography', 'lifestyle', 'weddings'],
    icons: [
      {
        src: '/icon0.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icon1/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon1/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon1/maskable',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Check Wedding Dates',
        short_name: 'Book Date',
        url: '/contact',
      },
      {
        name: 'Wedding Packages',
        short_name: 'Packages',
        url: '/services',
      },
      {
        name: 'Real Wedding Stories',
        short_name: 'Stories',
        url: '/stories',
      },
    ],
  };
}
