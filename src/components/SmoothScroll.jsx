import { useCallback, useEffect, useMemo, useRef } from 'react';
import { SmoothScrollContext } from '../hooks/useSmoothScroll';

const LENIS_OPTIONS = {
  duration: 1.75,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 0.72,
  touchMultiplier: 1.35,
};

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    let rafId = 0;
    let idleId = 0;
    let idleTimer = 0;
    let cancelled = false;

    const destroyLenis = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = async () => {
      if (motionQuery.matches || !pointerQuery.matches || lenisRef.current) return;
      const { default: Lenis } = await import('lenis');
      if (cancelled || motionQuery.matches || !pointerQuery.matches || lenisRef.current) return;
      const lenis = new Lenis(LENIS_OPTIONS);
      lenisRef.current = lenis;

      const raf = (time) => {
        if (!lenisRef.current) return;
        lenisRef.current.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const cancelScheduledInit = () => {
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
        idleId = 0;
      }
      if (idleTimer) {
        window.clearTimeout(idleTimer);
        idleTimer = 0;
      }
    };

    const scheduleInit = () => {
      if (motionQuery.matches || !pointerQuery.matches || lenisRef.current) return;

      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(() => {
          idleId = 0;
          initLenis();
        }, { timeout: 1500 });
      } else {
        idleTimer = window.setTimeout(() => {
          idleTimer = 0;
          initLenis();
        }, 500);
      }
    };

    scheduleInit();

    const syncMode = () => {
      cancelScheduledInit();
      if (motionQuery.matches || !pointerQuery.matches) destroyLenis();
      else scheduleInit();
    };
    motionQuery.addEventListener('change', syncMode);
    pointerQuery.addEventListener('change', syncMode);

    return () => {
      cancelled = true;
      cancelScheduledInit();
      motionQuery.removeEventListener('change', syncMode);
      pointerQuery.removeEventListener('change', syncMode);
      destroyLenis();
    };
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback((target, offset = -96) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(el, { offset });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  const value = useMemo(() => ({ stop, start, scrollTo }), [stop, start, scrollTo]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
