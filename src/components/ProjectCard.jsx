import { ExternalLink, BarChart3, Lock } from 'lucide-react';

const TECH_TAG_STYLE = "bg-bg-subtle text-text-dim border border-border-primary";

const getProjectHoverStyle = (id) => {
  switch(id) {
    case 'nextorbit':
      return 'hover:border-blue-500/30 hover:shadow-[0_0_50px_rgba(59,130,246,0.06)]';
    case 'invoice-automation':
      return 'hover:border-sky-500/30 hover:shadow-[0_0_50px_rgba(14,165,233,0.06)]';
    case 'aerial-detection':
      return 'hover:border-rose-500/30 hover:shadow-[0_0_50px_rgba(244,63,94,0.06)]';
    case 'multimodal-commentary':
      return 'hover:border-violet-500/30 hover:shadow-[0_0_50px_rgba(139,92,246,0.06)]';
    case 'quiz-flashcards':
      return 'hover:border-amber-500/30 hover:shadow-[0_0_50px_rgba(245,158,11,0.06)]';
    case 'skin-cancer':
      return 'hover:border-emerald-500/30 hover:shadow-[0_0_50px_rgba(16,185,129,0.06)]';
    case 'bookstore':
      return 'hover:border-orange-500/30 hover:shadow-[0_0_50px_rgba(249,115,22,0.06)]';
    case 'waypoint':
      return 'hover:border-cyan-500/30 hover:shadow-[0_0_50px_rgba(6,182,212,0.06)]';
    case 'chatbot':
      return 'hover:border-teal-500/30 hover:shadow-[0_0_50px_rgba(20,184,166,0.06)]';
    default:
      return 'hover:border-border-secondary/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.02)]';
  }
};

export default function ProjectCard({ project }) {

  return (
    <div 
      className={`bento-card !p-4 sm:!p-5 group hover:-translate-y-1 transition-all duration-400 h-full flex flex-col text-left ${getProjectHoverStyle(project.id)}`}
    >
      {/* Preview Image Frame */}
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-bg-deep border border-border-primary/40 relative mb-4">
        <img 
          src={project.image} 
          alt={project.title} 
          decoding="async"
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out select-none group-hover:scale-[1.03] ${project.imagePosition || 'object-center'}`} 
        />
      </div>

      {/* Content Details */}
      <div className="flex flex-col flex-grow text-left">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="text-lg sm:text-xl font-bold text-text-primary group-hover:text-text-secondary transition-colors leading-tight">
            {project.title}
          </h3>
          <span className={`px-2 py-0.5 rounded text-[8px] font-semibold uppercase tracking-wider shrink-0 mt-1 ${
            project.status === 'In Progress' 
              ? 'bg-text-primary/[0.06] text-text-muted border border-text-faint/20' 
              : 'bg-bg-subtle text-text-ghost border border-border-primary'
          }`}>
            {project.status}
          </span>
        </div>

        {/* Technical Key Metrics Block */}
        {project.metrics && (
          <div className="flex flex-wrap gap-1.5 mb-3 mt-1">
            {project.metrics.map((metric, idx) => (
              <span 
                key={idx} 
                className="text-[9px] font-mono px-2 py-0.5 rounded bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1 font-medium"
              >
                <BarChart3 size={10} className="text-text-ghost" /> {metric}
              </span>
            ))}
          </div>
        )}

        <p className="text-text-dim text-xs sm:text-sm leading-relaxed mb-4 font-light">
          {project.description}
        </p>
        
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {project.tech.map((t, idx) => (
            <span key={idx} className={`text-[9px] sm:text-[10px] font-semibold px-2.5 py-0.5 rounded-md border ${TECH_TAG_STYLE}`}>
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-3.5 border-t border-border-primary">
          {project.repoUrl ? (
            <a 
              href={project.repoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-press text-xs font-medium text-text-ghost hover:text-text-primary flex items-center gap-1.5 transition-colors"
            >
              <img src="/icons/github.svg" alt="GitHub" className="w-3.5 h-3.5 object-contain dark:invert" /> Repository
            </a>
          ) : !project.liveUrl ? (
            <span className="text-xs font-medium text-text-ghost flex items-center gap-1.5">
              <Lock size={12} aria-hidden="true" /> Repository on Request
            </span>
          ) : null}
          
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-press text-xs font-medium text-text-primary hover:text-text-secondary flex items-center gap-1.5 transition-colors ml-auto"
            >
              <ExternalLink size={12} /> Live App
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
