// src/components/DocsExperience.tsx
import { useState } from "react";
import { BookOpen, AlertCircle, ChevronRight, Terminal, CheckCircle2 } from "lucide-react";

interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
  codeSample?: string;
}

interface DocsExperienceProps {
  addLog: (msg: string) => void;
}

export default function DocsExperience({
  addLog
}: DocsExperienceProps) {
  const [activeDocSection, setActiveDocSection] = useState<string>("intro");
  
  const timelineData: Record<string, TimelineItem> = {
    sr_lead: {
      id: "sr_lead",
      year: "2024 - Present",
      role: "Senior Software Engineer & Team Lead",
      company: "InnovateTech Global",
      description: " Spearheaded development of a hybrid Cloudflare edge render platform, managing full stack layouts, client performance metrics, and build structures.",
      achievements: [
        "Reduced initial bundle sizes by 43.8% using lazy layouts and module tree-shaking.",
        "Engineered live websocket visualization grids updating with sub-10ms latencies.",
        "Mentored a cross-functional team of 6 engineers to maintain a 100% test coverage threshold."
      ],
      codeSample: `// Optimize bundle sizes via dynamic lazy loading
export const registerDynamicRoute = async (routeId: string) => {
  const routeLoader = await import(\`./routes/\${routeId}.ts\`);
  if (routeLoader.ssrReady) {
    return routeLoader.compile({ mode: 'edge-first' });
  }
  return routeLoader.hydrate();
};`
    },
    fullstack: {
      id: "fullstack",
      year: "2022 - 2024",
      role: "Full Stack Engineer",
      company: "Vortex Labs",
      description: "Designed core relational PostgreSQL storage schemas, backend Redis caches, and responsive client dashboards utilizing Next.js & Tailwind CSS.",
      achievements: [
        "Migrated legacy database configurations to PostgreSQL, saving over $12,000 monthly.",
        "Automated deployment telemetry pipelines with GitHub actions and AWS cluster agents.",
        "Designed flexible visual component UI kits adopted across 3 core partner applications."
      ],
      codeSample: `// Redux/Redis cache query pipeline
async function fetchAccountTelemetry(userId: string) {
  const cachedVal = await redis.get(\`telemetry:\${userId}\`);
  if (cachedVal) return JSON.parse(cachedVal);
  
  const dbData = await db.select().from(users).where({ id: userId });
  await redis.setex(\`telemetry:\${userId}\`, 3600, JSON.stringify(dbData));
  return dbData;
}`
    },
    frontend: {
      id: "frontend",
      year: "2020 - 2022",
      role: "Front End Engineer",
      company: "PixelCraft Agency",
      description: "Built pixel-perfect, highly responsive client landing banners and animated product galleries following detailed Figma wireframes.",
      achievements: [
        "Created custom fluid CSS spring transitions improving viewer session times by 22%.",
        "Wrote fully keyboard-accessible visual templates adhering to WAI-ARIA standards.",
        "Refactored build managers with Vite, slashing live hot-reload speeds from 4s to 0.12s."
      ]
    }
  };

  const currentItem = timelineData[activeDocSection] || null;

  const handleSidebarClick = (secId: string) => {
    setActiveDocSection(secId);
    addLog(`[Docs] User opened career segment: ${secId}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 transition-colors">
          <BookOpen className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          <span className="font-mono font-semibold">Docs: Core Experience v3.0</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors">
          Developer <span className="text-emerald-600 dark:text-emerald-400 transition-colors">Chronology Docs</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-normal transition-colors">
          Explore structured professional experiences, warning logs, code snapshots, and performance achievements using clean table indexes.
        </p>
      </div>

      {/* Docs layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Tree Sidebar: Nav List */}
        <aside className="col-span-1 md:col-span-3 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/5 dark:bg-[#030517]/70 transition-colors">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-3 transition-colors">
              Chapters
            </span>

            <nav className="space-y-1">
              {/* Introduction tab */}
              <button
                onClick={() => handleSidebarClick("intro")}
                className={`w-full text-left rounded px-3 py-2 text-xs font-mono font-bold transition-colors flex items-center justify-between cursor-pointer ${
                  activeDocSection === "intro" 
                    ? "border-l-2 border-emerald-500 text-emerald-700 bg-emerald-50 dark:border-[#00DC82] dark:text-white dark:bg-emerald-500/5" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-white/[0.02]"
                }`}
              >
                <span>Getting Started</span>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </button>

              {/* Timeline headings */}
              <div className="pt-3 pb-1">
                <span className="text-[9px] font-mono font-bold text-slate-500 dark:text-slate-600 uppercase tracking-widest block pl-3 transition-colors">
                  WORK TIMELINE
                </span>
              </div>

              {[
                { id: "sr_lead", label: "Senior Lead (2024)" },
                { id: "fullstack", label: "Fullstack (2022)" },
                { id: "frontend", label: "Frontend (2020)" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSidebarClick(item.id)}
                  className={`w-full text-left rounded px-3 py-2 text-xs font-mono font-bold transition-colors flex items-center justify-between cursor-pointer ${
                    activeDocSection === item.id 
                      ? "border-l-2 border-emerald-500 text-emerald-700 bg-emerald-50 dark:border-[#00DC82] dark:text-white dark:bg-emerald-500/5" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-white/[0.02]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Center Reader Pane */}
        <main className="col-span-1 md:col-span-9 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-6 min-h-[420px] dark:border-white/5 dark:bg-[#03061c]/80 transition-colors">
          
          {activeDocSection === "intro" ? (
            /* INTRODUCTION VIEW */
            <div className="space-y-6 font-sans">
              <div>
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 transition-colors">
                  INTRODUCTION
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1 transition-colors">
                  Alex Dev // Professional Philosophy
                </h3>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal transition-colors">
                Hello and welcome! My architecture principle is centered around **extreme simplicity, high performance, and deep modular design**. This portfolio is custom-coded using a specialized framework inspired by the official Nuxt.com UI layout.
              </p>

              {/* Info Tip block */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start space-x-3.5 dark:border-emerald-500/10 dark:bg-emerald-500/5 transition-colors">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 transition-colors" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono uppercase transition-colors">
                    Guiding Principle: Tree-Shaken Architecture
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-normal transition-colors">
                    We render only the necessary packages of code, minimizing JavaScript payload overhead down to under 100kb. This ensures fast mobile interaction speeds and instant response handshakes on edge servers.
                  </p>
                </div>
              </div>

              {/* Warn banner block */}
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start space-x-3.5 dark:border-amber-500/10 dark:bg-amber-500/5 transition-colors">
                <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 transition-colors" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-amber-700 dark:text-amber-400 font-mono uppercase transition-colors">
                    Warning: Live Telemetry Active
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-normal transition-colors">
                    Every section transition, module toggled, and button pressed is tracked dynamically via the bottom floating **Nuxt DevTools** console log stream. Open it anytime to inspect.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-center space-x-2">
                <span className="text-xs text-slate-500 dark:text-slate-500 font-mono transition-colors">Ready to view concrete solutions?</span>
                <button
                  onClick={() => handleSidebarClick("sr_lead")}
                  className="rounded-lg px-3 py-1.5 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white dark:border-white/10"
                >
                  View Senior Lead Position
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          ) : (
            /* TIMELINE DETAIL VIEW */
            currentItem && (
              <div className="space-y-6 font-sans">
                {/* Heading info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/5 transition-colors">
                  <div>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-600 font-bold border border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/5 transition-colors">
                      {currentItem.year}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-2 transition-colors">
                      {currentItem.role}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium transition-colors">
                      at <strong className="text-emerald-600 dark:text-emerald-400 transition-colors">{currentItem.company}</strong>
                    </p>
                  </div>
                  
                  <span className="text-xs font-mono font-bold uppercase self-start sm:self-center text-emerald-600 dark:text-emerald-400 transition-colors">
                    {currentItem.id.replace("_", " ")} docs
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal transition-colors">
                  {currentItem.description}
                </p>

                {/* Achievements details */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold block tracking-wider transition-colors">
                    KEY MILESTONES & ACHIEVEMENTS:
                  </span>
                  <ul className="space-y-2.5">
                    {currentItem.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 dark:text-slate-300 transition-colors">
                        <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 transition-colors" />
                        <span className="leading-normal font-normal">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Code snapshot */}
                {currentItem.codeSample && (
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold block tracking-wider transition-colors">
                      REPRESENTATIVE SOLUTION SNAPSHOT:
                    </span>
                    
                    <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden dark:border-white/10 dark:bg-[#01020a] transition-colors">
                      <div className="flex h-9 items-center justify-between border-b border-slate-200 bg-slate-100 px-4 dark:border-white/5 dark:bg-[#010105] transition-colors">
                        <div className="flex items-center space-x-1.5">
                          <Terminal className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400 transition-colors" />
                          <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400 transition-colors">solution_architecture.ts</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 transition-colors">TypeScript</span>
                      </div>
                      <pre className="p-4 overflow-x-auto text-[10.5px] font-mono text-slate-800 dark:text-slate-300 leading-relaxed transition-colors">
                        <code>{currentItem.codeSample}</code>
                      </pre>
                    </div>
                  </div>
                )}

              </div>
            )
          )}

        </main>

      </div>

    </section>
  );
}
export type { TimelineItem };