import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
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
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);

  const toggleButtonRef = useRef(null);
  const firstRevealedRef = useRef(null);
  const collapseTimeoutRef = useRef(null);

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
    setIsExpanded(false);
    setIsMounted(false);
    setIsCollapsing(false);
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
            <h2 className="text-[26px] min-[420px]:text-3xl sm:text-5xl font-bold text-text-primary leading-none uppercase mb-3 whitespace-nowrap">
              FEATURED PROJECTS
            </h2>
            <p className="max-w-md text-sm text-text-dim leading-relaxed font-light">
              Interactive representations of systems built for desktop frameworks, Web services, and ML deployment.
            </p>
          </div>

          {/* Minimalist Category Filter Pills (Positioned on the right on desktop) */}
          <div className="flex flex-nowrap items-center lg:justify-end gap-1.5 sm:gap-2 shrink-0 overflow-x-auto no-scrollbar max-w-full pb-1 -mx-1 px-1">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`btn-press px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono tracking-wide transition-all duration-300 flex items-center gap-1 sm:gap-1.5 cursor-pointer border whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-text-primary text-bg-pure border-text-primary shadow-sm font-semibold'
                      : 'bg-bg-card/70 text-text-dim border-border-primary hover:border-border-secondary hover:text-text-primary hover:bg-bg-subtle'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[9px] px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-bg-pure/20 text-bg-pure font-bold' : 'bg-bg-subtle text-text-ghost font-medium'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Bento Grid */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

        {/* Expand / Collapse In-Place Toggle Button (Only for 'All Projects' view when > 4) */}
        {isAll && totalProjects > INITIAL_PROJECT_COUNT && (
          <div data-reveal="fade-up" data-delay="100" className="flex justify-center mt-16">
            <button 
              ref={toggleButtonRef}
              type="button"
              onClick={handleToggle}
              aria-expanded={isExpanded}
              aria-controls="projects-grid"
              className="btn-press px-8 py-3.5 bg-transparent text-text-secondary border border-border-secondary font-medium rounded-lg hover:bg-text-primary hover:text-bg-pure hover:border-text-primary transition-all duration-300 flex items-center gap-2 group text-sm tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary cursor-pointer"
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
