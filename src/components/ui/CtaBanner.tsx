import React from 'react';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';

export interface CtaAction {
  label: string;
  href: string;
  isExternal?: boolean;
  icon?: React.ReactNode;
  showArrow?: boolean;
}

export interface CtaBannerProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
  variant?: 'section' | 'contained';
  align?: 'center' | 'left' | 'between';
  className?: string;
}

function ActionButton({
  action,
  isPrimary,
}: {
  action: CtaAction;
  isPrimary: boolean;
}) {
  const {
    label,
    href,
    isExternal,
    icon,
    showArrow = isPrimary,
  } = action;

  const baseClasses =
    'w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 text-xs font-body uppercase tracking-[0.2em] transition-colors cursor-pointer select-none';

  const variantClasses = isPrimary
    ? 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] font-semibold shadow-xs'
    : 'border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-highlight)] bg-[var(--color-bg-primary)]/80 hover:bg-[var(--color-bg-secondary)]';

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
      {showArrow && !icon && <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />}
    </>
  );

  if (isExternal || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${baseClasses} ${variantClasses}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClasses} ${variantClasses}`}>
      {content}
    </Link>
  );
}

export function CtaBanner({
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = 'section',
  align = 'center',
  className = '',
}: CtaBannerProps) {
  const isBetween = align === 'between';
  const isCenter = align === 'center';

  const cardContent = (
    <div
      className={
        isBetween
          ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-center sm:text-left'
          : `space-y-6 ${isCenter ? 'text-center' : 'text-left'}`
      }
    >
      <div className="space-y-2">
        <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
          {title}
        </h2>
        {description && (
          <p
            className={`font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed ${
              isCenter ? 'max-w-xl mx-auto' : 'max-w-xl'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      <div
        className={`flex flex-col sm:flex-row items-center gap-3 shrink-0 ${
          isCenter ? 'justify-center pt-2' : ''
        }`}
      >
        <ActionButton action={primaryAction} isPrimary={true} />
        {secondaryAction && (
          <ActionButton action={secondaryAction} isPrimary={false} />
        )}
      </div>
    </div>
  );

  if (variant === 'contained') {
    return (
      <div
        className={`p-8 sm:p-12 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xs ${className}`}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <section
      className={`px-6 sm:px-10 lg:px-12 py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-warm-parchment)] ${className}`}
    >
      <div className="max-w-4xl mx-auto p-8 sm:p-14 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-sm">
        {cardContent}
      </div>
    </section>
  );
}
