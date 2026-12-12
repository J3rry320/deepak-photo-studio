import React from 'react';
import { Loader2 } from 'lucide-react';
import { Skeleton } from './Skeleton';

export interface LoaderProps {
  variant?: 'spinner' | 'card' | 'grid';
  text?: string;
  count?: number;
  className?: string;
}

export function Loader({
  variant = 'spinner',
  text,
  count = 3,
  className = '',
}: LoaderProps) {
  if (variant === 'spinner') {
    return (
      <div
        className={`py-12 flex flex-col items-center justify-center space-y-3 text-center ${className}`}
        role="status"
        aria-label={text || 'Loading content'}
      >
        <Loader2 className="w-7 h-7 animate-spin text-[var(--color-accent)]" />
        {text && (
          <p className="font-body text-xs uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
            {text}
          </p>
        )}
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={`p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4 animate-pulse ${className}`}
      >
        <Skeleton className="w-full h-44" />
        <Skeleton className="w-3/4 h-6" />
        <Skeleton className="w-1/2 h-4" />
        <div className="space-y-2 pt-2">
          <Skeleton className="w-full h-3" />
          <Skeleton className="w-5/6 h-3" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}
      role="status"
      aria-label={text || 'Loading list'}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="p-6 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4 animate-pulse"
        >
          <Skeleton className="w-full h-44" />
          <Skeleton className="w-3/4 h-6" />
          <Skeleton className="w-1/2 h-4" />
          <div className="space-y-2 pt-2">
            <Skeleton className="w-full h-3" />
            <Skeleton className="w-5/6 h-3" />
          </div>
        </div>
      ))}
    </div>
  );
}
