import { MediaSlot } from "@/components/MediaSlot";
import React from "react";
import {
  GeometricMandala,
  HeaderBackgroundMandala,
  PageHeaderMandala,
  SacredZariDivider,
} from "./PageHeaderArt";

export interface PageHeaderMediaItem {
  src: string;
  poster?: string;
  type?: "image" | "video";
  aspect?: "portrait" | "landscape" | "square";
  alt?: string;
  objectPosition?: string;
}

export interface PageHeaderProps {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  actions?: React.ReactNode;
  media?: PageHeaderMediaItem[];
  mandala?: PageHeaderMandala;
  fullHeight?: boolean;
  hasBreadcrumbs?: boolean;
  children?: React.ReactNode;
  className?: string;
  /** Retained for prop compatibility; all pages render with a uniform framed masthead width. */
  maxWidth?: "4xl" | "5xl" | "6xl" | "7xl";
}

function PageHeaderMediaShowcase({ media }: { media: PageHeaderMediaItem[] }) {
  const validItems = media.filter((item) => Boolean(item.src));
  if (validItems.length === 0) return null;

  // 3+ items: precision-aligned 3-frame editorial bento (1 tall portrait + 2 stacked landscapes)
  if (validItems.length >= 3) {
    const portraitIdx = validItems.findIndex(
      (item) => item.aspect === "portrait",
    );
    const portraitItem =
      portraitIdx >= 0 ? validItems[portraitIdx] : validItems[0];
    const remaining = validItems.filter(
      (_, idx) => idx !== (portraitIdx >= 0 ? portraitIdx : 0),
    );
    const topRight = remaining[0];
    const bottomRight = remaining[1];

    return (
      <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 border border-[var(--color-accent)]/25 translate-x-1.5 translate-y-1.5"
        />
        <div className="relative border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-2.5 sm:p-3">
          <div className="grid grid-cols-2 grid-rows-2 gap-2.5">
            <div className="col-start-1 row-start-1 row-span-2 h-full min-h-[210px]">
              <MediaSlot
                type={portraitItem.type}
                src={portraitItem.src}
                poster={portraitItem.poster}
                fillContainer
                priority
                objectPosition={portraitItem.objectPosition || "object-center"}
                sizes="(max-width: 1024px) 45vw, 210px"
                alt={portraitItem.alt || "Deepak Photo Films Featured Portrait"}
              />
            </div>

            {topRight && (
              <div className="col-start-2 row-start-1">
                <MediaSlot
                  type={topRight.type}
                  src={topRight.src}
                  poster={topRight.poster}
                  aspectRatio="3/2"
                  priority
                  objectPosition={topRight.objectPosition || "object-center"}
                  sizes="(max-width: 1024px) 45vw, 210px"
                  alt={topRight.alt || "Deepak Photo Films Wedding Moment"}
                />
              </div>
            )}

            {bottomRight && (
              <div className="col-start-2 row-start-2">
                <MediaSlot
                  type={bottomRight.type}
                  src={bottomRight.src}
                  poster={bottomRight.poster}
                  aspectRatio="3/2"
                  objectPosition={bottomRight.objectPosition || "object-center"}
                  sizes="(max-width: 1024px) 45vw, 210px"
                  alt={bottomRight.alt || "Deepak Photo Films Heritage Still"}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2 items: locked equal-height diptych
  if (validItems.length === 2) {
    const [rawFirst, rawSecond] = validItems;
    const bothPortrait =
      rawFirst.aspect === "portrait" && rawSecond.aspect === "portrait";
    const bothLandscape =
      rawFirst.aspect === "landscape" && rawSecond.aspect === "landscape";
    // Ensure landscape always takes the wider col-span-7 slot when mixed
    const first =
      !bothPortrait && !bothLandscape && rawFirst.aspect === "portrait"
        ? rawSecond
        : rawFirst;
    const second = first === rawFirst ? rawSecond : rawFirst;

    return (
      <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 border border-[var(--color-accent)]/25 translate-x-1.5 translate-y-1.5"
        />
        <div className="relative border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-2.5 sm:p-3">
          {bothPortrait ? (
            <div className="grid grid-cols-2 gap-2.5">
              <MediaSlot
                type={first.type}
                src={first.src}
                poster={first.poster}
                aspectRatio="3/4"
                priority
                objectPosition={first.objectPosition || "object-center"}
                sizes="(max-width: 1024px) 45vw, 210px"
                alt={first.alt || "Deepak Photo Films Featured Work"}
              />
              <MediaSlot
                type={second.type}
                src={second.src}
                poster={second.poster}
                aspectRatio="3/4"
                objectPosition={second.objectPosition || "object-center"}
                sizes="(max-width: 1024px) 45vw, 210px"
                alt={second.alt || "Deepak Photo Films Featured Work"}
              />
            </div>
          ) : bothLandscape ? (
            <div className="grid grid-cols-1 gap-2.5">
              <MediaSlot
                type={first.type}
                src={first.src}
                poster={first.poster}
                aspectRatio="16/9"
                priority
                objectPosition={first.objectPosition || "object-center"}
                sizes="(max-width: 1024px) 90vw, 400px"
                alt={first.alt || "Deepak Photo Films Featured Work"}
              />
              <MediaSlot
                type={second.type}
                src={second.src}
                poster={second.poster}
                aspectRatio="16/9"
                objectPosition={second.objectPosition || "object-center"}
                sizes="(max-width: 1024px) 90vw, 400px"
                alt={second.alt || "Deepak Photo Films Featured Work"}
              />
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-2.5 h-[200px] sm:h-[235px]">
              <div className="col-span-7 h-full">
                <MediaSlot
                  type={first.type}
                  src={first.src}
                  poster={first.poster}
                  fillContainer
                  priority
                  objectPosition={first.objectPosition || "object-center"}
                  sizes="(max-width: 1024px) 58vw, 260px"
                  alt={first.alt || "Deepak Photo Films Featured Work"}
                />
              </div>
              <div className="col-span-5 h-full">
                <MediaSlot
                  type={second.type}
                  src={second.src}
                  poster={second.poster}
                  fillContainer
                  objectPosition={second.objectPosition || "object-center"}
                  sizes="(max-width: 1024px) 42vw, 180px"
                  alt={second.alt || "Deepak Photo Films Featured Work"}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 1 item: single framed showcase
  const single = validItems[0];
  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 border border-[var(--color-accent)]/25 translate-x-1.5 translate-y-1.5"
      />
      <div className="relative border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-2.5 sm:p-3">
        <MediaSlot
          type={single.type}
          src={single.src}
          poster={single.poster}
          aspectRatio={single.aspect === "portrait" ? "4/5" : "16/10"}
          priority
          objectPosition={single.objectPosition || "object-center"}
          sizes="(max-width: 1024px) 90vw, 400px"
          alt={single.alt || "Deepak Photo Films Showcase"}
        />
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  eyebrow,
  description,
  align = "left",
  actions,
  media,
  mandala = "padma",
  fullHeight = true,
  hasBreadcrumbs = true,
  children,
  className = "",
}: PageHeaderProps) {
  const hasMedia = Boolean(media && media.some((m) => Boolean(m.src)));
  const isCenter = align === "center";
  const heightClasses = fullHeight
    ? hasBreadcrumbs
      ? "min-h-[calc(100svh-6.75rem)]"
      : "min-h-[calc(100svh-4rem)]"
    : "";

  return (
    <header
      className={`relative w-full ${heightClasses} flex flex-col justify-between px-6 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14 border-b border-[var(--color-border)] bg-gradient-to-br from-[var(--color-bg-primary)] via-[var(--color-bg-secondary)] to-[var(--color-bg-warm-parchment)] overflow-hidden ${className}`}
    >
      {/* Subtle Single-Tone Ambient Konark Mandala Watermark */}
      <HeaderBackgroundMandala className="absolute -right-24 -top-24 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] lg:w-[500px] lg:h-[500px] text-[var(--color-accent)] opacity-[0.06]" />
      {/* Centered 100svh Responsive Editorial Masthead */}
      <div className="max-w-6xl w-full mx-auto relative z-10 my-auto flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Primary Editorial Masthead Column */}
          <div
            className={`lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 ${
              isCenter ? "text-center" : "text-left"
            }`}
          >
            <div className="space-y-4">
              {eyebrow && (
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 border border-[var(--color-accent)]/35 bg-[var(--color-bg-primary)]/85 text-[10px] sm:text-[11px] font-body uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold ${
                    isCenter ? "mx-auto" : ""
                  }`}
                >
                  {eyebrow}
                </div>
              )}

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] xl:text-[3.35rem] text-[var(--color-highlight)] leading-[1.1] tracking-tight">
                {title}
              </h1>

              <SacredZariDivider align={align} className="pt-0.5" />

              {description && (
                <p
                  className={`font-body text-[15px] sm:text-base lg:text-[17px] text-[var(--color-text-muted)] leading-[1.7] max-w-[54ch] ${
                    isCenter ? "mx-auto" : ""
                  }`}
                >
                  {description}
                </p>
              )}
            </div>

            {actions && (
              <div
                className={`pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 ${
                  isCenter ? "justify-center" : "justify-start"
                }`}
              >
                {actions}
              </div>
            )}
          </div>

          {/* Right Visual Column: Curated Media Collage OR Geometric Sacred Mandala */}
          <div className="lg:col-span-5 min-w-0 w-full flex items-center justify-center">
            {hasMedia && media ? (
              <PageHeaderMediaShowcase media={media} />
            ) : (
              <GeometricMandala variant={mandala} />
            )}
          </div>
        </div>
      </div>

      {children && (
        <div className="max-w-7xl w-full mx-auto relative z-10 mt-8 pt-6 border-t border-[var(--color-border)]/75">
          {children}
        </div>
      )}
    </header>
  );
}
