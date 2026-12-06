import { useEffect } from 'react';

/**
 * useScrollAnimations
 * - Delegated mouse spotlight tracking for .bento-card elements via rAF
 */
export function useScrollAnimations() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const card = e.target.closest('.bento-card');
        if (card) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
        }
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
}

export default useScrollAnimations;
