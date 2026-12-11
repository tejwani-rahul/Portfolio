import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';

const CATEGORY_LABELS = {
  'full-stack': 'Full-Stack',
  'ai-ml': 'AI & ML',
  desktop: 'Desktop',
};

const getPrimaryCategory = (categories = []) => {
  const first = categories[0];
  return CATEGORY_LABELS[first] || 'Software';
};

export default function ProjectCard({ project, onOpenCaseStudy }) {
  const categoryLabel = getPrimaryCategory(project.categories);
  const cardTech = (project.tech || []).slice(0, 5);

  return (
    <article className="relative group flex h-full flex-col gap-3 rounded-3xl border border-border-primary bg-background p-3 sm:p-3.5 text-left transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-border-secondary shadow-xs hover:shadow-xl dark:hover:shadow-black/50">
      {/* Preview Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-foreground/[0.03] ring-1 ring-border-primary mb-1">
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            width={project.imageWidth}
            height={project.imageHeight}
            decoding="async"
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none group-hover:scale-[1.06] ${project.imagePosition || 'object-center'}`}
          />
        )}
      </div>

      {/* Body + Stretched Title Button covering the card */}
      <div className="flex flex-1 flex-col gap-2 px-1">
        <h3 className="text-[19px] sm:text-[21px] font-medium leading-[1.2] tracking-tight text-foreground">
          <button
            type="button"
            onClick={() => onOpenCaseStudy?.(project)}
            aria-label={`Open case study for ${project.title}`}
            className="focus-ring flex w-full items-center justify-between gap-3 text-left cursor-pointer rounded-lg after:content-[''] after:absolute after:inset-0 after:rounded-3xl after:z-0"
          >
            <span>{project.title}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-text-ghost group-hover:text-foreground transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </h3>

        <p className="text-[14px] sm:text-[15px] leading-normal tracking-tight text-text-dim font-normal">
          {project.summary || project.description}
        </p>

        {cardTech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {cardTech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full border border-border-primary bg-foreground/[0.02] dark:bg-foreground/[0.05] text-[11px] font-medium text-text-dim"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer row: clickable links sit above stretched card overlay (z-10) */}
      <div className="mt-auto flex items-center justify-between gap-3 px-1 pt-2 pb-1 text-xs tracking-tight text-text-ghost">
        <span>
          {categoryLabel}
          {project.status ? ` \u00B7 ${project.status}` : ''}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring relative z-10 inline-flex min-h-8 items-center gap-1 rounded-lg px-2 py-1 -my-1 text-text-ghost hover:text-foreground transition-colors"
            >
              Code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : !project.liveUrl ? (
            <span className="inline-flex items-center gap-1 text-text-ghost px-1 py-0.5">
              <Lock className="h-3 w-3" aria-hidden="true" /> Private
            </span>
          ) : null}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring relative z-10 inline-flex min-h-8 items-center gap-1 rounded-lg px-2 py-1 -my-1 text-foreground font-medium hover:text-text-dim transition-colors"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
