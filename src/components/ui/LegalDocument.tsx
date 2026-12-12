import React from 'react';

export interface LegalSection {
  id?: string;
  number?: string;
  title: string;
  paragraphs: string[];
  list?: string[];
  note?: string;
}

export interface LegalDocumentProps {
  sections: LegalSection[];
  className?: string;
}

export function LegalDocument({ sections, className = '' }: LegalDocumentProps) {
  if (!sections || sections.length === 0) return null;

  return (
    <article
      className={`max-w-3xl mx-auto space-y-12 font-body text-sm sm:text-base leading-relaxed text-[var(--color-text-primary)] ${className}`}
    >
      {sections.map((section, idx) => (
        <section key={section.id || idx} className="space-y-4">
          <div className="space-y-1">
            {section.number && (
              <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold">
                {section.number}
              </span>
            )}
            <h2 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
              {section.title}
            </h2>
          </div>

          {section.paragraphs.map((p, pIdx) => (
            <p key={pIdx} className="text-[var(--color-text-muted)] leading-relaxed">
              {p}
            </p>
          ))}

          {section.list && section.list.length > 0 && (
            <ul className="space-y-2 pl-4 border-l-2 border-[var(--color-border)] my-3">
              {section.list.map((item, lIdx) => (
                <li
                  key={lIdx}
                  className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          {section.note && (
            <div className="p-4 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 text-xs sm:text-sm text-[var(--color-text-muted)]">
              {section.note}
            </div>
          )}
        </section>
      ))}
    </article>
  );
}
