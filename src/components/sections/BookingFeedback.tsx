'use client';

import React from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { Link } from '@/i18n/navigation';

export interface BookingSummaryDetails {
  names: string;
  dateDisplay: string;
  location: string;
  packageLabel: string;
  tierName?: string;
  ceremonies?: string[];
  referenceId?: string;
}

export function BookingSubmittingOverlay({
  label,
  sublabel,
}: {
  label: string;
  sublabel?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute inset-0 z-20 bg-[var(--color-bg-primary)]/90 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center space-y-3"
    >
      <div className="w-12 h-12 border border-[var(--color-accent)]/40 bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)] shadow-xs">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
      <p className="font-display text-lg sm:text-xl text-[var(--color-highlight)]">
        {label}
      </p>
      {sublabel && (
        <p className="font-body text-xs text-[var(--color-text-muted)] max-w-xs leading-relaxed">
          {sublabel}
        </p>
      )}
    </div>
  );
}

export function BookingSuccessReceipt({
  title,
  description,
  summary,
  whatsappUrl,
  whatsappLabel,
  resetLabel,
  exploreStoriesLabel,
  onReset,
  isOr,
}: {
  title: string;
  description: string;
  summary: BookingSummaryDetails;
  whatsappUrl: string;
  whatsappLabel: string;
  resetLabel: string;
  exploreStoriesLabel: string;
  onReset: () => void;
  isOr: boolean;
}) {
  return (
    <div className="py-6 sm:py-8 space-y-6 text-center sm:text-left" role="status" aria-live="polite">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-[var(--color-border)]">
        <div className="w-12 h-12 mx-auto sm:mx-0 shrink-0 rounded-full border border-[var(--color-accent)]/50 bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-accent)]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          {summary.referenceId && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[var(--color-accent)]/40 bg-[var(--color-bg-secondary)] text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
              <Sparkles className="w-3 h-3" />
              <span>{summary.referenceId}</span>
            </span>
          )}
          <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-highlight)] leading-snug">
            {title}
          </h3>
          <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Structured Summary Card */}
      <div className="p-4 sm:p-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs font-body">
        <div>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
            {isOr ? 'ବର ଓ କନ୍ୟା / ନାମ' : 'Couple / Contact'}
          </span>
          <span className="font-semibold text-[var(--color-highlight)] text-sm">
            {summary.names}
          </span>
        </div>

        <div>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
            {isOr ? 'ବାହାଘର ତାରିଖ' : 'Date / Season'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-highlight)] text-sm">
            <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
            <span>{summary.dateDisplay}</span>
          </span>
        </div>

        <div>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
            {isOr ? 'ସହର ଓ ମଣ୍ଡପ' : 'City / Venue'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-highlight)] text-sm">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
            <span>{summary.location}</span>
          </span>
        </div>

        <div>
          <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
            {isOr ? 'ପସନ୍ଦ ପ୍ୟାକେଜ୍' : 'Selected Collection'}
          </span>
          <span className="font-semibold text-[var(--color-highlight)] text-sm">
            {summary.packageLabel}
            {summary.tierName ? ` (${summary.tierName})` : ''}
          </span>
        </div>

        {summary.ceremonies && summary.ceremonies.length > 0 && (
          <div className="sm:col-span-2 pt-2 border-t border-[var(--color-border)]/70">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-faint)] mb-1.5">
              {isOr ? 'କାର୍ଯ୍ୟକ୍ରମ' : 'Planned Ceremonies'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {summary.ceremonies.map((c) => (
                <span
                  key={c}
                  className="px-2 py-0.5 bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[11px] text-[var(--color-highlight)]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Follow-up Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-body font-semibold uppercase tracking-[0.16em] transition-colors shadow-xs"
        >
          <WhatsAppIcon className="w-4 h-4 text-[var(--color-bg-primary)]" />
          <span>{whatsappLabel}</span>
        </a>

        <Link
          href="/stories"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] text-xs font-body uppercase tracking-[0.16em] transition-colors"
        >
          <span>{exploreStoriesLabel}</span>
        </Link>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-body uppercase tracking-[0.14em] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{resetLabel}</span>
        </button>
      </div>
    </div>
  );
}

export function BookingErrorAlert({
  message,
  onRetry,
  whatsappUrl,
  retryLabel,
  whatsappLabel,
}: {
  message: string;
  onRetry?: () => void;
  whatsappUrl: string;
  retryLabel: string;
  whatsappLabel: string;
}) {
  return (
    <div
      role="alert"
      className="p-4 border border-[var(--color-highlight)]/60 bg-[var(--color-bg-secondary)] space-y-3"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[var(--color-highlight)] shrink-0 mt-0.5" />
        <p className="font-body text-xs sm:text-[13px] text-[var(--color-highlight)] leading-relaxed">
          {message}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pl-7">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--color-highlight)] text-[var(--color-bg-primary)] text-[11px] font-body font-semibold uppercase tracking-[0.14em] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{retryLabel}</span>
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-[var(--color-highlight)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg-primary)] text-[11px] font-body uppercase tracking-[0.14em] transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>{whatsappLabel}</span>
        </a>
      </div>
    </div>
  );
}
