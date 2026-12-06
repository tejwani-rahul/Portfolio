import {
  Bot,
  Cpu,
  Eye,
  Layers,
  MessagesSquare,
  Network,
  Plug,
  Server,
  ShieldAlert,
  Shuffle,
  Workflow,
} from 'lucide-react';
import {
  BurpSuiteIcon,
  ClaudeIcon,
  ClerkIcon,
  CloudinaryIcon,
  GeminiIcon,
  GroqIcon,
  OpenAIIcon,
  OpenRouterIcon,
  TavilyIcon,
  ZodIcon,
} from './BrandIcons';
import { FadeIn } from './MotionPrimitives';
import NeuralNet from './NeuralNet';
import { STACK_ITEMS } from '../data/stack';

function renderChipIcon(item) {
  if (item.iconDark) {
    return (
      <>
        <img
          src={item.icon}
          alt=""
          aria-hidden="true"
          width="14"
          height="14"
          loading="lazy"
          decoding="async"
          className="w-3.5 h-3.5 object-contain shrink-0 dark:hidden"
        />
        <img
          src={item.iconDark}
          alt=""
          aria-hidden="true"
          width="14"
          height="14"
          loading="lazy"
          decoding="async"
          className="w-3.5 h-3.5 object-contain shrink-0 hidden dark:block"
        />
      </>
    );
  }

  if (item.icon) {
    return (
      <img
        src={item.icon}
        alt=""
        aria-hidden="true"
        width="14"
        height="14"
        loading="lazy"
        decoding="async"
        className={`w-3.5 h-3.5 object-contain shrink-0 ${item.invertDark ? 'dark:invert' : ''}`}
      />
    );
  }

  switch (item.iconKey) {
    case 'network':
      return <Network size={13} className="text-cyan-700 dark:text-cyan-400" aria-hidden="true" />;
    case 'shield':
      return <ShieldAlert size={13} className="text-amber-700 dark:text-amber-500" aria-hidden="true" />;
    case 'comments':
      return <MessagesSquare size={13} className="text-emerald-700 dark:text-emerald-400" aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={13} className="text-cyan-700 dark:text-cyan-400" aria-hidden="true" />;
    case 'orchestration':
      return <Cpu size={13} className="text-purple-600 dark:text-purple-400" aria-hidden="true" />;
    case 'integration':
      return <Plug size={13} className="text-violet-600 dark:text-violet-400" aria-hidden="true" />;
    case 'eye':
      return <Eye size={13} className="text-teal-700 dark:text-teal-400" aria-hidden="true" />;
    case 'robot':
      return <Bot size={13} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" />;
    case 'shuffle':
      return <Shuffle size={13} className="text-sky-700 dark:text-sky-400" aria-hidden="true" />;
    case 'server':
      return <Server size={13} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" />;
    case 'rag':
      return <Layers size={13} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" />;
    case 'claude':
      return <ClaudeIcon size={13} className="text-[#c2410c] dark:text-[#D97757]" />;
    case 'clerk':
      return <ClerkIcon size={13} className="text-[#6C47FF] dark:text-[#a78bfa]" />;
    case 'openrouter':
      return <OpenRouterIcon size={13} className="text-foreground" />;
    case 'tavily':
      return <TavilyIcon size={13} />;
    case 'gemini':
      return <GeminiIcon size={13} className="text-[#0369a1] dark:text-[#38BDF8]" />;
    case 'zod':
      return <ZodIcon size={13} className="text-[#2563eb] dark:text-[#408AFF]" />;
    case 'cloudinary':
      return <CloudinaryIcon size={13} className="text-[#3448C5] dark:text-[#60a5fa]" />;
    case 'openai':
      return <OpenAIIcon size={13} className="text-[#047857] dark:text-[#00A37F]" />;
    case 'groq':
      return <GroqIcon size={13} className="text-[#b91c1c] dark:text-[#F55036]" />;
    case 'burpsuite':
      return <BurpSuiteIcon size={13} className="text-[#c2410c] dark:text-[#FF6633] rounded-[2px]" />;
    default:
      return null;
  }
}

function getSubsectionItems(subsection) {
  return STACK_ITEMS.filter((item) => item.subsection === subsection);
}

function SubsectionList({ title, subsection, className = '' }) {
  const items = getSubsectionItems(subsection);
  return (
    <div className={className}>
      <h4 className="text-[11px] font-mono font-medium text-text-ghost uppercase tracking-[0.15em] mb-2.5">
        {title}
      </h4>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const iconNode = renderChipIcon(item);
          return (
            <li
              key={`${subsection}-${item.name}`}
              className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-muted text-foreground border border-border-primary inline-flex items-center gap-1.5"
            >
              {iconNode}
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-16 md:py-24 px-6 sm:px-10">
      <div className="max-w-[1100px] mx-auto">
        {/* Centered Editorial Header */}
        <FadeIn className="flex flex-col items-center text-center mb-12 gap-3">
          <h2 className="font-serif text-[2.25rem] sm:text-[3rem] font-medium leading-[1.05] tracking-tight text-foreground">
            About
          </h2>
          <p className="max-w-[42ch] text-base sm:text-[18px] text-text-dim leading-[1.45] tracking-tight font-normal">
            Background, education, and full-stack / AI engineering stack.
          </p>
        </FadeIn>

        {/* Restored 3-Column Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {/* Card 1: Editorial Intro + Bottom Education/Focus Strip (3 Columns) */}
          <FadeIn delay={0.04} className="md:col-span-3 md:order-1">
            <div className="bento-card flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-serif text-2xl sm:text-[2rem] font-medium text-foreground tracking-tight leading-tight mb-4">
                  Hello! I&rsquo;m Rahul.
                </h3>
                <div className="space-y-4 text-text-dim text-sm sm:text-base leading-relaxed font-normal">
                  <p>
                    I&rsquo;m a <strong className="font-semibold text-foreground">Computer Science graduate</strong> from Sukkur IBA University. Across freelance client builds and real-world software projects, I focus on taking ideas from <strong className="font-semibold text-foreground">early architecture to working, dependable products</strong>.
                  </p>
                  <p>
                    On the full-stack side, I prioritize <strong className="font-semibold text-foreground">clean data models, predictable APIs, and fast interfaces</strong> without unnecessary complexity. When a project uses LLMs, retrieval, or multi-step workflows, I treat the AI layer the same way, backing it with <strong className="font-semibold text-foreground">schema checks, retries, and clean fallbacks</strong> rather than fragile prompts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr] gap-4 pt-6 border-t border-border-primary">
                <div className="flex items-center gap-3.5 rounded-2xl border border-border-primary bg-foreground/[0.02] dark:bg-foreground/[0.04] p-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-secondary bg-background text-base font-semibold text-text-dim"
                  >
                    S
                  </span>
                  <div className="min-w-0 flex flex-col">
                    <span className="text-sm sm:text-base font-semibold text-foreground tracking-tight truncate">
                      Sukkur IBA University
                    </span>
                    <span className="text-xs sm:text-[13px] text-text-dim tracking-tight">
                      BS Computer Science
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-around gap-4 rounded-2xl border border-border-primary bg-foreground/[0.02] dark:bg-foreground/[0.04] px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">Full-Stack &amp; AI</p>
                    <p className="text-xs text-text-ghost mt-0.5">Core Focus</p>
                  </div>
                  <div className="h-7 w-px bg-border-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">Remote / On-Site</p>
                    <p className="text-xs text-text-ghost mt-0.5">Availability</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Full-Stack Architecture (2 Columns) */}
          <FadeIn delay={0.08} className="md:col-span-2 md:order-2 h-full">
            <div className="bento-card h-full">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost">
                Core Stack
              </span>
              <h3 className="text-xl font-semibold text-foreground mt-1.5 mb-6">
                Full-Stack Architecture
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                <SubsectionList title="Languages" subsection="Languages" />
                <SubsectionList
                  title="Frontend"
                  subsection="Frontend"
                  className="pt-4 border-t border-border-primary sm:pt-0 sm:border-t-0"
                />
                <SubsectionList
                  title="Backend & APIs"
                  subsection="Backend & APIs"
                  className="pt-4 border-t border-border-primary"
                />
                <SubsectionList
                  title="Databases & ORM"
                  subsection="Databases & ORM"
                  className="pt-4 border-t border-border-primary"
                />
              </div>
            </div>
          </FadeIn>

          {/* Card 3: Developer Toolchain (1 Column) */}
          <FadeIn delay={0.12} className="order-4 md:col-span-1 md:order-3 h-full">
            <div className="bento-card h-full">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost">
                Toolchain
              </span>
              <h3 className="text-xl font-semibold text-foreground mt-1.5 mb-6">
                Tools &amp; Workspaces
              </h3>

              <div className="space-y-4">
                <SubsectionList title="Git & Containers" subsection="Git & Containers" />
                <SubsectionList
                  title="Automation & QA"
                  subsection="Automation & QA"
                  className="pt-3.5 border-t border-border-primary"
                />
                <SubsectionList
                  title="Cloud & Platforms"
                  subsection="Cloud & Platforms"
                  className="pt-3.5 border-t border-border-primary"
                />
              </div>
            </div>
          </FadeIn>

          {/* Card 4: AI & Machine Learning (2 Columns) */}
          <FadeIn delay={0.16} className="order-3 md:col-span-2 md:order-4 h-full">
            <div className="bento-card h-full">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost">
                Intelligence
              </span>
              <h3 className="text-xl font-semibold text-foreground mt-1.5 mb-6">
                Generative AI &amp; Machine Learning
              </h3>

              <div className="space-y-4">
                <SubsectionList title="Generative AI & Agents" subsection="Generative AI & Agents" />
                <SubsectionList
                  title="LLM Providers & Search"
                  subsection="LLM Providers & Search"
                  className="pt-3.5 border-t border-border-primary"
                />
                <SubsectionList
                  title="Machine Learning & Deep Learning"
                  subsection="Machine Learning & Deep Learning"
                  className="pt-3.5 border-t border-border-primary"
                />
              </div>
            </div>
          </FadeIn>

          {/* Card 5: Monochrome NeuralNet Visualizer (1 Column Desktop) */}
          <FadeIn delay={0.2} className="hidden md:flex md:col-span-1 md:order-5 h-full">
            <div className="bento-card flex flex-col justify-between h-full w-full min-h-[250px] relative overflow-hidden">
              <div className="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-ghost">
                    Interactive Net
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mt-1">Deep Learning</h3>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-foreground/[0.04] text-text-ghost border border-border-primary shrink-0">
                  Hover Nodes
                </span>
              </div>

              <div className="relative z-10 flex-1 flex items-center">
                <NeuralNet />
              </div>

              <p className="relative z-10 text-xs text-text-dim leading-relaxed font-normal">
                PyTorch &amp; TensorFlow: building CNNs, ViT encoders, and custom classification pipelines.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
