import {
  Network, ShieldAlert, MessagesSquare, Workflow,
  Eye, Bot, Shuffle, Server, Layers, Plug, Link2, GitFork, Cpu
} from 'lucide-react';
import NeuralNet from './NeuralNet';
import {
  ClerkIcon, OpenRouterIcon, TavilyIcon, GeminiIcon,
  ZodIcon, CloudinaryIcon, OpenAIIcon, GroqIcon, ClaudeIcon, BurpSuiteIcon
} from './BrandIcons';

const iconMap = {
  'network': <Network size={13} className="text-cyan-700 dark:text-cyan-400" />,
  'shield': <ShieldAlert size={13} className="text-amber-700 dark:text-amber-500" />,
  'comments': <MessagesSquare size={13} className="text-emerald-700 dark:text-emerald-400" />,
  'workflow': <Workflow size={13} className="text-cyan-700 dark:text-cyan-400" />,
  'orchestration': <Cpu size={13} className="text-purple-600 dark:text-purple-400" />,
  'integration': <Plug size={13} className="text-violet-600 dark:text-violet-400" />,
  'langchain': <Link2 size={13} className="text-emerald-700 dark:text-emerald-400" />,
  'langgraph': <GitFork size={13} className="text-sky-700 dark:text-sky-400" />,
  'eye': <Eye size={13} className="text-teal-700 dark:text-teal-400" />,
  'robot': <Bot size={13} className="text-indigo-600 dark:text-indigo-400" />,
  'shuffle': <Shuffle size={13} className="text-sky-700 dark:text-sky-400" />,
  'server': <Server size={13} className="text-indigo-600 dark:text-indigo-400" />,
  'rag': <Layers size={13} className="text-indigo-600 dark:text-indigo-400" />,
  'claude': <ClaudeIcon size={13} className="text-[#c2410c] dark:text-[#D97757]" />,
  'n8n': (
    <img
      src="/icons/n8n.svg"
      alt="n8n"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'clerk': <ClerkIcon size={13} className="text-[#6C47FF] dark:text-[#a78bfa]" />,
  'openrouter': <OpenRouterIcon size={13} className="text-text-primary" />,
  'tavily': <TavilyIcon size={13} />,
  'gemini': <GeminiIcon size={13} className="text-[#0369a1] dark:text-[#38BDF8]" />,
  'huggingface': (
    <img
      src="/icons/huggingface.svg"
      alt="Hugging Face"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'zod': <ZodIcon size={13} className="text-[#2563eb] dark:text-[#408AFF]" />,
  'scikitlearn': (
    <img
      src="/icons/scikitlearn.svg"
      alt="Scikit-learn"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'cloudinary': <CloudinaryIcon size={13} className="text-[#3448C5] dark:text-[#60a5fa]" />,
  'opencv': (
    <img
      src="/icons/opencv.svg"
      alt="OpenCV"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'openai': <OpenAIIcon size={13} className="text-[#047857] dark:text-[#00A37F]" />,
  'groq': <GroqIcon size={13} className="text-[#b91c1c] dark:text-[#F55036]" />,
  'nextjs': (
    <img
      src="/icons/nextjs.svg"
      alt="Next.js"
      className="w-3.5 h-3.5 object-contain dark:invert"
    />
  ),
  'express': (
    <img
      src="/icons/express.svg"
      alt="Express.js"
      className="w-3.5 h-3.5 object-contain dark:invert"
    />
  ),
  'vercel': (
    <img
      src="/icons/vercel.svg"
      alt="Vercel"
      className="w-3.5 h-3.5 object-contain dark:invert"
    />
  ),
  'github': (
    <img
      src="/icons/github.svg"
      alt="GitHub"
      className="w-3.5 h-3.5 object-contain dark:invert"
    />
  ),
  'tensorflow': (
    <img
      src="/icons/tensorflow.svg"
      alt="TensorFlow"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'keras': (
    <img
      src="/icons/keras.svg"
      alt="Keras"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'dotnet': (
    <img
      src="/icons/dotnetcore.svg"
      alt="ASP.NET Core"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'playwright': (
    <img
      src="/icons/playwright.svg"
      alt="Playwright"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'gitlab': (
    <img
      src="/icons/gitlab.svg"
      alt="GitLab"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'postman': (
    <img
      src="/icons/postman.svg"
      alt="Postman"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'burpsuite': <BurpSuiteIcon size={13} className="text-[#c2410c] dark:text-[#FF6633] rounded-[2px]" />,
  'docker': (
    <img
      src="/icons/docker.svg"
      alt="Docker"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'pytorch': (
    <img
      src="/icons/pytorch.svg"
      alt="PyTorch"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'git': (
    <img
      src="/icons/git.svg"
      alt="Git"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'kaggle': (
    <img
      src="/icons/kaggle.svg"
      alt="Kaggle"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'react': (
    <img
      src="/icons/react.svg"
      alt="React.js"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'redux': (
    <img
      src="/icons/redux.svg"
      alt="Redux Toolkit"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'tailwindcss': (
    <img
      src="/icons/tailwindcss.svg"
      alt="Tailwind CSS"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'nodejs': (
    <img
      src="/icons/nodejs.svg"
      alt="Node.js"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'fastapi': (
    <img
      src="/icons/fastapi.svg"
      alt="FastAPI"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'pandas': (
    <img
      src="/icons/pandas.svg"
      alt="pandas"
      className="w-3.5 h-3.5 object-contain"
    />
  ),
  'numpy': (
    <img
      src="/icons/numpy.svg"
      alt="NumPy"
      className="w-3.5 h-3.5 object-contain"
    />
  )
};

const renderIcon = (iconKey) => {
  if (!iconKey) return null;
  return iconMap[iconKey] || null;
};

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-border-primary/40 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">

        <div data-reveal="fade-up" className="text-left mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="section-line"></div>
            <span className="text-text-ghost font-medium tracking-[0.2em] uppercase text-[10px]">Profile Overview</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-text-primary leading-none uppercase">
            ABOUT &amp; CAPABILITIES
          </h2>
        </div>

        {/* Bento Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">

          {/* Card 2: Main Biography (3 Columns) */}
          <div data-reveal="fade-up" data-delay="50" className="bento-card md:col-span-3 md:order-1 flex flex-col justify-between hover:border-indigo-500/20 hover:shadow-[0_0_30px_rgba(99,102,241,0.04)]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-ghost">Biography</span>
              <h3 className="text-xl font-bold text-text-primary mt-2 mb-6">
                Building reliable software across web systems and applied AI.
              </h3>
              <div className="space-y-4 text-text-dim text-sm leading-relaxed font-light max-w-3xl">
                <p>
                  I'm Rahul Raja Tejwani, a Computer Science graduate from Sukkur IBA University. Across freelance client builds and real-world software projects, I focus on taking ideas from early architecture to working, dependable products.
                </p>
                <p>
                  On the full-stack side, I prioritize clean data models, predictable APIs, and fast interfaces without unnecessary complexity. When a project uses LLMs, retrieval, or multi-step workflows, I treat the AI layer the same way, backing it with schema checks, retries, and clean fallbacks rather than fragile prompts.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-3 min-[400px]:gap-2 sm:gap-4 mt-8 pt-6 border-t border-border-primary max-w-full">
              <div className="min-w-0">
                <p className="text-xs sm:text-base md:text-lg font-bold text-text-primary sm:whitespace-nowrap">Sukkur IBA</p>
                <p className="text-[9px] sm:text-[10px] text-text-dim uppercase tracking-wider sm:tracking-[0.15em] sm:whitespace-nowrap">BS Computer Science</p>
              </div>
              <div className="min-w-0 min-[400px]:text-center sm:text-left">
                <p className="text-xs sm:text-base md:text-lg font-bold text-text-primary sm:whitespace-nowrap">Full-Stack &amp; AI</p>
                <p className="text-[9px] sm:text-[10px] text-text-dim uppercase tracking-wider sm:tracking-[0.15em] sm:whitespace-nowrap">Core Focus</p>
              </div>
              <div className="min-w-0 min-[400px]:text-right sm:text-left">
                <p className="text-xs sm:text-base md:text-lg font-bold text-text-primary sm:whitespace-nowrap">Remote / On-Site</p>
                <p className="text-[9px] sm:text-[10px] text-text-dim uppercase tracking-wider sm:tracking-[0.15em] sm:whitespace-nowrap">Availability</p>
              </div>
            </div>
          </div>

          {/* Card 3: Full-Stack Architecture (2 Columns) */}
          <div data-reveal="fade-left" data-delay="100" className="bento-card md:col-span-2 md:order-2 hover:border-cyan-500/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.04)]">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-ghost">Core Stack</span>
            <h3 className="text-xl font-bold text-text-primary mt-2 mb-6">Full-Stack Architecture</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {/* Languages */}
              <div>
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Languages</h4>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/python.svg" alt="Python" className="w-3.5 h-3.5 object-contain" /> Python
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/javascript.svg" alt="JavaScript" className="w-3.5 h-3.5 rounded-[2px] object-contain" /> JavaScript
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/typescript.svg" alt="TypeScript" className="w-3.5 h-3.5 rounded-[2px] object-contain" /> TypeScript
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/csharp.svg" alt="C#" className="w-3.5 h-3.5 object-contain" /> C#
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/java.svg" alt="Java" className="w-3.5 h-3.5 object-contain" /> Java
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/kotlin.svg" alt="Kotlin" className="w-3.5 h-3.5 object-contain" /> Kotlin
                  </span>
                </div>
              </div>

              {/* Frontend */}
              <div className="pt-4 border-t border-border-primary/60 sm:pt-0 sm:border-t-0">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Frontend</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'React.js', icon: 'react' },
                    { name: 'Next.js', icon: 'nextjs' },
                    { name: 'Redux Toolkit', icon: 'redux' },
                    { name: 'Tailwind CSS', icon: 'tailwindcss' }
                  ].map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tech.icon)}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend & APIs */}
              <div className="pt-4 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Backend &amp; APIs</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Node.js', icon: 'nodejs' },
                    { name: 'Express.js', icon: 'express' },
                    { name: 'FastAPI', icon: 'fastapi' },
                    { name: 'ASP.NET Core', icon: 'dotnet' },
                    { name: 'REST APIs', icon: 'network' },
                    { name: 'JWT / Auth', icon: 'shield' },
                    { name: 'Zod', icon: 'zod' }
                  ].map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tech.icon)}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Databases & ORM */}
              <div className="pt-4 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Databases &amp; ORM</h4>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/postgresql.svg" alt="PostgreSQL" className="w-3.5 h-3.5 object-contain" /> PostgreSQL
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/mongodb.svg" alt="MongoDB" className="w-3.5 h-3.5 object-contain" /> MongoDB
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/mysql.svg" alt="MySQL" className="w-3.5 h-3.5 object-contain" /> MySQL
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                    <img src="/icons/prisma.svg" alt="" aria-hidden="true" className="w-3.5 h-3.5 object-contain dark:hidden" />
                    <img src="/icons/prisma-dark.svg" alt="" aria-hidden="true" className="w-3.5 h-3.5 object-contain hidden dark:block" />
                    Prisma ORM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Developer Toolchain (1 Column) */}
          <div data-reveal="fade-right" data-delay="150" className="bento-card order-4 md:col-span-1 md:order-3 hover:border-emerald-500/20 hover:shadow-[0_0_30px_rgba(160,185,129,0.04)]">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-ghost">Toolchain</span>
            <h3 className="text-xl font-bold text-text-primary mt-2 mb-6">Tools &amp; Workspaces</h3>

            <div className="space-y-4">
              <div>
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Git &amp; Containers</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Git', icon: 'git' },
                    { name: 'GitHub', icon: 'github' },
                    { name: 'GitLab', icon: 'gitlab' },
                    { name: 'Docker', icon: 'docker' }
                  ].map((tool, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tool.icon)}
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3.5 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Automation &amp; QA</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'n8n', icon: 'n8n' },
                    { name: 'Playwright', icon: 'playwright' },
                    { name: 'Postman', icon: 'postman' },
                    { name: 'Burp Suite', icon: 'burpsuite' }
                  ].map((tool, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tool.icon)}
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3.5 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Cloud &amp; Platforms</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Vercel', icon: 'vercel' },
                    { name: 'Clerk', icon: 'clerk' },
                    { name: 'Cloudinary', icon: 'cloudinary' },
                    { name: 'Kaggle', icon: 'kaggle' },
                    { name: 'Hugging Face', icon: 'huggingface' }

                  ].map((tool, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tool.icon)}
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: AI & Machine Learning (2 Columns) */}
          <div data-reveal="fade-up" data-delay="100" className="bento-card order-3 md:col-span-2 md:order-4 hover:border-purple-500/20 hover:shadow-[0_0_30px_rgba(168,85,247,0.04)]">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-ghost">Intelligence</span>
            <h3 className="text-xl font-bold text-text-primary mt-2 mb-6">Generative AI &amp; Machine Learning</h3>

            <div className="space-y-4">
              {/* Generative AI */}
              <div>
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Generative AI &amp; Agents</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'AI Integration', icon: 'integration' },
                    { name: 'AI Agents', icon: 'robot' },
                    { name: 'LLMs', icon: 'comments' },
                    { name: 'RAG', icon: 'rag' },
                    { name: 'AI Orchestration', icon: 'orchestration' },
                    { name: 'LangChain', icon: 'langchain' },
                    { name: 'LangGraph', icon: 'langgraph' },
                    { name: 'Transformers', icon: 'huggingface' },
                    { name: 'Automated Workflows', icon: 'workflow' },
                    { name: 'CLIP', icon: 'eye' }
                  ].map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tech.icon)}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* LLM APIs */}
              <div className="pt-3.5 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">LLM Providers &amp; Search</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Claude', icon: 'claude' },
                    { name: 'OpenAI', icon: 'openai' },
                    { name: 'Gemini', icon: 'gemini' },
                    { name: 'OpenRouter', icon: 'openrouter' },
                    { name: 'Groq', icon: 'groq' },
                    { name: 'Tavily', icon: 'tavily' }
                  ].map((api) => (
                    <span key={api.name} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-text-primary/[0.04] text-text-muted border border-border-secondary flex items-center gap-1.5">
                      {renderIcon(api.icon)}
                      {api.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* ML & DL */}
              <div className="pt-3.5 border-t border-border-primary/60">
                <h4 className="text-[10px] font-medium text-text-dim uppercase tracking-[0.15em] mb-2">Machine Learning &amp; Deep Learning</h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'PyTorch', icon: 'pytorch' },
                    { name: 'TensorFlow', icon: 'tensorflow' },
                    { name: 'Keras', icon: 'keras' },
                    { name: 'OpenCV', icon: 'opencv' },
                    { name: 'Scikit-learn', icon: 'scikitlearn' },
                    { name: 'pandas', icon: 'pandas' },
                    { name: 'NumPy', icon: 'numpy' },
                    { name: 'Transfer Learning', icon: 'shuffle' },
                    { name: 'Model Deployment', icon: 'server' }
                  ].map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-bg-subtle text-text-dim border border-border-primary flex items-center gap-1.5">
                      {renderIcon(tech.icon)}
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 6: Interactive Neural visualizer (1 Column) */}
          <div data-reveal="scale-up" data-delay="150" className="bento-card hidden md:flex md:col-span-1 md:order-5 flex-col justify-between h-full min-h-[250px] relative overflow-hidden hover:border-indigo-500/20 hover:shadow-[0_0_30px_rgba(99,102,241,0.04)]">
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-ghost">Interactive Net</span>
                <h4 className="text-lg font-bold text-text-primary mt-1">Deep Learning</h4>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20">
                Hover Nodes
              </span>
            </div>

            <div className="relative z-10 flex-1 flex items-center">
              <NeuralNet />
            </div>

            <p className="relative z-10 text-xs text-text-dim leading-relaxed font-light">
              PyTorch &amp; TensorFlow: building CNNs, ViT encoders, and custom classification pipelines.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
