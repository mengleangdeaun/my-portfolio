// src/components/ProjectsShowcase.tsx
import { useState } from "react";
import { ExternalLink, Zap, Check, Server, Flame } from "lucide-react";

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  github: string;
  tech: string[];
  lighthouse: {
    perf: number;
    access: number;
    seo: number;
  };
  serverRegion: string;
  features: string[];
}

interface ProjectsShowcaseProps {
  addLog: (msg: string) => void;
}

export default function ProjectsShowcase({
  addLog
}: ProjectsShowcaseProps) {
  const [pingingId, setPingingId] = useState<string | null>(null);
  const [pingResult, setPingResult] = useState<Record<string, { latency: number; code: number }>>({});

  const projects: Project[] = [
    {
      id: "proj-1",
      title: "OmniScribe Docs",
      tagline: "Ultra-fast developer API & docs engine",
      description: "A developer documentation portal with visual tree compilers, real-time hydration logs, markdown formatting, and high-performance search caching. Integrated with Cloudflare D1.",
      url: "https://omniscribe-docs.dev",
      github: "https://github.com",
      tech: ["Nuxt.js", "TypeScript", "TailwindCSS", "Cloudflare D1"],
      lighthouse: { perf: 99, access: 98, seo: 100 },
      serverRegion: "US-East (Vercel Edge)",
      features: ["Full MDX Parsing", "45ms edge rendering", "Local storage caching"]
    },
    {
      id: "proj-2",
      title: "Vortex Analytics",
      tagline: "Collaborative real-time telemetry pipeline",
      description: "A microservice cluster aggregating clickstreams and rendering animated live telemetry charts. Styled with responsive glassmorphism containers and visual alerts.",
      url: "https://vortex-analytics.dev",
      github: "https://github.com",
      tech: ["Next.js", "Node.js", "Redis KV", "Apache Kafka"],
      lighthouse: { perf: 97, access: 95, seo: 98 },
      serverRegion: "EU-West (Frankfurt)",
      features: ["Websocket aggregates", "JWT access layers", "Memory caching pipeline"]
    },
    {
      id: "proj-3",
      title: "PulseFlow UI",
      tagline: "Interactive developer component library",
      description: "An open-source UI ecosystem featuring keyboard accessibility, fluid CSS spring transitions, and full Tailwind CSS configurations. Configured for fast npm bundle tree-shaking.",
      url: "https://pulseflow-ui.dev",
      github: "https://github.com",
      tech: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"],
      lighthouse: { perf: 100, access: 100, seo: 96 },
      serverRegion: "Global Edge DNS",
      features: ["WAI-ARIA compliance", "Figma layouts export", "Automatic CSS purging"]
    }
  ];

  const handlePingServer = (p: Project) => {
    setPingingId(p.id);
    addLog(`[Projects] Dispatching HTTP GET handshake ping to edge domain: ${p.url}`);
    
    setTimeout(() => {
      const simulatedLatency = Math.floor(Math.random() * 25) + 12; // 12ms to 37ms
      setPingResult((prev) => ({
        ...prev,
        [p.id]: { latency: simulatedLatency, code: 200 }
      }));
      setPingingId(null);
      addLog(`[Projects] Ping success: ${p.title} answered in ${simulatedLatency}ms via ${p.serverRegion} [HTTP/2 200 OK]`);
    }, 900);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 transition-colors">
          <Flame className="h-3 w-3 text-amber-500 animate-pulse" />
          <span className="font-mono font-semibold">Production Environments</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors">
          Awesome <span className="text-emerald-600 dark:text-emerald-400">Showcase Gallery</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-normal leading-relaxed transition-colors">
          High-performance production ecosystems designed for developers. Open browser previews and click "Ping Edge" to check active server latencies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((proj) => {
          const pingStats = pingResult[proj.id];
          const isPinging = pingingId === proj.id;

          return (
            <div
              key={proj.id}
              className="rounded-2xl border border-slate-200 bg-white p-1 flex flex-col justify-between transition-all duration-300 group overflow-hidden hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100/50 dark:bg-[#03061d]/85 dark:border-white/10 dark:hover:border-emerald-500/30 dark:hover:shadow-[0_10px_25px_-10px_rgba(0,220,130,0.15)]"
            >
              
              {/* Browser Header Design */}
              <div className="bg-slate-100 dark:bg-[#01020a] rounded-t-xl px-4 py-2 border-b border-slate-200 dark:border-white/5 flex items-center justify-between transition-colors">
                <div className="flex items-center space-x-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]/80" />
                </div>
                
                {/* Mock Address Bar */}
                <div className="flex-1 max-w-[280px] mx-auto rounded-lg bg-white border border-slate-200 px-3 py-0.5 text-center dark:bg-white/5 dark:border-white/5 transition-colors">
                  <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 tracking-wide select-all transition-colors">
                    {proj.url}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                    title="View GitHub Source"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                    title="Open Live Website"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Main Body of Project Card */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-300 transition-colors duration-150">
                      {proj.title}
                    </h3>
                    
                    {/* Server Region Info */}
                    <span className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1 transition-colors">
                      <Server className="h-3 w-3" />
                      {proj.serverRegion}
                    </span>
                  </div>

                  <p className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 mb-3 italic transition-colors">
                    "{proj.tagline}"
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6 transition-colors">
                    {proj.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-semibold transition-colors">
                      Key Telemetry Features:
                    </span>
                    <ul className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-600 dark:text-slate-300 transition-colors">
                      {proj.features.map((feat, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 transition-colors" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Performance HUD / Diagnostic metrics */}
                <div className="border-t border-slate-100 dark:border-white/5 pt-4 transition-colors">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Lighthouse score bubbles */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold transition-colors">
                        Lighthouse Audits:
                      </span>
                      <div className="flex space-x-3">
                        <div className="flex flex-col items-center">
                          <div className="h-9 w-9 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center font-mono text-xs font-bold text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-500/5 dark:text-emerald-400 transition-colors">
                            {proj.lighthouse.perf}
                          </div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase mt-1 transition-colors">Perf</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="h-9 w-9 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center font-mono text-xs font-bold text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-500/5 dark:text-emerald-400 transition-colors">
                            {proj.lighthouse.access}
                          </div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase mt-1 transition-colors">Access</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="h-9 w-9 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center font-mono text-xs font-bold text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-500/5 dark:text-emerald-400 transition-colors">
                            {proj.lighthouse.seo}
                          </div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase mt-1 transition-colors">SEO</span>
                        </div>
                      </div>
                    </div>

                    {/* Edge Latency Ping Control */}
                    <div className="flex flex-col justify-end">
                      <div className="rounded-lg bg-slate-50 border border-slate-200 dark:bg-[#01020a] dark:border-white/5 p-2 flex items-center justify-between transition-colors">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-mono text-slate-500 uppercase transition-colors">Latency Ping</span>
                          <span className="text-xs font-mono font-bold text-slate-900 dark:text-white transition-colors">
                            {isPinging ? (
                              <span className="text-slate-400 animate-pulse">handshake...</span>
                            ) : pingStats ? (
                              <span className="text-emerald-600 dark:text-emerald-400">{pingStats.latency} ms</span>
                            ) : (
                              <span className="text-slate-500">Unpinged</span>
                            )}
                          </span>
                        </div>

                        <button
                          onClick={() => handlePingServer(proj)}
                          disabled={isPinging}
                          className={`rounded px-2.5 py-1 text-[10px] font-bold font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                            isPinging 
                              ? "bg-slate-200 text-slate-400 dark:bg-white/10 dark:text-slate-400" 
                              : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white dark:border-white/10"
                          }`}
                        >
                          <Zap className="h-3 w-3" />
                          Ping
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Technology Pills bottom */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {proj.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-slate-100 border border-slate-200 px-2 py-0.5 text-[9px] font-mono text-slate-600 dark:bg-white/5 dark:border-white/10 dark:text-slate-400 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
export type { Project };