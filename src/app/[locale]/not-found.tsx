'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Compass, Film, Home, MessageSquare, Package } from 'lucide-react';

export default function RootNotFound() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-xs font-body tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold">
          <Compass className="w-3.5 h-3.5" />
          <span>{t('notFoundPage.badge')}</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-6xl text-[var(--color-highlight)] leading-tight">
            {t('notFoundPage.title')}
          </h1>
          <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] max-w-md mx-auto leading-relaxed">
            {t('notFoundPage.lead')}
          </p>
        </div>

        {/* 4 Navigation Pathways */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4">
          <Link
            href="/"
            className="p-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 hover:border-[var(--color-accent)] transition-colors group flex items-start gap-4"
          >
            <div className="w-9 h-9 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-base text-[var(--color-highlight)] group-hover:text-[var(--color-accent)] transition-colors">
                {t('notFoundPage.ctaHome')}
              </h2>
              <span className="text-[11px] font-body text-[var(--color-text-muted)]">
                Return to the studio homepage
              </span>
            </div>
          </Link>

          <Link
            href="/portfolio"
            className="p-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 hover:border-[var(--color-accent)] transition-colors group flex items-start gap-4"
          >
            <div className="w-9 h-9 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-base text-[var(--color-highlight)] group-hover:text-[var(--color-accent)] transition-colors">
                {t('notFoundPage.ctaPortfolio')}
              </h2>
              <span className="text-[11px] font-body text-[var(--color-text-muted)]">
                Browse real Odia weddings & 35mm stills
              </span>
            </div>
          </Link>

          <Link
            href="/services"
            className="p-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 hover:border-[var(--color-accent)] transition-colors group flex items-start gap-4"
          >
            <div className="w-9 h-9 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-base text-[var(--color-highlight)] group-hover:text-[var(--color-accent)] transition-colors">
                {t('notFoundPage.ctaServices')}
              </h2>
              <span className="text-[11px] font-body text-[var(--color-text-muted)]">
                View packages & transparent starting rates
              </span>
            </div>
          </Link>

          <Link
            href="/contact"
            className="p-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 hover:border-[var(--color-accent)] transition-colors group flex items-start gap-4"
          >
            <div className="w-9 h-9 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-base text-[var(--color-highlight)] group-hover:text-[var(--color-accent)] transition-colors">
                {t('notFoundPage.ctaContact')}
              </h2>
              <span className="text-[11px] font-body text-[var(--color-text-muted)]">
                Check wedding date availability
              </span>
            </div>
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.2em] transition-colors"
          >
            <span>{t('notFoundPage.ctaHome')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
