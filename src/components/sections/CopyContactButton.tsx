'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyContactButton({
  value,
  label,
  copiedLabel,
}: {
  value: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-[10px] font-body uppercase tracking-[0.14em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] cursor-pointer transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
