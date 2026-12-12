'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { m, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import {
  HeroImage,
  HeroImageAspect,
  heroImages as defaultHeroImages,
} from '@/config/hero';

interface HeroMasonryProps {
  images?: HeroImage[];
  className?: string;
}

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;
const CYCLE_INTERVAL_MS = 2500;
const DISSOLVE_DURATION_SEC = 1.45;
const KEN_BURNS_CLASSES = ['hero-kb-0', 'hero-kb-1', 'hero-kb-2', 'hero-kb-3'] as const;

/**
 * 5-Slot Mixed-Orientation Editorial Bento Specification:
 * - Slots 0 & 4 are landscape; Slots 1, 2 & 3 are portrait.
 * - Mobile / Tablet (< 1024px): 2-col compact packed mosaic:
 *     Row 1: Slot 1 (3:4) | Slot 2 (3:4)
 *     Rows 2-3: Slot 3 (tall portrait, row-span-2 h-full) | Slot 0 (3:2) stacked over Slot 4 (3:2)
 * - Desktop (lg+, 12 cols × 6 rows = 72/72 cells packed, fits single viewport):
 *     Rows 1-3: Slot 0 (7×3 landscape) | Rows 1-4: Slot 1 (5×4 tall portrait)
 *     Rows 4-6: Slot 2 (4×3 portrait) | Slot 3 (3×3 portrait) | Rows 5-6: Slot 4 (5×2 landscape)
 */
interface BentoSlotConfig {
  aspect: HeroImageAspect;
  gridClass: string;
  sizes: string;
  defaultPosition: string;
  isLcpAnchor?: boolean;
}

const BENTO_SLOTS: readonly BentoSlotConfig[] = [
  {
    // Slot 0: Primary Wide Anchor Landscape
    aspect: 'landscape',
    gridClass:
      'col-start-2 col-span-1 row-start-2 aspect-[3/2] lg:col-start-1 lg:col-span-7 lg:row-start-1 lg:row-span-3 lg:aspect-auto lg:h-full',
    sizes: '(max-width: 640px) 46vw, (max-width: 1024px) 270px, 340px',
    defaultPosition: 'object-center',
    isLcpAnchor: true,
  },
  {
    // Slot 1: Tall Feature Portrait
    aspect: 'portrait',
    gridClass:
      'col-start-1 col-span-1 row-start-1 aspect-[3/4] lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-4 lg:aspect-auto lg:h-full',
    sizes: '(max-width: 640px) 46vw, (max-width: 1024px) 270px, 240px',
    defaultPosition: 'object-top',
    isLcpAnchor: true,
  },
  {
    // Slot 2: Secondary Portrait
    aspect: 'portrait',
    gridClass:
      'col-start-2 col-span-1 row-start-1 aspect-[3/4] lg:col-start-1 lg:col-span-4 lg:row-start-4 lg:row-span-3 lg:aspect-auto lg:h-full',
    sizes: '(max-width: 640px) 46vw, (max-width: 1024px) 270px, 195px',
    defaultPosition: 'object-top',
  },
  {
    // Slot 3: Accent Portrait
    aspect: 'portrait',
    gridClass:
      'col-start-1 col-span-1 row-start-2 row-span-2 h-full lg:col-start-5 lg:col-span-3 lg:row-start-4 lg:row-span-3 lg:h-full',
    sizes: '(max-width: 640px) 46vw, (max-width: 1024px) 270px, 150px',
    defaultPosition: 'object-top',
  },
  {
    // Slot 4: Closing Landscape Accent
    aspect: 'landscape',
    gridClass:
      'col-start-2 col-span-1 row-start-3 aspect-[3/2] lg:col-start-8 lg:col-span-5 lg:row-start-5 lg:row-span-2 lg:aspect-auto lg:h-full',
    sizes: '(max-width: 640px) 46vw, (max-width: 1024px) 270px, 240px',
    defaultPosition: 'object-center',
  },
];

// Staggered editorial eye-path: Landscape A -> Portrait 1 -> Portrait 2 -> Landscape B -> Portrait 3
const CADENCE_ORDER = [0, 1, 2, 4, 3] as const;

function getNormalizedAspect(image: HeroImage): HeroImageAspect {
  return image.aspect === 'landscape' ? 'landscape' : 'portrait';
}

function buildInitialIndices(images: HeroImage[]): number[] {
  const total = images.length;
  if (total === 0) return [0, 0, 0, 0, 0];

  const used = new Set<number>();
  const result: number[] = [];

  for (const slot of BENTO_SLOTS) {
    let chosen = images.findIndex(
      (img, idx) => !used.has(idx) && getNormalizedAspect(img) === slot.aspect
    );

    if (chosen === -1) {
      chosen = images.findIndex((_, idx) => !used.has(idx));
    }

    if (chosen === -1) {
      chosen = result.length % total;
    }

    used.add(chosen);
    result.push(chosen);
  }

  return result;
}

function pickNextSlotIndex(
  images: HeroImage[],
  currentIndices: number[],
  slotIndex: number
): number {
  const total = images.length;
  const currentIdx = currentIndices[slotIndex];
  if (total <= 1) return currentIdx;

  const targetAspect = BENTO_SLOTS[slotIndex].aspect;
  const activeIndices = new Set(currentIndices);
  const activeSrcs = new Set(
    currentIndices.map((idx) => images[idx]?.src).filter(Boolean)
  );

  // Search round-robin after currentIdx for an unused image matching this slot's orientation
  for (let offset = 1; offset < total; offset++) {
    const candidateIdx = (currentIdx + offset) % total;
    const candidate = images[candidateIdx];
    if (!candidate) continue;
    if (getNormalizedAspect(candidate) !== targetAspect) continue;
    if (activeIndices.has(candidateIdx) || activeSrcs.has(candidate.src)) continue;
    return candidateIdx;
  }

  return currentIdx;
}

interface FrameLayer {
  image: HeroImage;
  version: number;
  ready: boolean;
}

interface SlideImageProps {
  image: HeroImage;
  locale: string;
  version: number;
  isPending: boolean;
  sizes: string;
  isLcpAnchor: boolean;
  isPrimaryPreload: boolean;
  isInitialMount: boolean;
  defaultPosition: string;
  onLayerReady: (version: number, isPending: boolean) => void;
}

function SlideImage({
  image,
  locale,
  version,
  isPending,
  sizes,
  isLcpAnchor,
  isPrimaryPreload,
  isInitialMount,
  defaultPosition,
  onLayerReady,
}: SlideImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const firedForSrcRef = useRef<string | null>(null);

  const signalReady = useCallback(() => {
    if (firedForSrcRef.current === image.src) return;
    firedForSrcRef.current = image.src;
    onLayerReady(version, isPending);
  }, [image.src, version, isPending, onLayerReady]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      signalReady();
    }
  }, [signalReady]);

  const resolvedAlt =
    locale === 'or'
      ? image.altOr || image.alt || `${siteConfig.nameOr} — ${siteConfig.taglineOr}`
      : image.alt || `${siteConfig.shortName} — ${siteConfig.tagline}`;

  return (
    <Image
      ref={imgRef}
      src={image.src}
      alt={resolvedAlt}
      fill
      sizes={sizes}
      preload={isInitialMount && isPrimaryPreload}
      loading={isInitialMount ? 'eager' : 'lazy'}
      fetchPriority={isInitialMount && isLcpAnchor ? 'high' : undefined}
      onLoad={signalReady}
      className={`object-cover w-full h-full select-none ${image.objectPosition || defaultPosition}`}
    />
  );
}

interface MasonryFrameProps {
  image: HeroImage;
  locale: string;
  slotIndex: number;
  slot: BentoSlotConfig;
  isPaused: boolean;
  prefersReducedMotion: boolean;
}

function MasonryFrame({
  image,
  locale,
  slotIndex,
  slot,
  isPaused,
  prefersReducedMotion,
}: MasonryFrameProps) {
  const [prevSrc, setPrevSrc] = useState(image.src);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [displayed, setDisplayed] = useState<FrameLayer>(() => ({
    image,
    version: 0,
    ready: true,
  }));
  const [pending, setPending] = useState<FrameLayer | null>(null);

  // Queue incoming image underneath an invisible layer until decoded, preventing blank flashes
  if (image.src !== prevSrc) {
    setPrevSrc(image.src);
    if (image.src !== displayed.image.src) {
      const nextVersion = Math.max(displayed.version, pending?.version ?? 0) + 1;
      setPending({
        image,
        version: nextVersion,
        ready: false,
      });
    }
  }

  const handleLayerReady = useCallback((version: number, isPending: boolean) => {
    if (version === 0) {
      setInitialLoaded((prev) => (prev ? prev : true));
    }
    if (isPending) {
      setPending((prev) =>
        prev && prev.version === version && !prev.ready ? { ...prev, ready: true } : prev
      );
    }
  }, []);

  const promotePending = useCallback((layer: FrameLayer) => {
    setDisplayed({ ...layer, ready: true });
    setPending((prev) => (prev && prev.version === layer.version ? null : prev));
  }, []);

  const layers: Array<{ layer: FrameLayer; isPending: boolean }> = [
    { layer: displayed, isPending: false },
    ...(pending ? [{ layer: pending, isPending: true }] : []),
  ];

  return (
    <div
      className={`group relative min-w-0 min-h-0 w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-xs transition-colors duration-500 hover:border-[var(--color-accent)] ${slot.gridClass}`}
    >
      {/* Initial Chandan-Zari skeleton shimmer (unmounts cleanly once frame 0 image paints) */}
      {!initialLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 overflow-hidden bg-[var(--color-bg-secondary)] pointer-events-none"
        >
          <div className="hero-skeleton-sheen absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-bg-tertiary)]/80 to-transparent will-change-transform" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 block w-2 h-2 rotate-45 border border-[var(--color-accent)]/30" />
        </div>
      )}

      {layers.map(({ layer, isPending }) => {
        const kbClass =
          KEN_BURNS_CLASSES[(layer.version + slotIndex) % KEN_BURNS_CLASSES.length];
        const targetOpacity = !isPending ? 1 : layer.ready ? 1 : 0;

        if (prefersReducedMotion) {
          return (
            <div
              key={layer.version}
              style={{ opacity: targetOpacity }}
              onTransitionEnd={() => {
                if (isPending && layer.ready) promotePending(layer);
              }}
              className="absolute inset-0 w-full h-full transition-opacity duration-300"
            >
              <SlideImage
                image={layer.image}
                locale={locale}
                version={layer.version}
                isPending={isPending}
                sizes={slot.sizes}
                isLcpAnchor={Boolean(slot.isLcpAnchor)}
                isPrimaryPreload={slotIndex === 0}
                isInitialMount={layer.version === 0}
                defaultPosition={slot.defaultPosition}
                onLayerReady={handleLayerReady}
              />
            </div>
          );
        }

        return (
          <m.div
            key={layer.version}
            initial={{ opacity: layer.version === 0 ? 1 : 0 }}
            animate={{ opacity: targetOpacity }}
            transition={{ duration: DISSOLVE_DURATION_SEC, ease: EASE_CINEMA }}
            onAnimationComplete={() => {
              if (isPending && layer.ready) {
                promotePending(layer);
              }
            }}
            className="absolute inset-0 w-full h-full"
          >
            <div
              style={{
                animationPlayState: isPaused ? 'paused' : 'running',
                backfaceVisibility: 'hidden',
              }}
              className={`relative w-full h-full will-change-transform ${
                layer.ready ? kbClass : 'scale-[1.03]'
              }`}
            >
              <SlideImage
                image={layer.image}
                locale={locale}
                version={layer.version}
                isPending={isPending}
                sizes={slot.sizes}
                isLcpAnchor={Boolean(slot.isLcpAnchor)}
                isPrimaryPreload={slotIndex === 0}
                isInitialMount={layer.version === 0}
                defaultPosition={slot.defaultPosition}
                onLayerReady={handleLayerReady}
              />
            </div>
          </m.div>
        );
      })}

      {/* Subtle warm darkroom vignette + hairline inner bezel */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#140A0C]/25 via-transparent to-transparent z-10" />
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-[var(--color-bg-primary)]/20 z-10" />
    </div>
  );
}

export function HeroMasonry({ images = defaultHeroImages, className = '' }: HeroMasonryProps) {
  const imageList = useMemo(() => {
    return images && images.length > 0 ? images : defaultHeroImages;
  }, [images]);

  const poolKey = useMemo(
    () => imageList.map((img) => `${img.src}:${img.aspect ?? 'portrait'}`).join('|'),
    [imageList]
  );

  return <HeroMasonryStage key={poolKey} imageList={imageList} className={className} />;
}

function HeroMasonryStage({
  imageList,
  className = '',
}: {
  imageList: HeroImage[];
  className?: string;
}) {
  const locale = useLocale();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [slotIndices, setSlotIndices] = useState<number[]>(() =>
    buildInitialIndices(imageList)
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);

  // Determine which slots actually have spare unshown images in their orientation pool
  const cyclableSlots = useMemo(() => {
    const portraitCount = imageList.filter((img) => getNormalizedAspect(img) === 'portrait').length;
    const landscapeCount = imageList.filter((img) => getNormalizedAspect(img) === 'landscape').length;

    return CADENCE_ORDER.filter((slotIdx) => {
      const slotAspect = BENTO_SLOTS[slotIdx].aspect;
      return slotAspect === 'portrait' ? portraitCount > 3 : landscapeCount > 2;
    });
  }, [imageList]);

  const canCycle = cyclableSlots.length > 0;

  // Pause when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause when scrolled out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stepRef = useRef(0);

  const advanceNextSlot = useCallback(() => {
    if (cyclableSlots.length === 0) return;
    const targetSlot = cyclableSlots[stepRef.current % cyclableSlots.length];
    stepRef.current += 1;

    setSlotIndices((prev) => {
      const nextIdx = pickNextSlotIndex(imageList, prev, targetSlot);
      if (nextIdx === prev[targetSlot]) return prev;
      const updated = [...prev];
      updated[targetSlot] = nextIdx;
      return updated;
    });
  }, [cyclableSlots, imageList]);

  const isPaused = isHovered || isTabHidden || !isInViewport;
  const isAutoPlaying = canCycle && !prefersReducedMotion && !isPaused;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(advanceNextSlot, CYCLE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, advanceNextSlot]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full max-w-[540px] lg:max-w-none mx-auto ${className}`}
    >
      {/* Subtle Chandan & Zari ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(148,101,0,0.08)_0%,transparent_72%)]"
      />

      {/* Delicate architectural corner Zari ticks framing the 5-tile Bento */}
      <div className="relative z-10">
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -top-1.5 -left-1.5 w-3 h-3 border-t border-l border-[var(--color-accent)]/70 z-20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b border-r border-[var(--color-accent)]/70 z-20"
        />

        {/* 5-Frame Orientation-Matched Bento Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-12 lg:grid-rows-6 lg:gap-3 lg:h-[clamp(420px,calc(100svh-9.5rem),535px)]">
          {BENTO_SLOTS.map((slot, slotIdx) => {
            const img = imageList[slotIndices[slotIdx]] || imageList[0];
            return (
              <MasonryFrame
                key={slotIdx}
                image={img}
                locale={locale}
                slotIndex={slotIdx}
                slot={slot}
                isPaused={isPaused}
                prefersReducedMotion={prefersReducedMotion}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
