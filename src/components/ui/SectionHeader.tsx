import React from 'react';

export interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  titleTag?: 'h2' | 'h3';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  align = 'center',
  titleTag = 'h2',
  action,
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const HeadingTag = titleTag;

  return (
    <div
      className={`space-y-4 ${
        isCenter ? 'text-center' : 'text-center sm:text-left'
      } ${className}`}
    >
      <HeadingTag className="font-display text-2xl sm:text-4xl lg:text-5xl text-[var(--color-highlight)] leading-tight tracking-tight">
        {title}
      </HeadingTag>

      {description && (
        <p
          className={`font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed ${
            isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl mx-auto sm:mx-0'
          }`}
        >
          {description}
        </p>
      )}

      {action && (
        <div
          className={`pt-2 flex items-center ${
            isCenter ? 'justify-center' : 'justify-center sm:justify-start'
          }`}
        >
          {action}
        </div>
      )}
    </div>
  );
}
