'use client';

import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface FaqAccordionItem {
  id?: string;
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: FaqAccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIndex?: number | null;
  variant?: 'minimal' | 'boxed';
  className?: string;
}

export function FaqAccordion({
  items,
  allowMultiple = false,
  defaultOpenIndex = 0,
  variant = 'minimal',
  className = '',
}: FaqAccordionProps) {
  const [singleOpen, setSingleOpen] = useState<number | null>(defaultOpenIndex);
  const [multiOpen, setMultiOpen] = useState<Record<number, boolean>>(() => {
    if (defaultOpenIndex !== null && defaultOpenIndex !== undefined) {
      return { [defaultOpenIndex]: true };
    }
    return {};
  });

  const toggle = (index: number) => {
    if (allowMultiple) {
      setMultiOpen((prev) => ({
        ...prev,
        [index]: !prev[index],
      }));
    } else {
      setSingleOpen((prev) => (prev === index ? null : index));
    }
  };

  const isItemOpen = (index: number) => {
    return allowMultiple ? Boolean(multiOpen[index]) : singleOpen === index;
  };

  return (
    <div
      className={`divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] ${className}`}
    >
      {items.map((item, index) => {
        const isOpen = isItemOpen(index);

        return (
          <div
            key={item.id || index}
            className={variant === 'boxed' ? 'py-5 sm:py-6' : 'py-4.5 sm:py-5.5'}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full flex items-start justify-between text-left gap-4 font-display text-lg sm:text-xl text-[var(--color-highlight)] hover:text-[var(--color-accent)] transition-colors cursor-pointer group"
              aria-expanded={isOpen}
            >
              <span className="leading-snug pt-0.5">{item.question}</span>

              {variant === 'boxed' ? (
                <div className="w-7 h-7 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-accent)] transition-colors mt-0.5">
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-accent)] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              ) : (
                <ChevronDown
                  className={`w-4 h-4 text-[var(--color-accent)] shrink-0 transition-transform duration-300 mt-1 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <p
                    className={`font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed whitespace-pre-line ${
                      variant === 'boxed'
                        ? 'pt-4 pr-6 sm:pr-10'
                        : 'pt-3.5 pr-6'
                    }`}
                  >
                    {item.answer}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
