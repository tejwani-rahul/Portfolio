import { ArrowRight, FileDown, Mail } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { ScaleUnblur } from './MotionPrimitives';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export default function Hero() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const scrollToContact = (e) => {
    e.preventDefault();
    scrollTo('#contact', -88);
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    scrollTo('#projects', -88);
  };

  return (
    <section
      id="home"
      className="hero-section relative min-h-[min(100svh,840px)] flex items-center pt-38 sm:pt-28 pb-10 sm:pb-14 px-6 sm:px-10"
    >
      <div className="hero-grid max-w-[1100px] mx-auto w-full z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">

        {/* Editorial Typography Column (visible immediately for optimal FCP/LCP) */}
        <div className="hero-text-col flex flex-col items-start text-left gap-4 w-full">
          {/* Warm Greeting + Availability indicator */}
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-lg sm:text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hey <span aria-hidden="true" className="mx-0.5">&#128075;</span>, I&rsquo;m Rahul
            </p>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="focus-ring inline-flex min-h-6 items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-foreground/[0.03] dark:bg-foreground/[0.06] text-text-dim border border-border-primary hover:text-foreground hover:border-border-secondary transition-colors duration-200"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 dark:bg-emerald-400 opacity-75"></span>
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600 dark:bg-emerald-400"></span>
              </span>
              Available for work
            </a>
          </div>

          {/* Balanced Editorial Headline */}
          <h1 className="font-heading text-[clamp(1.75rem,8.4vw,2.75rem)] md:text-[2.4rem] lg:text-[3.2rem] font-medium leading-[1.08] tracking-tight text-foreground">
            <span className="block">Full-stack developer</span>
            <span className="block">&amp; AI/ML Engineer</span>
          </h1>

          {/* Calm Narrative Description */}
          <p className="max-w-[42ch] text-base sm:text-[18.5px] text-text-dim leading-[1.45] tracking-tight font-normal">
            I build full-stack applications with React, Next.js, Node.js, and Python, integrating LLMs, RAG pipelines, and multi-agent workflows into reliable systems.
          </p>

          {/* Action Row: Primary Contact, Secondary View Work, Tertiary Resume link */}
          <div className="hero-action-row mt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="focus-ring col-span-2 sm:col-span-1 h-11 px-5 rounded-xl bg-foreground text-sm font-medium text-background hover:opacity-90 transition-opacity duration-300 inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <a
              href="#projects"
              onClick={scrollToProjects}
              className="focus-ring group h-11 px-4 sm:px-5 rounded-xl border border-border-primary bg-background text-sm font-medium text-foreground hover:bg-muted hover:border-border-secondary transition-colors duration-300 inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-xs"
            >
              View Work <ArrowRight size={15} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1HSw-zrNUblHInZHOwKa2Au6XCxvcq69J"
              download="Rahul_Raja_Resume.pdf"
              aria-label="Download Resume"
              title="Download Resume"
              className="focus-ring group h-11 px-4 rounded-xl border border-border-primary bg-muted text-sm font-medium text-foreground hover:bg-foreground/[0.08] hover:border-border-secondary transition-colors duration-300 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <FileDown size={15} className="shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Portrait Image Column — Full-color square card matching user preference */}
        <ScaleUnblur className="hero-image-col w-full flex justify-center md:justify-end">
          <div className="hero-image-frame relative w-full max-w-[360px] sm:max-w-[400px] md:max-w-[420px] aspect-square rounded-[2rem] border border-border-primary bg-background p-1.5 shadow-sm group hover:border-border-secondary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-bg-deep">
              <img
                src="/assets/images/profile.webp"
                alt="Rahul Raja Tejwani"
                width="563"
                height="572"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
              />
            </div>
          </div>
        </ScaleUnblur>

      </div>
    </section>
  );
}
