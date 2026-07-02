// src/App.tsx
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DevTools from "./components/DevTools";
import SkillsRegistry, { Skill } from "./components/SkillsRegistry";
import ProjectsShowcase from "./components/ProjectsShowcase";
import TerminalConsole from "./components/TerminalConsole";
import DocsExperience from "./components/DocsExperience";
import ContactHub from "./components/ContactHub";
import Footer from "./components/Footer";
import { Search, X, Terminal, ArrowUpRight, Cpu } from "lucide-react";

export default function App() {
  // SET LIGHT MODE AS DEFAULT
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [ssrEnabled, setSsrEnabled] = useState<boolean>(true);
  const [devtoolsEnabled, setDevtoolsEnabled] = useState<boolean>(true);
  const [matrixRain, setMatrixRain] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [logs, setLogs] = useState<string[]>([
    "[System] Initializing Portfolio v3.0 core layout compilation...",
    "[System] Server Side Rendering active on Vercel Edge networks.",
    "[System] DevTools loaded. HMR listening on port :3000."
  ]);

  const addLog = (msg: string) => {
    setLogs((prev) => [msg, ...prev].slice(0, 100));
  };

  const [skills, setSkills] = useState<Skill[]>([
    { id: "react", name: "React.js Ecosystem", category: "frontend", version: "19.0.0", maintainer: "Meta", description: "State-driven client UI components rendering.", stats: "142k deploys", stars: 981, docsUrl: "https://react.dev", installed: true },
    { id: "ts", name: "TypeScript Core", category: "frontend", version: "5.4.2", maintainer: "Microsoft", description: "Statically typed JavaScript compilation schemas.", stats: "98k hours", stars: 890, docsUrl: "https://typescriptlang.org", installed: true },
    { id: "tailwind", name: "Tailwind CSS v4", category: "frontend", version: "4.0.0", maintainer: "Tailwind Labs", description: "High-performance utility-first styling pipeline.", stats: "110k commits", stars: 940, docsUrl: "https://tailwindcss.com", installed: true },
    { id: "node", name: "Node.js Platform", category: "backend", version: "20.10.0", maintainer: "OpenJS Foundation", description: "Asynchronous, event-driven runtime environment.", stats: "75k API runs", stars: 760, docsUrl: "https://nodejs.org", installed: false }
  ]);

  const handleInstallToggle = (skillId: string, installed: boolean) => {
    setSkills((prevSkills) =>
      prevSkills.map((sk) => (sk.id === skillId ? { ...sk, installed } : sk))
    );
  };

  const installedCount = skills.filter((sk) => sk.installed).length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const savedMode = window.localStorage.getItem("portfolio-mode");
    if (savedMode === "light" || savedMode === "dark") {
      setMode(savedMode);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem("portfolio-mode", mode);
  }, [mode]);

  const searchableFiles = [
    { title: "index.config.ts", sec: "hero", desc: "Hero portfolio customizer" },
    { title: "modules.json", sec: "skills", desc: "Installed active stacks registry" },
    { title: "awesome-projects.json", sec: "projects", desc: "Product browser previews" },
    { title: "docs/experience.md", sec: "docs", desc: "Professional chronology docs" },
    { title: "terminal.sh", sec: "terminal", desc: "Interactive CLI playground console" },
    { title: "hub/contact.tsx", sec: "contact", desc: "NuxtHub serverless contact form" }
  ];

  const filteredSearchFiles = searchableFiles.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen nuxt-grid-pattern selection:bg-brand-500/30 bg-gray-100 text-slate-950 dark:bg-gray-950 dark:text-slate-100 transition-colors duration-300">
      <div className="nuxt-grid-glow hidden dark:block" />

      {matrixRain && (
        <div className="fixed inset-0 pointer-events-none z-30 opacity-[0.06] overflow-hidden select-none">
          <div className="flex justify-around text-brand-500 dark:text-brand-400 font-mono text-[10px] uppercase">
            {Array.from({ length: 24 }).map((_, i) => (
              <div 
                key={i} 
                className="matrix-stream"
                style={{ animationDelay: `${Math.random() * 5}s`, animationDuration: `${5 + Math.random() * 10}s` }}
              >
                {Array.from({ length: 30 }).map(() => String.fromCharCode(33 + Math.floor(Math.random() * 90))).join("\n")}
              </div>
            ))}
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-950/30 dark:bg-slate-950/70 backdrop-blur-sm">
          <div className="fixed inset-0" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#04061a]/95 shadow-2xl overflow-hidden animate-float">
            <div className="flex items-center border-b border-slate-200 dark:border-white/5 px-4 py-3.5">
              <Search className="h-5 w-5 text-slate-400 mr-2.5" />
              <input
                type="text"
                placeholder="Search file systems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white border-none outline-none focus:ring-0 placeholder-slate-400 dark:placeholder-slate-500"
                autoFocus
              />
              <button 
                onClick={() => setSearchOpen(false)}
                className="rounded bg-slate-100 border border-slate-200 p-1 text-slate-500 hover:text-slate-900 dark:bg-white/5 dark:border-white/5 dark:text-slate-400 dark:hover:text-white cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[280px] overflow-y-auto p-2.5 space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2.5 block mb-1">
                Virtual File System
              </span>
              {filteredSearchFiles.length > 0 ? (
                filteredSearchFiles.map((file) => (
                  <button
                    key={file.sec}
                    onClick={() => {
                      setActiveSection(file.sec);
                      setSearchOpen(false);
                      setSearchQuery("");
                      addLog(`[Router] Dispatched quick file link lookup: ${file.title}`);
                    }}
                    className="w-full rounded-xl px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:text-brand-600 dark:bg-white/[0.02] dark:border-white/5 dark:text-slate-400 dark:group-hover:text-white transition">
                        <Terminal className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-mono font-bold text-slate-700 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 transition">
                          {file.title}
                        </span>
                        <span className="text-[10px] text-slate-500">{file.desc}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-brand-500 dark:text-slate-600 dark:group-hover:text-white transition" />
                  </button>
                ))
              ) : (
                <div className="text-center py-8">
                  <span className="text-xs text-slate-500 block">No matching configurations found.</span>
                </div>
              )}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:border-white/5 dark:bg-[#01020a]">
              <span className="flex items-center gap-1"><Cpu className="h-3.5 w-3.5" /> HMR: Listening</span>
              <span>ESC to cancel</span>
            </div>
          </div>
        </div>
      )}

      <Header mode={mode} setMode={setMode} installedCount={installedCount} activeSection={activeSection} setActiveSection={setActiveSection} ssrEnabled={ssrEnabled} onSearchClick={() => setSearchOpen(true)} />

      <main className="relative">
        {activeSection === "hero" && (
          <>
            <Hero mode={mode} activeSection={activeSection} setActiveSection={setActiveSection} ssrEnabled={ssrEnabled} setSsrEnabled={setSsrEnabled} devtoolsEnabled={devtoolsEnabled} setDevtoolsEnabled={setDevtoolsEnabled} installedCount={installedCount} />
            <div>
              <SkillsRegistry addLog={addLog} onInstallToggle={handleInstallToggle} skills={skills} />
            </div>
            <div className="border-t border-slate-200/50 bg-slate-100/50 dark:bg-slate-950/10 dark:border-white/5">
              <ProjectsShowcase addLog={addLog} />
            </div>
          </>
        )}
        {activeSection === "skills" && <SkillsRegistry addLog={addLog} onInstallToggle={handleInstallToggle} skills={skills} />}
        {activeSection === "projects" && <ProjectsShowcase addLog={addLog} />}
        {activeSection === "docs" && <DocsExperience addLog={addLog} />}
        {activeSection === "terminal" && <TerminalConsole addLog={addLog} matrixRain={matrixRain} setMatrixRain={setMatrixRain} installedCount={installedCount} />}
        {activeSection === "contact" && <ContactHub addLog={addLog} />}
      </main>

      <DevTools ssrEnabled={ssrEnabled} setSsrEnabled={setSsrEnabled} devtoolsEnabled={devtoolsEnabled} activeSection={activeSection} setActiveSection={setActiveSection} installedCount={installedCount} logs={logs} addLog={addLog} matrixRain={matrixRain} setMatrixRain={setMatrixRain} />

      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}