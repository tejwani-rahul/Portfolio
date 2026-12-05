import { ArrowRight, FileDown } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section relative min-h-screen flex items-center justify-center pt-28 md:pt-36 pb-16 md:pb-24 px-4 md:px-8">
      <div className="hero-grid max-w-5xl mx-auto w-full z-10 flex flex-col items-center text-center">

        {/* Editorial Typography Column */}
        <div className="hero-text-col flex flex-col items-center text-center w-full">
          {/* Status Badge */}
          <div data-reveal="fade-up" data-delay="0" className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium bg-text-primary/[0.03] text-text-dim border border-border-primary mb-6 sm:mb-8">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 dark:bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600 dark:bg-emerald-400"></span>
            </span>
            Available for Work
          </div>

          {/* Huge Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 leading-[0.95] text-text-primary uppercase font-heading">
            RAHUL RAJA
          </h1>

          {/* Role line with accent (dash shows when left-aligned on desktop/landscape) */}
          <div data-reveal="fade-up" data-delay="160" className="hero-role-row flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="section-line hero-left-accent-line hidden shrink-0"></div>
            <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.18em] sm:tracking-[0.26em] font-medium text-text-ghost text-center">
              Full Stack Developer &amp; AI/ML Engineer
            </span>
          </div>

          {/* Short Description */}
          <p data-reveal="fade-up" data-delay="240" className="max-w-xl text-sm sm:text-base md:text-lg text-text-dim mb-8 sm:mb-10 leading-relaxed font-light">
            I build full-stack applications with React, Next.js, Node.js, and Python, integrating LLMs, RAG pipelines, and multi-agent workflows into reliable systems.
          </p>

          {/* Action Row */}
          <div data-reveal="fade-up" data-delay="320" className="hero-action-row flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-3 w-full mb-4">
            <div className="grid grid-cols-2 sm:flex items-center gap-3 w-full max-w-[320px] sm:w-auto sm:max-w-none">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="btn-press px-4 sm:px-7 py-3 bg-text-primary text-bg-pure font-semibold rounded-lg hover:bg-text-secondary hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-sm tracking-wide whitespace-nowrap"
              >
                View Work <ArrowRight size={14} className="ml-0.5 shrink-0" />
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=1HSw-zrNUblHInZHOwKa2Au6XCxvcq69J"
                download="Rahul_Raja_Resume.pdf"
                className="btn-press px-4 sm:px-7 py-3 bg-transparent text-text-secondary border border-border-muted font-medium rounded-lg hover:border-text-primary hover:bg-text-primary/[0.03] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-sm tracking-wide whitespace-nowrap"
              >
                <FileDown size={14} className="text-text-ghost shrink-0" /> Resume
              </a>
            </div>
            <div className="grid grid-cols-2 sm:flex items-center gap-3 sm:gap-2.5 w-full max-w-[320px] sm:w-auto sm:max-w-none">
              <a
                href="https://github.com/tejwani-rahul"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (tejwani-rahul)"
                title="GitHub (@tejwani-rahul)"
                className="btn-press h-10 sm:w-11 sm:h-11 px-4 sm:px-0 rounded-lg border border-border-muted flex items-center justify-center gap-2 text-xs font-medium text-text-dim hover:text-text-primary hover:border-text-primary hover:bg-text-primary/[0.04] hover:-translate-y-0.5 transition-all duration-300"
              >
                <img src="/icons/github.svg" alt="" aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain dark:invert shrink-0" />
                <span className="sm:hidden">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rahultejwani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (Rahul Raja Tejwani)"
                title="LinkedIn (Rahul Raja Tejwani)"
                className="btn-press h-10 sm:w-11 sm:h-11 px-4 sm:px-0 rounded-lg border border-border-muted flex items-center justify-center gap-2 text-xs font-medium text-text-dim hover:text-text-primary hover:border-[#0a66c2] hover:bg-[#0a66c2]/[0.06] hover:-translate-y-0.5 transition-all duration-300"
              >
                <img src="/icons/linkedin.svg" alt="" aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                <span className="sm:hidden">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Proof Strip */}
          <div data-reveal="fade-up" data-delay="360" className="hero-proof-row mt-4 mb-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-text-ghost">
            <span>9+ Shipped Systems</span>
            <span aria-hidden="true" className="opacity-40">&middot;</span>
            <span>Full-Stack &amp; AI/ML</span>
            <span aria-hidden="true" className="opacity-40">&middot;</span>
            <span>BS CS Graduate</span>
          </div>
        </div>

        {/* Profile Image Frame — Centered below on portrait, side-by-side on landscape/desktop */}
        <div className="hero-image-col w-full flex justify-center">
          <div className="hero-image-frame relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] aspect-square md:aspect-[4/5] rounded-[2rem] border border-border-primary/80 overflow-hidden bg-bg-pure group shadow-[0_0_50px_rgba(255,255,255,0.01)] hover:border-text-ghost/30 hover:shadow-[0_0_50px_rgba(255,255,255,0.03)] transition-all duration-700">
            {/* Portrait Image */}
            <img
              src="/assets/images/profile.webp"
              alt="Rahul Raja Tejwani"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 select-none"
            />
            {/* Subtle edge scrim — light & airy in Light Mode, deeper blend in Dark Mode */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent dark:from-black/75 dark:via-black/20"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
