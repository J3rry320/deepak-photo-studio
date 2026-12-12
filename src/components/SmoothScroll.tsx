'use client';

import React, { useEffect } from 'react';
import type Lenis from 'lenis';

export interface SmoothScrollProps {
  children: React.ReactNode;
}

/**
 * Global Smooth Scroll Provider powered by Lenis.
 * Deferred past initial paint and pauses rAF when idle or tab-hidden to keep TBT/INP low.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProps) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let isCancelled = false;
    let lenis: Lenis | null = null;
    let rafId: number | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const scheduleIdleStop = () => {
      if (idleTimer !== null) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        if (lenis && !lenis.isScrolling && Math.abs(lenis.velocity) < 0.01) {
          stopLoop();
        }
      }, 1500);
    };

    const tick = (time: number) => {
      if (isCancelled || !lenis || document.hidden) {
        rafId = null;
        return;
      }
      lenis.raf(time);
      if (lenis.isScrolling || Math.abs(lenis.velocity) >= 0.01) {
        rafId = requestAnimationFrame(tick);
      } else {
        scheduleIdleStop();
        rafId = requestAnimationFrame(tick);
      }
    };

    const wakeLoop = () => {
      if (isCancelled || !lenis || document.hidden) return;
      if (idleTimer !== null) clearTimeout(idleTimer);
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) stopLoop();
    };

    const initLenis = async () => {
      const { default: LenisCtor } = await import('lenis');
      if (isCancelled) return;

      lenis = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      window.addEventListener('wheel', wakeLoop, { passive: true });
      window.addEventListener('touchstart', wakeLoop, { passive: true });
      window.addEventListener('keydown', wakeLoop, { passive: true });
      window.addEventListener('scroll', wakeLoop, { passive: true });
      document.addEventListener('visibilitychange', handleVisibility);
    };

    const startTimeout =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => void initLenis(), { timeout: 1200 })
        : setTimeout(() => void initLenis(), 250);

    return () => {
      isCancelled = true;
      if (typeof startTimeout === 'number') {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(startTimeout);
        } else {
          clearTimeout(startTimeout);
        }
      }
      if (idleTimer !== null) clearTimeout(idleTimer);
      stopLoop();
      window.removeEventListener('wheel', wakeLoop);
      window.removeEventListener('touchstart', wakeLoop);
      window.removeEventListener('keydown', wakeLoop);
      window.removeEventListener('scroll', wakeLoop);
      document.removeEventListener('visibilitychange', handleVisibility);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return <>{children}</>;
}

/**
 * Higher-Order Component (HOC) to wrap any page or layout component with smooth scroll behavior.
 */
export function withSmoothScroll<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  return function WithSmoothScrollComponent(props: P) {
    return (
      <SmoothScrollProvider>
        <Component {...props} />
      </SmoothScrollProvider>
    );
  };
}
