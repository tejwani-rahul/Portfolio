import { lazy, Suspense, useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { FadeIn } from './MotionPrimitives';
import { projectsData } from '../data/projects';

const ProjectCaseStudyModal = lazy(() => import('./ProjectCaseStudyModal'));

function getProjectFromUrl() {
  if (typeof window === 'undefined') return null;
  const slug = new URLSearchParams(window.location.search).get('project');
  if (!slug) return null;
  return projectsData.find((p) => p.id === slug) || null;
}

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
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalLoaded, setModalLoaded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);

  const toggleButtonRef = useRef(null);
  const firstRevealedRef = useRef(null);
  const collapseTimeoutRef = useRef(null);
  const touchStartX = useRef(null);
  const pushedHistoryRef = useRef(false);

  useEffect(() => {
    const project = getProjectFromUrl();
    if (!project) return undefined;

    const frame = requestAnimationFrame(() => {
      setModalLoaded(true);
      setSelectedProject(project);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const handleOpenCaseStudy = useCallback((project) => {
    setModalLoaded(true);
    setSelectedProject(project);
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.get('project') !== project.id) {
      url.searchParams.set('project', project.id);
      window.history.pushState({ projectId: project.id }, '', url);
      pushedHistoryRef.current = true;
    }
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    if (typeof window === 'undefined') {
      setSelectedProject(null);
      return;
    }

    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      setSelectedProject(null);
      window.history.back();
      return;
    }

    const url = new URL(window.location.href);
    if (url.searchParams.has('project')) {
      url.searchParams.delete('project');
      window.history.replaceState(null, '', url);
    }
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      pushedHistoryRef.current = false;
      const next = getProjectFromUrl();
      if (next) setModalLoaded(true);
      setSelectedProject(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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
  const visibleDotCount = Math.min(totalProjects, 5);
  const dotWindowStart = Math.max(0, Math.min(safeMobileIndex - 2, totalProjects - visibleDotCount));
  const dotWindowEnd = dotWindowStart + visibleDotCount;
  const visibleDotSlides = filteredProjects.slice(dotWindowStart, dotWindowEnd);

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
    <section id="projects" className="relative pt-10 md:pt-14 pb-16 md:pb-24 px-6 sm:px-10">
      <div className="max-w-[1100px] mx-auto">

        {/* Centered Editorial Headline + Calm Filter Pills */}
        <FadeIn className="flex flex-col items-center text-center mb-10 sm:mb-12 gap-4">
          <h2 className="font-serif text-[2.25rem] sm:text-[3rem] font-medium leading-[1.05] tracking-tight text-foreground">
            My projects
          </h2>
          <p className="max-w-[40ch] text-base sm:text-[18px] text-text-dim leading-[1.45] tracking-tight font-normal">
            Web platforms, LLM systems, automations, desktop software, and computer vision work.
          </p>

          {/* Minimalist Category Filter Pills (single row down to compact phones, wraps safely <340px) */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1 min-[380px]:gap-1.5 sm:gap-2 max-w-full">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`focus-ring btn-press min-h-7 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all duration-300 inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer border whitespace-nowrap shrink-0 ${isActive
                    ? 'bg-foreground text-background border-foreground shadow-xs'
                    : 'bg-background text-text-dim border-border-primary hover:border-border-secondary hover:text-foreground'
                    }`}
                >
                  {cat.id === 'all' ? (
                    <>
                      <span className="sm:hidden">All</span>
                      <span className="hidden sm:inline">{cat.label}</span>
                    </>
                  ) : (
                    <span>{cat.label}</span>
                  )}
                  <span className={`px-1 rounded-full tabular-nums text-[10px] sm:px-1.5 sm:text-[11px] ${isActive
                    ? 'bg-background/20 text-background font-semibold'
                    : 'bg-muted text-text-ghost'
                    }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Mobile Project Carousel (rendered below md breakpoint) */}
        {activeMobileProject && (
          <div className="md:hidden">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="project-card-enter grid grid-cols-1 min-h-[430px] min-[480px]:min-h-[460px] sm:min-h-[490px]"
              key={`mobile-${activeCategory}-${activeMobileProject.id}`}
            >
              <ProjectCard project={activeMobileProject} onOpenCaseStudy={handleOpenCaseStudy} />
            </div>

            {totalProjects > 1 && (
              <div className="mt-6 flex flex-col items-center gap-2.5">
                <div className="w-full flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleMobilePrev}
                    aria-label="Previous project"
                    className="focus-ring btn-press w-11 h-11 rounded-full border border-border-muted bg-bg-card text-text-secondary hover:text-text-primary hover:border-text-primary flex items-center justify-center shrink-0 transition-all cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="flex items-center justify-center flex-nowrap" role="tablist" aria-label="Project slides">
                    {visibleDotSlides.map((proj, offset) => {
                      const idx = dotWindowStart + offset;
                      const isSelected = idx === safeMobileIndex;
                      const isTrimmedEdge =
                        !isSelected &&
                        ((offset === 0 && dotWindowStart > 0) ||
                          (offset === visibleDotSlides.length - 1 && dotWindowEnd < totalProjects));

                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`View ${proj.title} (${idx + 1} of ${totalProjects})`}
                          onClick={() => setMobileIndex(idx)}
                          className="focus-ring inline-flex min-w-7 min-h-7 items-center justify-center rounded-full cursor-pointer shrink-0"
                        >
                          <span
                            aria-hidden="true"
                            className={`rounded-full transition-all duration-300 ${isSelected
                              ? 'w-5 h-2 bg-text-primary'
                              : isTrimmedEdge
                                ? 'w-1.5 h-1.5 bg-border-muted opacity-60 hover:opacity-100 hover:bg-text-ghost'
                                : 'w-2 h-2 bg-border-muted hover:bg-text-ghost'
                              }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleMobileNext}
                    aria-label="Next project"
                    className="focus-ring btn-press w-11 h-11 rounded-full border border-border-muted bg-bg-card text-text-secondary hover:text-text-primary hover:border-text-primary flex items-center justify-center shrink-0 transition-all cursor-pointer"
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

        {/* Desktop / Tablet Project Cards Grid */}
        <div id="projects-grid" className="hidden md:grid md:grid-cols-2 gap-6 md:gap-7">
          {/* Initial / Category Filtered projects */}
          {initialProjects.map((project, idx) => (
            <FadeIn
              key={`${activeCategory}-${project.id}`}
              delay={Math.min(idx * 0.06, 0.3)}
              className="h-full rounded-3xl"
            >
              <ProjectCard project={project} onOpenCaseStudy={handleOpenCaseStudy} />
            </FadeIn>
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
                className={`${isCollapsing ? 'project-card-exit' : 'project-card-enter'
                  } outline-none focus-visible:ring-1 focus-visible:ring-text-primary rounded-2xl`}
                style={{
                  animationDelay: isCollapsing ? '0ms' : `${delay}ms`
                }}
              >
                <ProjectCard project={project} onOpenCaseStudy={handleOpenCaseStudy} />
              </div>
            );
          })}
        </div>

        {/* Expand / Collapse In-Place Toggle Button */}
        {isAll && totalProjects > INITIAL_PROJECT_COUNT && (
          <div className="hidden md:flex justify-center mt-12">
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={handleToggle}
              aria-expanded={isExpanded}
              aria-controls="projects-grid"
              className="focus-ring btn-press px-5 py-2.5 bg-background text-foreground border border-border-primary font-medium rounded-xl hover:bg-foreground/5 hover:border-border-secondary transition-colors duration-300 flex items-center gap-2 group text-sm cursor-pointer shadow-xs"
            >
              <span>
                {isExpanded ? 'Show fewer projects' : `View all projects (${totalProjects})`}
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

      {modalLoaded && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={handleCloseCaseStudy}
          />
        </Suspense>
      )}
    </section>
  );
}
