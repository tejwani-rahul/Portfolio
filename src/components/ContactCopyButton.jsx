import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

const EMAIL = 'rahul.tejwani.456@gmail.com';
const EASE = [0.22, 1, 0.36, 1];

/**
 * Always-visible email pill that copies the address on click/tap.
 */
export default function ContactCopyButton() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      markCopied();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        markCopied();
      } catch {
        // Ignore clipboard fallback errors
      }
      document.body.removeChild(ta);
    }
  };

  const iconTransition = { duration: prefersReducedMotion ? 0 : 0.2, ease: EASE };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email copied' : `Copy ${EMAIL}`}
      className="focus-ring inline-flex h-11 w-full sm:w-auto max-w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-foreground px-3.5 sm:px-5 text-sm font-medium text-background shadow-sm transition-opacity duration-300 hover:opacity-90"
    >
      <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
        <AnimatePresence initial={false} mode="wait">
          {copied ? (
            <m.span
              key="check"
              initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
              transition={iconTransition}
              className="inline-flex"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
            </m.span>
          ) : (
            <m.span
              key="copy"
              initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
              transition={iconTransition}
              className="inline-flex"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
            </m.span>
          )}
        </AnimatePresence>
      </span>
      <span aria-live="polite" className="min-w-0 truncate font-mono text-[11px] min-[380px]:text-xs sm:text-[13px]">
        {copied ? 'Email copied' : EMAIL}
      </span>
    </button>
  );
}
