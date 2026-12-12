'use client';

import React from 'react';

export interface FilterTabOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterTabsProps {
  tabs: FilterTabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  align?: 'left' | 'center';
  className?: string;
  ariaLabel?: string;
}

export function FilterTabs({
  tabs,
  activeTab,
  onChange,
  align = 'center',
  className = '',
  ariaLabel = 'Filter categories',
}: FilterTabsProps) {
  const isCenter = align === 'center';

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-2 ${
        isCenter ? 'justify-center' : 'justify-center sm:justify-start'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2 text-xs font-body uppercase tracking-[0.16em] transition-colors border cursor-pointer select-none ${
              isActive
                ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-bg-primary)] font-semibold shadow-xs'
                : 'bg-[var(--color-bg-primary)] border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] hover:border-[var(--color-accent)]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`ml-1.5 text-[11px] ${
                  isActive
                    ? 'text-[var(--color-bg-primary)]/90'
                    : 'text-[var(--color-text-faint)]'
                }`}
              >
                ({tab.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
