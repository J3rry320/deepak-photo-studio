import React, { useId } from 'react';

export type PageHeaderMandala = 'padma' | 'surya' | 'yantra' | 'chakra' | 'torana';

/**
 * Subtle Konark / Temple Lotus Mandala backdrop SVG for PageHeader.
 * Uses single-color currentColor linework for a clean editorial backdrop.
 */
export function HeaderBackgroundMandala({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="154" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="200" cy="200" r="118" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="200" cy="200" r="76" stroke="currentColor" strokeWidth="0.7" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        return (
          <g key={idx} transform={`rotate(${angle} 200 200)`}>
            <line x1="200" y1="14" x2="200" y2="62" stroke="currentColor" strokeWidth="0.65" />
            <path
              d="M200 76 C208 98 208 116 200 138 C192 116 192 98 200 76 Z"
              stroke="currentColor"
              strokeWidth="0.65"
            />
            <circle cx="200" cy="170" r="1.8" fill="currentColor" />
          </g>
        );
      })}
      <path d="M200 144 L256 200 L200 256 L144 200 Z" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="4.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Clean Zari Gold & Sindoor editorial divider integrated naturally between
 * the PageHeader H1 and lead description.
 */
export function SacredZariDivider({
  className = '',
  align = 'left',
}: {
  className?: string;
  align?: 'left' | 'center';
}) {
  const gradId = useId();

  return (
    <div
      className={`flex items-center gap-3 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
      aria-hidden="true"
    >
      {align === 'center' && (
        <span className="h-px flex-1 max-w-[90px] sm:max-w-[140px] bg-gradient-to-l from-[var(--color-accent)]/75 to-transparent" />
      )}
      {align === 'left' && (
        <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-r from-[var(--color-highlight)] to-[var(--color-accent)]" />
      )}
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-highlight)" />
            <stop offset="100%" stopColor="var(--color-accent)" />
          </linearGradient>
        </defs>
        <circle cx="3" cy="7" r="1.4" fill={`url(#${gradId})`} />
        <path
          d="M12 1.5 L17.5 7 L12 12.5 L6.5 7 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
        <circle cx="12" cy="7" r="1.5" fill={`url(#${gradId})`} />
        <circle cx="21" cy="7" r="1.4" fill={`url(#${gradId})`} />
      </svg>
      <span className="h-px flex-1 max-w-[120px] sm:max-w-[190px] bg-gradient-to-r from-[var(--color-accent)]/75 to-transparent" />
    </div>
  );
}

/**
 * Intricate Geometric Sacred Mandalas rendered with a clean, unified
 * Sindoor-to-Zari linear gradient and transparent interior so the
 * section gradient flows cleanly behind every ring.
 */
export function GeometricMandala({
  variant = 'padma',
  className = '',
}: {
  variant?: PageHeaderMandala;
  className?: string;
}) {
  const uid = useId();
  const strokeGradId = `mandala-stroke-${uid}`;
  const fillGradId = `mandala-fill-${uid}`;
  const chakraMaskId = `mandala-mask-${uid}`;
  const strokeRef = `url(#${strokeGradId})`;
  const fillRef = `url(#${fillGradId})`;

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto w-[170px] sm:w-[220px] lg:w-[270px] xl:w-[300px] aspect-square flex items-center justify-center select-none pointer-events-none ${className}`}
    >
      <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id={strokeGradId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="var(--color-highlight)" />
            <stop offset="52%" stopColor="var(--color-accent)" />
            <stop offset="100%" stopColor="var(--color-accent-hover)" />
          </linearGradient>
          <linearGradient id={fillGradId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="var(--color-highlight)" stopOpacity="0.1" />
            <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.07" />
            <stop offset="100%" stopColor="var(--color-accent-hover)" stopOpacity="0.04" />
          </linearGradient>
          <mask id={chakraMaskId}>
            <rect x="0" y="0" width="320" height="320" fill="white" />
            <circle cx="160" cy="160" r="62" fill="black" />
          </mask>
        </defs>

        {variant === 'surya' && (
          <>
            {/* Konark 16-Spoke Surya Chakra Geometry */}
            <circle cx="160" cy="160" r="146" stroke={strokeRef} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 5" />
            <circle cx="160" cy="160" r="134" stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="124" stroke={strokeRef} strokeOpacity="0.45" strokeWidth="0.75" />
            <circle cx="160" cy="160" r="88" stroke={strokeRef} strokeOpacity="0.65" strokeWidth="0.9" />
            <circle cx="160" cy="160" r="46" fill={fillRef} stroke={strokeRef} strokeWidth="1.2" />

            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = idx * 22.5;
              const isMajor = idx % 2 === 0;
              return (
                <g key={idx} transform={`rotate(${angle} 160 160)`}>
                  <line
                    x1="160"
                    y1={isMajor ? 26 : 36}
                    x2="160"
                    y2="114"
                    stroke={strokeRef}
                    strokeOpacity={isMajor ? 0.85 : 0.45}
                    strokeWidth={isMajor ? 1.15 : 0.8}
                  />
                  {isMajor ? (
                    <path
                      d="M160 22 L165 30 L160 38 L155 30 Z"
                      fill={fillRef}
                      stroke={strokeRef}
                      strokeWidth="0.95"
                    />
                  ) : (
                    <circle cx="160" cy="36" r="2.1" fill={strokeRef} fillOpacity="0.75" />
                  )}
                  <path
                    d="M160 72 C168 88 168 100 160 114 C152 100 152 88 160 72 Z"
                    fill={isMajor ? fillRef : 'none'}
                    stroke={strokeRef}
                    strokeOpacity="0.6"
                    strokeWidth="0.75"
                  />
                </g>
              );
            })}

            {/* Interlocking Octagram Core */}
            <rect x="128" y="128" width="64" height="64" stroke={strokeRef} strokeWidth="1.1" />
            <rect
              x="128"
              y="128"
              width="64"
              height="64"
              transform="rotate(45 160 160)"
              stroke={strokeRef}
              strokeWidth="1.1"
            />
            <circle cx="160" cy="160" r="14" stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="4.8" fill={strokeRef} />
          </>
        )}

        {variant === 'yantra' && (
          <>
            {/* Sacred Mandap Yantra & Bhupura Frame */}
            <circle cx="160" cy="160" r="144" stroke={strokeRef} strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 5" />
            <rect x="44" y="44" width="232" height="232" stroke={strokeRef} strokeOpacity="0.55" strokeWidth="1" />
            <rect
              x="44"
              y="44"
              width="232"
              height="232"
              transform="rotate(45 160 160)"
              stroke={strokeRef}
              strokeOpacity="0.35"
              strokeWidth="0.85"
            />
            <circle cx="160" cy="160" r="112" fill={fillRef} stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="98" stroke={strokeRef} strokeOpacity="0.45" strokeWidth="0.75" />

            {/* 12 Radiating Lotus Petals */}
            {Array.from({ length: 12 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 30} 160 160)`}>
                <path
                  d="M160 48 C172 68 172 86 160 102 C148 86 148 68 160 48 Z"
                  fill={fillRef}
                  stroke={strokeRef}
                  strokeWidth="0.85"
                />
                <circle cx="160" cy="40" r="2" fill={strokeRef} fillOpacity="0.7" />
              </g>
            ))}

            {/* Sacred Shatkona (Interlocking Triangles) */}
            <polygon points="160,82 227,198 93,198" fill={fillRef} stroke={strokeRef} strokeWidth="1.2" />
            <polygon points="160,238 227,122 93,122" fill={fillRef} stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="22" stroke={strokeRef} strokeWidth="1.1" />
            <path d="M160 144 L176 160 L160 176 L144 160 Z" stroke={strokeRef} strokeWidth="1.1" />
            <circle cx="160" cy="160" r="4.5" fill={strokeRef} />
          </>
        )}

        {variant === 'chakra' && (
          <>
            {/* Cuttack Tarakasi Filigree Rosette Mandala */}
            <circle cx="160" cy="160" r="144" stroke={strokeRef} strokeOpacity="0.38" strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="160" cy="160" r="132" stroke={strokeRef} strokeWidth="1.15" />
            <circle cx="160" cy="160" r="118" stroke={strokeRef} strokeOpacity="0.4" strokeWidth="0.8" />

            {/* 12 Overlapping Filigree Circles (masked outside core r=62) */}
            <g mask={`url(#${chakraMaskId})`}>
              {Array.from({ length: 12 }).map((_, idx) => (
                <g key={idx} transform={`rotate(${idx * 30} 160 160)`}>
                  <circle cx="160" cy="104" r="42" stroke={strokeRef} strokeOpacity="0.55" strokeWidth="0.85" />
                  <circle cx="160" cy="36" r="2.1" fill={strokeRef} fillOpacity="0.7" />
                </g>
              ))}
            </g>

            <circle cx="160" cy="160" r="62" fill={fillRef} stroke={strokeRef} strokeWidth="1.15" />
            {Array.from({ length: 8 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 45} 160 160)`}>
                <path
                  d="M160 102 C169 118 169 134 160 148 C151 134 151 118 160 102 Z"
                  fill={fillRef}
                  stroke={strokeRef}
                  strokeWidth="0.85"
                />
              </g>
            ))}
            <circle cx="160" cy="160" r="14" stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="4.5" fill={strokeRef} />
          </>
        )}

        {variant === 'torana' && (
          <>
            {/* Kalinga Octagonal Star & Stippled Heritage Mandala */}
            <circle cx="160" cy="160" r="144" stroke={strokeRef} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="160" cy="160" r="130" stroke={strokeRef} strokeOpacity="0.5" strokeWidth="0.9" />
            <circle cx="160" cy="160" r="102" fill={fillRef} stroke={strokeRef} strokeWidth="1.1" />

            {/* 24 Perimeter Zari Beads */}
            {Array.from({ length: 24 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 15} 160 160)`}>
                <circle
                  cx="160"
                  cy="22"
                  r={idx % 2 === 0 ? 2.2 : 1.3}
                  fill={strokeRef}
                  fillOpacity={idx % 2 === 0 ? 0.8 : 0.45}
                />
              </g>
            ))}

            {/* Triple Rotated Squares (12-Pointed Sacred Star) */}
            {[0, 30, 60].map((rot) => (
              <rect
                key={rot}
                x="88"
                y="88"
                width="144"
                height="144"
                transform={`rotate(${rot} 160 160)`}
                stroke={strokeRef}
                strokeOpacity={rot === 30 ? 0.85 : 0.55}
                strokeWidth="1"
              />
            ))}

            <circle cx="160" cy="160" r="44" stroke={strokeRef} strokeWidth="1.15" />
            <path d="M160 124 L196 160 L160 196 L124 160 Z" fill={fillRef} stroke={strokeRef} strokeWidth="1.1" />
            <circle cx="160" cy="160" r="4.8" fill={strokeRef} />
          </>
        )}

        {variant === 'padma' && (
          <>
            {/* 16-Petal Sacred Padma Lotus & Ashtalakshmi Star Mandala */}
            <circle cx="160" cy="160" r="146" stroke={strokeRef} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 5" />
            <circle cx="160" cy="160" r="134" stroke={strokeRef} strokeWidth="1.15" />
            <circle cx="160" cy="160" r="122" stroke={strokeRef} strokeOpacity="0.4" strokeWidth="0.75" />

            {/* Outer 16 Delicate Lotus Petals terminating cleanly on r=78 */}
            {Array.from({ length: 16 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 22.5} 160 160)`}>
                <path
                  d="M160 28 C172 48 172 64 160 82 C148 64 148 48 160 28 Z"
                  fill={idx % 2 === 0 ? fillRef : 'none'}
                  stroke={strokeRef}
                  strokeOpacity="0.7"
                  strokeWidth="0.85"
                />
                <circle cx="160" cy="20" r="1.8" fill={strokeRef} fillOpacity="0.7" />
              </g>
            ))}

            {/* Inner 8-Pointed Ashtalakshmi Star */}
            <circle cx="160" cy="160" r="78" fill={fillRef} stroke={strokeRef} strokeOpacity="0.6" strokeWidth="1" />
            <rect x="108" y="108" width="104" height="104" stroke={strokeRef} strokeWidth="1.1" />
            <rect
              x="108"
              y="108"
              width="104"
              height="104"
              transform="rotate(45 160 160)"
              stroke={strokeRef}
              strokeWidth="1.1"
            />

            {/* Inner 8 Petals & Sacred Bindu */}
            {Array.from({ length: 8 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 45} 160 160)`}>
                <path
                  d="M160 112 C167 126 167 138 160 150 C153 138 153 126 160 112 Z"
                  fill={fillRef}
                  stroke={strokeRef}
                  strokeOpacity="0.65"
                  strokeWidth="0.75"
                />
              </g>
            ))}
            <circle cx="160" cy="160" r="13" stroke={strokeRef} strokeWidth="1.2" />
            <circle cx="160" cy="160" r="4.8" fill={strokeRef} />
          </>
        )}
      </svg>
    </div>
  );
}
