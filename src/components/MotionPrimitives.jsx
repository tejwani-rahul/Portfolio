import { motion, useReducedMotion } from 'motion/react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function FadeIn({ children, delay = 0, duration = 0.8, className }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div data-entrance className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-entrance
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleUnblur({ children, delay = 0, duration = 0.65, className }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div data-entrance className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-entrance
      initial={{ scale: 0.96 }}
      animate={{ scale: 1 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'center' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
