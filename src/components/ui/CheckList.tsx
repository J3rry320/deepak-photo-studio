import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export interface CheckListProps {
  items: string[];
  columns?: 1 | 2 | 3;
  icon?: 'check' | 'sparkle';
  size?: 'sm' | 'md';
  className?: string;
}

export function CheckList({
  items,
  columns = 1,
  icon = 'check',
  size = 'sm',
  className = '',
}: CheckListProps) {
  if (!items || items.length === 0) return null;

  const columnClasses = {
    1: 'grid-cols-1 space-y-2.5',
    2: 'grid-cols-1 sm:grid-cols-2 gap-3',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
  }[columns];

  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const IconComponent = icon === 'sparkle' ? Sparkles : Check;

  return (
    <ul className={`grid ${columnClasses} ${className}`}>
      {items.map((item, idx) => (
        <li
          key={idx}
          className={`flex items-start gap-2.5 font-body ${textSize} text-[var(--color-text-muted)] leading-snug`}
        >
          <IconComponent
            className={`${iconSize} text-[var(--color-accent)] shrink-0 mt-0.5`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
