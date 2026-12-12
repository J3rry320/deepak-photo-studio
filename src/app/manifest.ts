import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { activeTheme } from '@/config/theme';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} | ${siteConfig.tagline}`,
    short_name: siteConfig.shortName,
    description:
      'Book candid Odia wedding photography, 4K cinematic wedding films, and printed heirloom albums across Cuttack, Bhubaneswar, Puri, and all 30 districts of Odisha.',
    start_url: '/',
    lang: 'en-IN',
    display: 'standalone',
    background_color: activeTheme.colors.bgPrimary,
    theme_color: activeTheme.colors.highlight,
    categories: ['photography', 'lifestyle', 'weddings'],
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: siteConfig.logo,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
