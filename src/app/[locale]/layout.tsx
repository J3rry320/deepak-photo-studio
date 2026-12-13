import type { Metadata, Viewport } from 'next';
import { Marcellus, Tenor_Sans, Noto_Serif_Oriya, Anek_Odia } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { activeTheme } from '@/config/theme';
import { siteConfig } from '@/config/site';
import '../globals.css';

// Classical Humanist Roman Flare Serif (Display / Headings)
const marcellus = Marcellus({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-marcellus',
  display: 'swap',
});

// Refined Editorial Fashion Sans (Body / Subtitles / Navigation)
const tenorSans = Tenor_Sans({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-tenor-sans',
  display: 'swap',
});

// Odia Classical Display Serif (non-preloaded to protect Latin FCP/LCP)
const notoSerifOriya = Noto_Serif_Oriya({
  subsets: ['oriya'],
  weight: ['400', '600', '700'],
  variable: '--font-odia-serif',
  display: 'swap',
  preload: false,
});

// Odia Editorial Body Sans (non-preloaded to protect Latin FCP/LCP)
const anekOdia = Anek_Odia({
  subsets: ['oriya'],
  weight: ['400', '600', '700'],
  variable: '--font-odia-sans',
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  themeColor: activeTheme.colors.highlight,
  colorScheme: 'light',
};

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);
  const isOr = locale === 'or';
  const brandName = isOr ? siteConfig.nameOr : siteConfig.shortName;

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: brandName,
    category: 'Photography',
    manifest: '/manifest.webmanifest',
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: brandName,
    },
    formatDetection: {
      telephone: false,
    },
    title: {
      default: t('seo.defaultTitle'),
      template: `%s | ${brandName}`,
    },
    description: t('seo.defaultDescription'),
    openGraph: {
      type: 'website',
      siteName: brandName,
      locale: isOr ? 'or_IN' : 'en_IN',
      alternateLocale: isOr ? ['en_IN'] : ['or_IN'],
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${brandName} — ${isOr ? siteConfig.taglineOr : siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.socials.twitterHandle,
      creator: siteConfig.socials.twitterHandle,
      images: [siteConfig.ogImage],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
}

export default async function LocaleLayout({ children }: LocaleLayoutProps) {
  const locale = await getLocale();

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();

  // Inject current theme's CSS variables dynamically onto root
  const themeCssVariables = {
    '--color-bg-primary': activeTheme.colors.bgPrimary,
    '--color-bg-secondary': activeTheme.colors.bgSecondary,
    '--color-bg-tertiary': activeTheme.colors.bgTertiary,
    '--color-border': activeTheme.colors.surfaceBorder,
    '--color-text-primary': activeTheme.colors.textPrimary,
    '--color-text-muted': activeTheme.colors.textMuted,
    '--color-text-faint': activeTheme.colors.textFaint,
    '--color-accent': activeTheme.colors.accent,
    '--color-accent-hover': activeTheme.colors.accentHover,
    '--color-accent-glow': activeTheme.colors.accentGlow,
    '--color-highlight': activeTheme.colors.highlight,

    // Extended High-Contrast Surfaces
    '--color-bg-cinema': activeTheme.colors.bgCinema,
    '--color-bg-crimson-dark': activeTheme.colors.bgCrimsonDark,
    '--color-bg-warm-parchment': activeTheme.colors.bgWarmParchment,
    '--color-bg-warm-linen': activeTheme.colors.bgWarmLinen,
    '--color-bg-footer-dark': activeTheme.colors.bgFooterDark,

    // Extended Inverted Surface Tokens
    '--color-text-on-dark-primary': activeTheme.colors.textOnDarkPrimary,
    '--color-text-on-dark-muted': activeTheme.colors.textOnDarkMuted,
    '--color-text-on-dark-faint': activeTheme.colors.textOnDarkFaint,
    '--color-accent-on-dark': activeTheme.colors.accentOnDark,
    '--color-accent-on-dark-hover': activeTheme.colors.accentOnDarkHover,
    '--color-border-dark': activeTheme.colors.borderDark,
    '--color-border-dark-subtle': activeTheme.colors.borderDarkSubtle,
  } as React.CSSProperties;

  return (
    <html
      lang={locale}
      style={themeCssVariables}
      className={`${marcellus.variable} ${tenorSans.variable} ${notoSerifOriya.variable} ${anekOdia.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] selection:bg-[var(--color-highlight)] selection:text-[var(--color-bg-primary)]">
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
