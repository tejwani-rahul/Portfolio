import { ArrowRight, Mail } from 'lucide-react';
import ContactCopyButton from './ContactCopyButton';
import { FadeIn } from './MotionPrimitives';
import ShaderFlow from './ShaderFlow';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

const CARD_FADE_MASK =
  'radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)';

export default function Contact() {
  const { scrollTo } = useSmoothScroll();

  const scrollToProjects = (e) => {
    e.preventDefault();
    scrollTo('#projects', -88);
  };

  return (
    <section id="contact" className="relative mt-12 sm:mt-20 pb-[clamp(5.5rem,15svh,8.5rem)] md:pb-[clamp(8rem,26svh,16rem)] mx-auto w-full max-w-[1100px] px-6 sm:px-10">
      <FadeIn>
        <div className="relative w-full overflow-hidden rounded-[2rem] border border-border-primary bg-background p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            {/* WebGL ShaderFlow backdrop faded with radial mask matching reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
              style={{
                WebkitMaskImage: CARD_FADE_MASK,
                maskImage: CARD_FADE_MASK,
              }}
            >
              <ShaderFlow scale={3} brightness={3} darkBrightness={2} lazy />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-8 text-left">
              {/* Left Column: Serif Heading, Availability Copy & Animated CTAs */}
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <h2 className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[3.25rem] font-medium text-foreground mb-4 leading-[1.05] tracking-tight">
                    Let&rsquo;s connect
                  </h2>
                  <p className="max-w-[32ch] text-[18px] sm:text-[21px] text-text-dim leading-[1.4] tracking-tight font-normal mb-2">
                    Open to Software Engineering, Full-Stack, and AI/ML Developer roles. Get in touch.
                  </p>
                </div>

                <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <ContactCopyButton />

                  <a
                    href="#projects"
                    onClick={scrollToProjects}
                    className="focus-ring group h-11 w-full sm:w-auto px-5 rounded-xl border border-border-primary bg-background text-sm font-medium text-foreground hover:bg-foreground/5 hover:border-border-secondary transition-colors duration-300 inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-xs"
                  >
                    See projects{' '}
                    <ArrowRight
                      size={15}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Right Column: Inset Direct Channel Icons & Availability Panel */}
              <div className="rounded-[1.1rem] border border-border-primary bg-background p-6 sm:p-8 flex flex-col items-center justify-center gap-6 text-center">
                <div className="flex items-center justify-center gap-3">
                  <a
                    href="mailto:rahul.tejwani.456@gmail.com"
                    aria-label="Email (rahul.tejwani.456@gmail.com)"
                    title="Email (rahul.tejwani.456@gmail.com)"
                    className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-primary bg-background text-foreground hover:bg-muted hover:border-border-secondary transition-colors duration-200"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rahultejwani"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn (Rahul Raja Tejwani)"
                    title="LinkedIn (Rahul Raja Tejwani)"
                    className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-primary bg-background hover:bg-muted hover:border-border-secondary transition-colors duration-200"
                  >
                    <img src="/icons/linkedin.svg" alt="" aria-hidden="true" width="16" height="16" className="h-4 w-4 object-contain" />
                  </a>
                  <a
                    href="https://github.com/tejwani-rahul"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub (tejwani-rahul)"
                    title="GitHub (@tejwani-rahul)"
                    className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-primary bg-background hover:bg-muted hover:border-border-secondary transition-colors duration-200"
                  >
                    <img src="/icons/github.svg" alt="" aria-hidden="true" width="16" height="16" className="h-4 w-4 object-contain dark:invert" />
                  </a>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <p className="text-[13px] tracking-tight text-text-dim font-medium">
                    &copy; 2026 Rahul Raja Tejwani
                  </p>
                  <p className="text-xs tracking-tight text-text-ghost">
                    Remote &middot; On-Site &middot; Open to Work
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
