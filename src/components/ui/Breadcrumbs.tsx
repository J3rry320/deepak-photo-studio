import React from 'react';
import { Link } from '@/i18n/navigation';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  rightBadge?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Breadcrumbs({
  items,
  rightBadge,
  className = '',
  containerClassName = '',
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 ${className}`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between text-xs font-body uppercase tracking-[0.2em] text-[var(--color-text-muted)] ${containerClassName}`}
      >
        <ol className="flex items-center flex-wrap gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && (
                  <span
                    className="text-[var(--color-text-faint)] select-none"
                    aria-hidden="true"
                  >
                    /
                  </span>
                )}
                {isLast || !item.href ? (
                  <span
                    className="text-[var(--color-highlight)] font-semibold"
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        {rightBadge && (
          <div className="shrink-0 text-[11px] text-[var(--color-accent)] font-semibold hidden sm:inline">
            {rightBadge}
          </div>
        )}
      </div>
    </nav>
  );
}
