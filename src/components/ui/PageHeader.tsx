import React from 'react';

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  maxWidth?: '4xl' | '5xl' | '7xl';
}

const innerMeasureMap = {
  '4xl': 'max-w-3xl',
  '5xl': 'max-w-4xl',
  '7xl': 'max-w-7xl',
};

export function PageHeader({
  title,
  description,
  actions,
  children,
  className = '',
  maxWidth = '5xl',
}: PageHeaderProps) {
  const measureClass = innerMeasureMap[maxWidth] || 'max-w-4xl';

  return (
    <header
      className={`relative px-6 sm:px-10 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start justify-between gap-8">
          {/* Primary Editorial Masthead Column — SSR-visible immediately for FCP/LCP */}
          <div className={`${measureClass} w-full space-y-6 text-left`}>
            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] text-[var(--color-highlight)] leading-[1.08] tracking-tight">
                {title}
              </h1>

              {/* Zari Gold Architectural Hairline & Finial */}
              <div className="flex items-center gap-2.5 pt-0.5" aria-hidden="true">
                <span className="block h-[2px] w-14 sm:w-20 bg-[var(--color-accent)]" />
                <span className="block w-1.5 h-1.5 rotate-45 bg-[var(--color-highlight)]" />
              </div>

              {description && (
                <p className="font-body text-sm sm:text-base lg:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-3xl border-l-2 border-[var(--color-highlight)]/45 pl-4 sm:pl-5">
                  {description}
                </p>
              )}
            </div>

            {actions && (
              <div className="pt-1 flex flex-wrap items-center justify-start gap-3">
                {actions}
              </div>
            )}
          </div>

          {/* Right Architectural Mandap Motif (Desktop Balance) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex shrink-0 items-center justify-center pt-2"
          >
            <div className="relative w-16 h-16 border border-[var(--color-border)] flex items-center justify-center">
              <div className="w-10 h-10 border border-[var(--color-accent)]/60 rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-[var(--color-highlight)]" />
              </div>
            </div>
          </div>
        </div>

        {children && <div className="pt-6">{children}</div>}
      </div>
    </header>
  );
}
