import { Fragment, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Lock, X } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const EASE = [0.22, 1, 0.36, 1];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function CaseStudyList({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost mb-2.5">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-text-ghost mt-2 shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Accessible project case study overlay:
 * single scrollable dialog (<640px full-screen 100dvh sheet), sticky header/footer,
 * focus trap, focus return, enter/exit motion, and Lenis/body scroll lock.
 */
export default function ProjectCaseStudyModal({ project, onClose }) {
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    const isOpen = Boolean(project);

    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current = document.activeElement;
    } else if (!isOpen && wasOpenRef.current) {
      const target = previousFocusRef.current;
      previousFocusRef.current = null;
      if (target && typeof target.focus === 'function') {
        requestAnimationFrame(() => target.focus());
      }
    }
    wasOpenRef.current = isOpen;
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    stop();
    const root = document.documentElement;
    const prevHtmlOverflow = root.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      panelRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = Array.from(panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const onPanel = document.activeElement === panelRef.current;

      if (e.shiftKey) {
        if (onPanel || document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (onPanel || !panelRef.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      start();
      root.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, stop, start]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <m.div
          key="case-study-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[10000] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-hidden overscroll-contain"
        >
          <m.div
            key={project.id}
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-[100dvh] sm:h-auto max-h-[100dvh] sm:max-h-[90vh] sm:max-w-[880px] flex flex-col overflow-hidden rounded-none sm:rounded-[2rem] border-0 sm:border sm:border-border-primary bg-background text-left shadow-2xl outline-none"
          >
            {/* Sticky Header */}
            <header className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-border-primary bg-background">
              <div className="min-w-0">
                <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost">
                  {project.status}
                </span>
                <h3
                  id="case-study-title"
                  className="font-serif text-xl sm:text-2xl font-medium text-foreground tracking-tight leading-snug line-clamp-2 sm:truncate mt-0.5"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="focus-ring btn-press shrink-0 w-9 h-9 rounded-full border border-border-primary bg-background text-text-ghost hover:text-foreground hover:border-border-secondary flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain modal-scrollbar px-5 sm:px-8 py-5 sm:py-6 space-y-6 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-secondary"
            >
              <p className="text-sm sm:text-base text-text-dim leading-relaxed font-normal">
                {project.problem || project.summary || project.description}
              </p>

              {/* Visual: Screenshot or Dotted Flow Fallback */}
              <div className="aspect-[16/10] w-full sm:max-w-[576px] sm:mx-auto overflow-hidden rounded-2xl border border-border-primary bg-foreground/[0.03]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className={`w-full h-full object-cover ${project.imagePosition || 'object-center'}`}
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-wrap content-center items-center justify-center gap-2 p-6"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  >
                    {(project.flow || []).map((step, i) => (
                      <Fragment key={step}>
                        {i > 0 && <ArrowRight className="h-3.5 w-3.5 text-text-ghost" aria-hidden="true" />}
                        <span className="rounded-lg border border-border-primary bg-background px-3 py-1.5 font-mono text-xs text-foreground shadow-sm">
                          {step}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>

              {/* Architecture Flow */}
              {project.flow?.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost mb-2.5">
                    Architecture Flow
                  </h4>
                  <div className="rounded-2xl border border-border-primary bg-foreground/[0.02] dark:bg-foreground/[0.04] p-3.5 flex flex-wrap items-center gap-2">
                    {project.flow.map((step, idx) => (
                      <Fragment key={step}>
                        {idx > 0 && <ArrowRight size={13} className="text-text-ghost shrink-0" aria-hidden="true" />}
                        <span className="px-2.5 py-1 rounded-lg border border-border-primary bg-background font-mono text-[11px] text-foreground font-medium">
                          {step}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              )}

              <CaseStudyList
                title={project.engineering?.length > 0 ? 'Key Features' : 'Highlights'}
                items={project.highlights}
              />
              <CaseStudyList title="Engineering Decisions" items={project.engineering} />
              <CaseStudyList title="Outcomes" items={project.outcomes} />

              {/* Complete Tech Stack */}
              {project.tech?.length > 0 && (
                <div className="pt-4 border-t border-border-primary">
                  <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost mb-2.5">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full bg-foreground/[0.03] dark:bg-foreground/[0.05] border border-border-primary text-xs font-medium text-text-dim"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <footer className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-border-primary bg-background">
              <button
                type="button"
                onClick={onClose}
                className="focus-ring btn-press inline-flex h-11 items-center px-4 rounded-xl border border-border-primary bg-background text-sm font-medium text-foreground hover:bg-foreground/5 hover:border-border-secondary transition-colors cursor-pointer"
              >
                Close
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring btn-press inline-flex h-11 items-center gap-2 px-4 rounded-xl border border-border-primary bg-background text-sm font-medium text-foreground hover:bg-foreground/5 hover:border-border-secondary transition-colors"
                  >
                    <img src="/icons/github.svg" alt="" aria-hidden="true" width="16" height="16" className="w-4 h-4 object-contain dark:invert" />
                    Source Code <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : !project.liveUrl ? (
                  <span className="inline-flex h-11 items-center gap-1.5 px-3.5 rounded-xl bg-muted border border-border-primary text-xs font-medium text-text-ghost">
                    <Lock size={13} aria-hidden="true" /> Repository on Request
                  </span>
                ) : null}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring btn-press inline-flex h-11 items-center gap-1.5 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </footer>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
