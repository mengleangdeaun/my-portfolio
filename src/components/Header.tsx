// src/components/Header.tsx
import { Search } from "lucide-react";

interface HeaderProps {
  mode: "light" | "dark";
  setMode: (mode: "light" | "dark") => void;
  installedCount: number;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  ssrEnabled: boolean;
  onSearchClick: () => void;
}

export default function Header({ mode, setMode, installedCount, activeSection, setActiveSection, onSearchClick }: HeaderProps) {
  const menuItems = [
    { id: "hero", label: "Home" },
    { id: "skills", label: "Modules", count: installedCount },
    { id: "projects", label: "Projects", isLive: true },
    { id: "docs", label: "Experience", badgeLabel: "v3" },
    { id: "terminal", label: "Terminal" },
    { id: "contact", label: "NuxtHub" }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-xl border-slate-200/70 bg-white/80 text-slate-950 dark:border-white/5 dark:bg-[#020420]/80 dark:text-slate-100 transition-colors duration-300">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex cursor-pointer items-center space-x-3 transition hover:opacity-90" onClick={() => setActiveSection("hero")}>
          
          {/* Logo element directly uses Brand colors now */}
          {/* <div className="relative h-8 w-8 text-white">
            <svg viewBox="0 0 45 35" fill="none" className="h-full w-full">
              <path d="M17 35L31 10L45 35H17Z" fill="#00C58E" fillOpacity="0.8" />
              <path d="M0 35L17 5L34 35H0Z" fill="#00DC82" />
              <path d="M8.5 20L17 5L25.5 20H8.5Z" fill="white" fillOpacity="0.15" />
            </svg>
          </div> */}
          
          <div className="flex flex-col">
            <div className="flex items-center space-x-1">
              <span className="font-sans font-bold tracking-tight text-slate-950 dark:text-white transition-colors">Mengleang</span>
              <span className="font-mono text-xs font-semibold text-brand-600 dark:text-brand-400 transition-colors">.dev</span>
            </div>
            <span className="hidden font-mono text-[9px] tracking-wider uppercase sm:inline-block text-slate-500 dark:text-slate-400 transition-colors">
             FullStack Developer
            </span>
          </div>
        </div>

        <nav className="hidden items-center space-x-1 md:flex">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 font-sans text-sm font-medium transition duration-200 cursor-pointer ${
                  isActive
                    ? "text-brand-700 bg-brand-50 border border-brand-200 dark:text-white dark:bg-white/5 dark:border-white/10"
                    : "text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.02] dark:hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="flex h-4 items-center justify-center rounded-full px-1 text-[9px] font-mono font-bold leading-none bg-brand-100 text-brand-600 border border-brand-200 dark:bg-brand-500/10 dark:text-brand-400 dark:border-brand-500/20 transition-colors">
                    {item.count}
                  </span>
                )}
                {item.isLive && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                  </span>
                )}
                {item.badgeLabel && (
                  <span className="rounded-full px-1 py-[1px] text-[8px] font-mono bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300 transition-colors">
                    {item.badgeLabel}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center space-x-2">
          <button onClick={onSearchClick} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-white focus:outline-none focus:ring-1 focus:ring-brand-500/50 md:w-36 md:justify-between md:px-2 cursor-pointer transition-colors">
            <div className="flex items-center space-x-1.5">
              <Search className="h-4 w-4" />
              <span className="hidden text-xs md:inline text-slate-500 dark:text-slate-400">Search...</span>
            </div>
            <span className="hidden rounded px-1 py-0.5 text-[9px] font-mono md:inline bg-slate-200/50 text-slate-600 border border-slate-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/5">⌘K</span>
          </button>
          
          <div className="flex items-center border-l border-slate-200 dark:border-white/5 pl-2 space-x-1 transition-colors">
             {/* ... Social SVGs removed for brevity, keep the same as previous file ... */}
          </div>

          <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-white transition-colors cursor-pointer" title="Toggle mode">
             <svg viewBox="0 0 24 24" className="h-4 w-4">
              {mode === "dark" ? (
                <path fill="currentColor" d="M12 3.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V4a.75.75 0 0 1 .75-.75Zm0 14.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75Zm8.5-6.25a.75.75 0 0 1 .75.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75Zm-17 0a.75.75 0 0 1 .75.75H4a.75.75 0 0 1 0 1.5H2.5a.75.75 0 0 1-.75-.75Zm13.2 6.05a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm-10.4 0a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06L4.85 18.6a.75.75 0 0 1 0-1.06Zm10.4-10.4a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm-10.4 0a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06L4.85 4.85a.75.75 0 0 1 0-1.06Zm6.2 2.9a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5Z" />
              ) : (
                <path fill="currentColor" d="M12 2.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3.5A.75.75 0 0 1 12 2.75Zm0 17a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75Zm8.5-8.25a.75.75 0 0 1 .75.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75Zm-17 0a.75.75 0 0 1 .75.75H4a.75.75 0 0 1 0 1.5H2.5a.75.75 0 0 1-.75-.75Zm12.6 6.05a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm-10.4 0a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06L4.85 18.6a.75.75 0 0 1 0-1.06Zm10.4-10.4a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm-10.4 0a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06L4.85 4.85a.75.75 0 0 1 0-1.06Zm8.05 10.4a5.5 5.5 0 1 0-7.778-7.778 7.25 7.25 0 1 1 7.778 7.778Z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}