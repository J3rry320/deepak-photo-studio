'use client';

import React from 'react';
import { m, useReducedMotion } from 'framer-motion';

const EASE_ROYAL = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  duration = 0.55,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: EASE_ROYAL,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface RoyalRuleProps {
  className?: string;
  dark?: boolean;
  delay?: number;
}

export function RoyalRule({ className = '', dark = false, delay = 0.08 }: RoyalRuleProps) {
  const prefersReducedMotion = useReducedMotion();
  const lineColor = dark ? 'bg-[var(--color-accent-on-dark)]' : 'bg-[var(--color-accent)]';
  const diamondColor = dark ? 'bg-[var(--color-text-on-dark-primary)]' : 'bg-[var(--color-highlight)]';

  if (prefersReducedMotion) {
    return (
      <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
        <span className={`block h-[1.5px] w-12 sm:w-16 ${lineColor}`} />
        <span className={`block w-1.5 h-1.5 rotate-45 ${diamondColor}`} />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
      <m.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, delay, ease: EASE_ROYAL }}
        style={{ originX: 0 }}
        className={`block h-[1.5px] w-12 sm:w-16 ${lineColor}`}
      />
      <m.span
        initial={{ scale: 0, rotate: 45 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35, delay: delay + 0.18, ease: EASE_ROYAL }}
        className={`block w-1.5 h-1.5 ${diamondColor}`}
      />
    </div>
  );
}
