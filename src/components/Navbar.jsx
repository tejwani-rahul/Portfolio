import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { m, useReducedMotion } from 'motion/react';
import { Sun, Moon, Menu, X, Home, FolderOpen, User, Briefcase, Mail } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'projects', label: 'Projects', Icon: FolderOpen },
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'about', label: 'About', Icon: User },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export default function Navbar() {
  const [theme, setTheme] = useState('light');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [pillRect, setPillRect] = useState(null);

  const themeInitializedRef = useRef(false);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef({});
  const prevSectionRef = useRef('home');
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const storedTheme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
      themeInitializedRef.current = true;
      localStorage.setItem('portfolio-theme', storedTheme);
      setTheme(storedTheme);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!themeInitializedRef.current) return;
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useLayoutEffect(() => {
    const sectionChanged = prevSectionRef.current !== activeSection;
    prevSectionRef.current = activeSection;

    const smQuery = window.matchMedia('(min-width: 640px)');

    const measurePill = (animate = false) => {
      if (!smQuery.matches) return;
      const list = listRef.current;
      const activeEl = itemRefs.current[activeSection];
      if (!list || !activeEl) return;
      const listRect = list.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      if (itemRect.width === 0) return;
      setPillRect({
        x: itemRect.left - listRect.left,
        width: itemRect.width,
        animate,
      });
    };

    const snapPill = () => measurePill(false);

    if (smQuery.matches) measurePill(sectionChanged);
    window.addEventListener('resize', snapPill, { passive: true });
    smQuery.addEventListener('change', snapPill);
    const ro =
      smQuery.matches && typeof ResizeObserver !== 'undefined' && listRef.current
        ? new ResizeObserver(snapPill)
        : null;
    if (ro && listRef.current) ro.observe(listRef.current);

    let cancelled = false;
    if (smQuery.matches) {
      document.fonts?.ready?.then(() => {
        if (!cancelled) snapPill();
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', snapPill);
      smQuery.removeEventListener('change', snapPill);
      ro?.disconnect();
    };
  }, [activeSection]);

  const toggleTheme = (e) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const supportsViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function';

    if (!supportsViewTransition || prefersReducedMotion || !e?.currentTarget) {
      setTheme(nextTheme);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty('--theme-cx', `${cx}px`);
    root.style.setProperty('--theme-cy', `${cy}px`);
    root.style.setProperty('--theme-r', `${radius}px`);
    root.dataset.themeAnim = '1';

    const transition = document.startViewTransition(() => {
      root.classList.toggle('dark', nextTheme === 'dark');
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  // Keep the active section synchronized without measuring layout on every scroll.
  useEffect(() => {
    const sectionIds = ['home', 'projects', 'experience', 'about', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const intersectingSections = new Set();

    let observer;
    const observeSections = () => {
      observer?.disconnect();
      intersectingSections.clear();
      const viewportHeight = Math.max(1, window.innerHeight);
      const triggerHeight = Math.min(120, viewportHeight);
      const triggerTop = Math.max(0, Math.round(viewportHeight * 0.35 - triggerHeight / 2));
      const triggerBottom = Math.max(0, viewportHeight - triggerTop - triggerHeight);

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersectingSections.add(entry.target.id);
          else intersectingSections.delete(entry.target.id);
        });

        if (window.scrollY < 48) {
          setActiveSection('home');
          return;
        }

        let currentSection = null;
        sectionIds.forEach((id) => {
          if (intersectingSections.has(id)) currentSection = id;
        });
        if (currentSection) setActiveSection(currentSection);
      }, {
        root: null,
        rootMargin: `-${triggerTop}px 0px -${triggerBottom}px 0px`,
        threshold: 0,
      });

      sections.forEach((section) => observer.observe(section));
    };

    observeSections();
    window.addEventListener('resize', observeSections, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);

  // Close mobile menu on meaningful scroll (>24px to ignore touch micro-scroll), outside pointerdown, or Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const openScrollY = window.scrollY;
    const handleScrollClose = () => {
      if (Math.abs(window.scrollY - openScrollY) > 24) {
        setIsMobileMenuOpen(false);
      }
    };
    const handleOutsidePointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener('scroll', handleScrollClose, { passive: true });
    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScrollClose);
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleNavLinkClick = (e, id) => {
    e.preventDefault();
    scrollTo(`#${id}`, id === 'home' ? 0 : -88);
    setIsMobileMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="fixed left-0 right-0 top-6 z-50 px-4 pointer-events-none">
      <div className="mx-auto w-full sm:w-fit max-w-full pointer-events-auto">
        <div className="flex items-center justify-between sm:justify-center gap-1 rounded-full border border-border-primary bg-background/90 backdrop-blur-md p-1.5 shadow-sm">
          {/* Compact mobile brand button (< 640px) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home', 0);
              setIsMobileMenuOpen(false);
            }}
            aria-label="Rahul Raja Home"
            className="sm:hidden focus-ring inline-flex min-h-[38px] items-center gap-2.5 pr-3 rounded-full text-[13px] font-medium text-foreground touch-manipulation"
          >
            <span className="w-[38px] h-[38px] rounded-full border border-border-primary bg-background flex items-center justify-center font-semibold text-[13px]">
              R
            </span>
            <span className="tracking-tight font-medium">Rahul</span>
          </a>

          {/* Desktop / Tablet pill navigation (>= 640px) */}
          <nav aria-label="Primary" className="hidden sm:block">
            <ul ref={listRef} className="relative flex items-center gap-1">
              {pillRect && (
                <m.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: pillRect.x, width: pillRect.width }}
                  transition={
                    pillRect.animate && !prefersReducedMotion
                      ? { type: 'spring', stiffness: 380, damping: 32 }
                      : { duration: 0 }
                  }
                  style={{ left: 0, top: 0, bottom: 0 }}
                  className="absolute rounded-full bg-foreground/5 ring-1 ring-border-primary pointer-events-none"
                />
              )}
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <li
                    key={id}
                    ref={(el) => {
                      itemRefs.current[id] = el;
                    }}
                    className="relative"
                  >
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleNavLinkClick(e, id)}
                      className="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-3.5 md:px-4 py-1.5 text-sm font-medium transition-colors duration-300"
                    >
                      <span
                        className={
                          isActive
                            ? 'relative z-10 text-foreground'
                            : 'relative z-10 text-text-ghost hover:text-foreground'
                        }
                      >
                        {label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Theme toggle + mobile menu trigger */}
          <div className="flex items-center gap-2 sm:gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'}
              className="focus-ring relative inline-flex h-[38px] w-[38px] sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-full bg-background ring-1 ring-border-primary transition-colors hover:bg-muted touch-manipulation"
            >
              <span aria-hidden="true" className="relative h-4 w-4">
                <Sun
                  className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
                    theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                  }`}
                />
                <Moon
                  className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
                    theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
                  }`}
                />
              </span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="sm:hidden focus-ring inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-background ring-1 ring-border-primary text-foreground hover:bg-muted transition-colors touch-manipulation"
            >
              {isMobileMenuOpen ? <X className="h-4.5 w-4.5" aria-hidden="true" /> : <Menu className="h-4.5 w-4.5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (< 640px) */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="mt-2.5 p-2 rounded-2xl border border-border-primary bg-background/95 backdrop-blur-md shadow-lg flex flex-col gap-1 sm:hidden"
          >
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavLinkClick(e, id)}
                  className={`focus-ring min-h-11 px-3.5 py-2.5 rounded-xl transition-colors flex items-center gap-3 text-sm font-medium touch-manipulation ${
                    isActive
                      ? 'bg-foreground/5 text-foreground'
                      : 'text-text-ghost hover:bg-foreground/5 hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
