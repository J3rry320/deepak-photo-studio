import React from 'react';
import { AlertCircle, RefreshCw, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export interface BrokenStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  contactHref?: string;
  contactLabel?: string;
  className?: string;
}

export function BrokenState({
  icon,
  title = 'Service Temporarily Unavailable',
  description = 'We are currently unable to reach the database. Please try refreshing or contact our studio directly.',
  onRetry,
  retryLabel = 'Try Again',
  contactHref = '/contact',
  contactLabel = 'Contact Studio',
  className = '',
}: BrokenStateProps) {
  return (
    <div
      role="alert"
      className={`p-10 sm:p-14 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60 text-center flex flex-col items-center justify-center space-y-4 ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-highlight)] shadow-xs">
        {icon || <AlertCircle className="w-6 h-6" />}
      </div>

      <div className="space-y-1.5 max-w-md mx-auto">
        <h4 className="font-display text-lg sm:text-xl text-[var(--color-highlight)]">
          {title}
        </h4>
        {description && (
          <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-body uppercase tracking-[0.16em] font-semibold bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] transition-colors shadow-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{retryLabel}</span>
          </button>
        )}

        {contactHref && (
          <Link
            href={contactHref}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-body uppercase tracking-[0.16em] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-highlight)] bg-[var(--color-bg-primary)] transition-colors"
          >
            <span>{contactLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
