import React from 'react';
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
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 dark:bg-emerald-400"></span>
            </span>
            Available for Work
          </div>

          {/* Huge Headline */}
          <h1 data-reveal="fade-up" data-delay="80" className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 leading-[0.95] text-text-primary uppercase font-heading">
            RAHUL RAJA
          </h1>

          {/* Role line with accent */}
          <div data-reveal="fade-up" data-delay="160" className="hero-role-row flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="section-line shrink-0"></div>
            <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] font-medium text-text-ghost text-center">
              Full Stack Developer & AI/ML Engineer
            </span>
            <div className="section-line hero-right-accent-line hidden sm:block shrink-0" style={{ transform: 'scaleX(-1)' }}></div>
          </div>

          {/* Short Description */}
          <p data-reveal="fade-up" data-delay="240" className="max-w-xl text-sm sm:text-base md:text-lg text-text-dim mb-8 sm:mb-10 leading-relaxed font-light">
            I bridge the gap between enterprise-grade Full-Stack architectures and advanced Deep Learning pipelines, transforming complex mathematical models into production-ready software solutions.
          </p>

          {/* Action Row */}
          <div data-reveal="fade-up" data-delay="320" className="hero-action-row flex flex-wrap justify-center items-center gap-4 w-full mb-10">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="btn-press px-8 py-3.5 bg-text-primary text-bg-pure font-semibold rounded-lg hover:bg-text-secondary hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5 text-sm tracking-wide"
            >
              View Work <ArrowRight size={14} className="ml-1" />
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1HSw-zrNUblHInZHOwKa2Au6XCxvcq69J"
              download="Rahul_Raja_Resume.pdf"
              className="btn-press px-8 py-3.5 bg-transparent text-text-secondary border border-border-secondary font-medium rounded-lg hover:border-text-ghost/50 hover:bg-text-primary/[0.03] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5 text-sm tracking-wide"
            >
              <FileDown size={14} className="text-text-ghost mr-1" /> Resume
            </a>
          </div>
        </div>

        {/* Profile Image Frame — Centered below on portrait, side-by-side on landscape/desktop */}
        <div data-reveal="scale-up" data-delay="180" className="hero-image-col w-full flex justify-center">
          <div className="hero-image-frame relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] aspect-square md:aspect-[4/5] rounded-[2rem] border border-border-primary/80 overflow-hidden bg-bg-pure group shadow-[0_0_50px_rgba(255,255,255,0.01)] hover:border-text-ghost/30 hover:shadow-[0_0_50px_rgba(255,255,255,0.03)] transition-all duration-700">
            {/* Portrait Image */}
            <img
              src="/assets/images/profile.webp"
              alt="Rahul Raja"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 select-none"
            />
            {/* Dark Premium Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
