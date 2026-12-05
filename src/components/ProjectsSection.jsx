import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projects';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'desktop', label: 'Desktop' },
];

// Scalability threshold: If project count exceeds ~10–12 items,
// consider capping the inline grid and providing a paginated or external archive.
const INITIAL_PROJECT_COUNT = 4;

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);

  const toggleButtonRef = useRef(null);
  const firstRevealedRef = useRef(null);
  const collapseTimeoutRef = useRef(null);
  const touchStartX = useRef(null);

  const getCategoryCount = (catId) => {
    if (catId === 'all') return projectsData.length;
    return projectsData.filter((p) => p.categories && p.categories.includes(catId)).length;
  };

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.categories && p.categories.includes(activeCategory));

  const totalProjects = filteredProjects.length;
  const isAll = activeCategory === 'all';

  // In 'All Projects' view: show initial 4 projects, remaining 4 expandable in-place
  // In specific category view: show all matching projects directly
  const initialProjects = isAll ? filteredProjects.slice(0, INITIAL_PROJECT_COUNT) : filteredProjects;
  const extraProjects = isAll ? filteredProjects.slice(INITIAL_PROJECT_COUNT) : [];

  const checkReducedMotion = () => {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const handleCategoryChange = (catId) => {
    if (activeCategory === catId) return;
    setActiveCategory(catId);
    setMobileIndex(0);
    setIsExpanded(false);
    setIsMounted(false);
    setIsCollapsing(false);
  };

  const safeMobileIndex = totalProjects > 0 ? Math.min(mobileIndex, totalProjects - 1) : 0;
  const activeMobileProject = filteredProjects[safeMobileIndex];

  const handleMobilePrev = () => {
    if (totalProjects <= 1) return;
    setMobileIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
  };

  const handleMobileNext = () => {
    if (totalProjects <= 1) return;
    setMobileIndex((prev) => (prev + 1) % totalProjects);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) handleMobileNext();
      else handleMobilePrev();
    }
  };

  const handleToggle = () => {
    if (!isExpanded) {
      if (collapseTimeoutRef.current) clearTimeout(collapseTimeoutRef.current);

      setIsCollapsing(false);
      setIsExpanded(true);
      setIsMounted(true);

      setTimeout(() => {
        firstRevealedRef.current?.focus();
      }, 100);
    } else {
      setIsExpanded(false);

      if (checkReducedMotion()) {
        setIsMounted(false);
        toggleButtonRef.current?.focus();
      } else {
        setIsCollapsing(true);
        collapseTimeoutRef.current = setTimeout(() => {
          setIsMounted(false);
          setIsCollapsing(false);
          toggleButtonRef.current?.focus();
        }, 260);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (collapseTimeoutRef.current) clearTimeout(collapseTimeoutRef.current);
    };
  }, []);

  return (
    <section id="projects" className="relative py-16 md:py-24 border-t border-border-primary/40 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading & Category Filter Row */}
        <div data-reveal="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 text-left">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="section-line"></div>
              <span className="text-text-ghost font-medium tracking-[0.2em] uppercase text-[10px]">Selected Work</span>
            </div>
            <h2 className="text-2xl min-[360px]:text-[26px] min-[420px]:text-3xl sm:text-5xl font-bold text-text-primary leading-none uppercase mb-3 whitespace-nowrap">
              FEATURED PROJECTS
            </h2>
            <p className="max-w-md text-sm text-text-dim leading-relaxed font-light">
              Interactive representations of systems built for desktop frameworks, Web services, and ML deployment.
            </p>
          </div>

          {/* Minimalist Category Filter Pills (Positioned on the right on desktop) */}
          <div className="flex flex-nowrap items-center lg:justify-end gap-1 sm:gap-2 shrink-0 overflow-x-auto no-scrollbar max-w-full pb-1">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`btn-press px-1.5 min-[390px]:px-2 sm:px-3 py-1 rounded-lg text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] font-mono sm:tracking-wide transition-all duration-300 flex items-center gap-1 sm:gap-1.5 cursor-pointer border whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-text-primary text-bg-pure border-text-primary shadow-sm font-semibold'
                      : 'bg-bg-card/70 text-text-dim border-border-muted hover:border-text-primary hover:text-text-primary hover:bg-bg-subtle'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[8.5px] sm:text-[9px] px-1 sm:px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-bg-pure/20 text-bg-pure font-bold' : 'bg-bg-subtle text-text-ghost font-medium'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Project Carousel (rendered below md breakpoint) */}
        {activeMobileProject && (
          <div className="md:hidden">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="project-card-enter grid grid-cols-1 min-h-[680px] sm:min-h-[730px]"
              key={`mobile-${activeCategory}-${activeMobileProject.id}`}
            >
              <ProjectCard project={activeMobileProject} />
            </div>

            {totalProjects > 1 && (
              <div className="mt-6 flex flex-col items-center gap-2.5">
                <div className="w-full flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleMobilePrev}
                    aria-label="Previous project"
                    className="btn-press w-9 h-9 rounded-full border border-border-muted bg-bg-card text-text-secondary hover:text-text-primary hover:border-text-primary flex items-center justify-center shrink-0 transition-all cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 flex-wrap" role="tablist" aria-label="Project slides">
                    {filteredProjects.map((proj, idx) => {
                      const isSelected = idx === safeMobileIndex;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`View ${proj.title}`}
                          onClick={() => setMobileIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? 'w-5 bg-text-primary'
                              : 'w-2 bg-border-muted hover:bg-text-ghost'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleMobileNext}
                    aria-label="Next project"
                    className="btn-press w-9 h-9 rounded-full border border-border-muted bg-bg-card text-text-secondary hover:text-text-primary hover:border-text-primary flex items-center justify-center shrink-0 transition-all cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-text-ghost">
                  {safeMobileIndex + 1} / {totalProjects}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Desktop / Tablet Project Cards Bento Grid */}
        <div id="projects-grid" className="hidden md:grid md:grid-cols-2 gap-5">
          {/* Initial / Category Filtered projects */}
          {initialProjects.map((project, idx) => (
            <div 
              key={`${activeCategory}-${project.id}`}
              className="project-card-enter outline-none focus-visible:ring-1 focus-visible:ring-text-primary rounded-2xl"
              style={{
                animationDelay: `${idx * 60}ms`
              }}
            >
              <ProjectCard project={project} />
            </div>
          ))}

          {/* Remaining projects revealed in-place with staggered animation (only when in 'all') */}
          {isAll && isMounted && extraProjects.map((project, idx) => {
            const isFirstRevealed = idx === 0;
            const delay = checkReducedMotion() ? 0 : idx * 75;

            return (
              <div
                key={`extra-${project.id}`}
                ref={isFirstRevealed ? firstRevealedRef : null}
                tabIndex={isFirstRevealed ? -1 : undefined}
                className={`${
                  isCollapsing ? 'project-card-exit' : 'project-card-enter'
                } outline-none focus-visible:ring-1 focus-visible:ring-text-primary rounded-2xl`}
                style={{
                  animationDelay: isCollapsing ? '0ms' : `${delay}ms`
                }}
              >
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>

        {/* Expand / Collapse In-Place Toggle Button (Only on desktop/tablet for 'All Projects' when > 4) */}
        {isAll && totalProjects > INITIAL_PROJECT_COUNT && (
          <div data-reveal="fade-up" data-delay="100" className="hidden md:flex justify-center mt-16">
            <button 
              ref={toggleButtonRef}
              type="button"
              onClick={handleToggle}
              aria-expanded={isExpanded}
              aria-controls="projects-grid"
              className="btn-press px-8 py-3.5 bg-transparent text-text-secondary border border-border-muted font-medium rounded-lg hover:bg-text-primary hover:text-bg-pure hover:border-text-primary transition-all duration-300 flex items-center gap-2 group text-sm tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary cursor-pointer"
            >
              <span>
                {isExpanded ? 'Show Fewer Projects' : `View All Projects (${totalProjects})`}
              </span>
              {isExpanded ? (
                <ChevronUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
