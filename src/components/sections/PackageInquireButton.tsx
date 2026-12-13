'use client';

import { ArrowUpRight } from 'lucide-react';

interface PackageInquireButtonProps {
  packageSlug: string;
  tierName?: string;
  label: string;
  variant?: 'primary' | 'outline' | 'subtle';
  targetId?: string;
  className?: string;
}

export function PackageInquireButton({
  packageSlug,
  tierName,
  label,
  variant = 'subtle',
  targetId = 'inquire',
  className = '',
}: PackageInquireButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('dpf:select-package', {
        detail: { slug: packageSlug, tier: tierName },
      })
    );
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] font-semibold shadow-xs border border-[var(--color-accent)]'
      : variant === 'outline'
        ? 'border border-[var(--color-accent)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] font-semibold bg-[var(--color-bg-primary)]'
        : 'border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] bg-[var(--color-bg-primary)]';

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-body uppercase tracking-[0.16em] transition-colors cursor-pointer text-center ${variantClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
    </a>
  );
}
