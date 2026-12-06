import { Calendar, MapPin } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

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
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 md:py-24 px-6 sm:px-10">
      <div className="max-w-[1100px] mx-auto">
        {/* Centered Editorial Header */}
        <FadeIn className="flex flex-col items-center text-center mb-12 gap-3">
          <h2 className="font-serif text-[2.25rem] sm:text-[3rem] font-medium leading-[1.05] tracking-tight text-foreground">
            Experience
          </h2>
          <p className="max-w-[42ch] text-base sm:text-[18px] text-text-dim leading-[1.45] tracking-tight font-normal">
            Production full-stack delivery, QA automation, and applied AI systems.
          </p>
        </FadeIn>

        {/* Both roles rendered cleanly in full (no collapse) */}
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.06}>
              <article className="rounded-3xl border border-border-primary bg-background p-5 sm:p-8 text-left shadow-xs">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full border border-border-primary bg-foreground/[0.03] dark:bg-foreground/[0.06] text-foreground">
                          {exp.type}
                        </span>
                        {exp.status === 'current' && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-text-dim">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-text-dim font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1.5 text-xs text-text-ghost font-mono shrink-0">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-[15px] text-text-dim leading-relaxed mb-4 max-w-2xl">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-text-muted leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-text-ghost mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="pt-4 border-t border-border-primary flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-[11px] font-medium rounded-full border border-border-primary bg-foreground/[0.02] dark:bg-foreground/[0.05] text-text-dim"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
