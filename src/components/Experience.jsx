import { Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Software Engineering Intern',
    type: 'Internship',
    company: 'Sukkur IBA University',
    location: 'On-site',
    period: 'Sep 2026 — Present',
    status: 'current',
    description:
      'Build and maintain web features and REST APIs alongside automated Playwright QA, endpoint debugging, and GitLab team workflows to keep releases reliable.',
    highlights: [
      'Develop and maintain web UI features and backend REST APIs (controllers, routing, request validation).',
      'Debug API and auth defects using Postman, browser DevTools, and Burp Suite.',
      'Automate key user flows with Playwright alongside manual QA to prevent regressions.',
      'Manage feature branches, issue tracking, and code reviews via GitLab merge requests.',
    ],
    stack: ['Playwright', 'JavaScript', 'ASP.NET', 'SQL Server', 'REST APIs', 'Postman', 'Burp Suite', 'GitLab'],
    accentColor: 'cyan',
  },
  {
    id: 2,
    role: 'Full Stack AI Engineer',
    type: 'Freelance',
    company: 'Self-Employed',
    location: 'Remote',
    period: '2024 — Present',
    status: 'complete',
    description:
      'Architect and deliver end-to-end AI-powered web platforms for global clients, specializing in LLM-driven applications, multi-agent orchestration, and full-stack solutions using React, Next.js, Node.js, and Python.',
    highlights: [
      'Build production-grade SaaS platforms integrating LLMs, RAG pipelines, and vector databases.',
      'Design multi-agent AI systems with tool-use orchestration and conversational memory.',
      'Develop full-stack applications with authentication, payment systems, and real-time features.',
      'Deliver responsive, high-performance UIs with modern React patterns and Tailwind CSS.',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'LLMs', 'RAG', 'AI Agents', 'n8n'],
    accentColor: 'indigo',
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 border-t border-border-primary/40 px-4 md:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div data-reveal="fade-up" className="text-left mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="section-line"></div>
            <span className="text-text-ghost font-medium tracking-[0.2em] uppercase text-[10px]">
              Career Path
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-text-primary leading-none uppercase">
            EXPERIENCE
          </h2>
        </div>

        {/* Timeline */}
        <div className="flex flex-col gap-8 max-w-4xl">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              data-reveal="fade-up"
              data-delay={index * 100}
              className="flex gap-3 sm:gap-5 md:gap-8"
            >
              {/* Left column: dot + line */}
              <div className="relative flex flex-col items-center shrink-0 w-5 sm:w-10">
                {/* Vertical line — fills the full height behind the dot */}
                <div className="absolute inset-0 flex justify-center">
                  <div className={`w-px ${index === experiences.length - 1 ? 'h-10' : 'h-full'} bg-border-primary`}></div>
                </div>

                {/* Dot — centered on the line, aligned with card top */}
                <div
                  className={`relative mt-7 w-2.5 h-2.5 rounded-full z-10 ring-[3px] ring-bg-primary ${exp.status === 'current'
                    ? 'bg-sky-600 dark:bg-sky-400'
                    : 'bg-border-muted'
                    }`}
                />
              </div>

              {/* Right column: card */}
              <div className="flex-1 min-w-0 pb-2">
                <div className="bento-card !p-4 sm:!p-8">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] rounded-md border ${exp.status === 'current' ? 'bg-sky-500/8 text-sky-700 dark:text-sky-400 border-sky-500/15' : 'bg-bg-subtle text-text-muted border-border-primary'}`}>
                          {exp.type}
                        </span>
                        {exp.status === 'current' && (
                          <span className="flex items-center gap-1 text-[9px] font-semibold text-sky-700 dark:text-sky-400 uppercase tracking-[0.15em]">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-sky-400 animate-pulse"></span>
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-text-primary leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-text-muted font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1.5 text-[10px] text-text-dim font-mono uppercase tracking-[0.1em] shrink-0">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={10} className="opacity-70" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={10} className="opacity-70" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text-muted leading-relaxed font-normal mb-5 max-w-2xl">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    {exp.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-text-muted/60 mt-[7px] shrink-0"></span>
                        <span className="text-xs text-text-muted leading-relaxed font-normal">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-4 border-t border-border-primary">
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {exp.stack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-medium rounded-lg bg-bg-subtle text-text-muted border border-border-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
