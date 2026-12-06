import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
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
    let rafId = 0;

    const destroyLenis = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = () => {
      if (motionQuery.matches || lenisRef.current) return;
      const lenis = new Lenis(LENIS_OPTIONS);
      lenisRef.current = lenis;

      const raf = (time) => {
        if (!lenisRef.current) return;
        lenisRef.current.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    initLenis();

    const handleMotionChange = (e) => {
      if (e.matches) destroyLenis();
      else initLenis();
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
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
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  const value = useMemo(() => ({ stop, start, scrollTo }), [stop, start, scrollTo]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
