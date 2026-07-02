// src/components/Hero.tsx
import { useState, useEffect } from "react";
import { Terminal, Copy, Check, Sparkles, Code2, Globe, Cpu, ChevronRight, Zap } from "lucide-react";

interface HeroProps {
  mode?: "light" | "dark"; // Kept in interface so it matches App.tsx without errors, though styled strictly via Tailwind now
  activeSection: string;
  setActiveSection: (sec: string) => void;
  ssrEnabled: boolean;
  setSsrEnabled: (val: boolean) => void;
  devtoolsEnabled: boolean;
  setDevtoolsEnabled: (val: boolean) => void;
  installedCount: number;
}

export default function Hero({
  activeSection,
  setActiveSection,
  ssrEnabled,
  setSsrEnabled,
  devtoolsEnabled,
  setDevtoolsEnabled,
  installedCount
}: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState<"low" | "medium" | "high">("medium");
  const [mockLoading, setMockLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"config" | "output">("config");

  // Typewriter style for hero dynamic text
  const [textIndex, setTextIndex] = useState(0);
  const words = ["Lightning Fast", "Highly Intuitive", "Edge Ready", "Developer Approved"];
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: any;
    const currentWord = words[textIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayedText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex]);

  const copyCommand = () => {
    navigator.clipboard.writeText("npx alex-dev init");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simulated config reload
  const handleConfigToggle = (action: () => void) => {
    setMockLoading(true);
    action();
    setTimeout(() => {
      setMockLoading(false);
    }, 450);
  };

  const getShadowClass = () => {
    if (glowIntensity === "low") return "shadow-none";
    if (glowIntensity === "medium") return "shadow-[0_10px_25px_-10px_oklch(0.72 0.16 250)] dark:shadow-[0_10px_25px_-10px_oklch(0.72 0.16 250)]";
    return "shadow-[0_15px_40px_-5px_oklch(0.62 0.19 250)] dark:shadow-[0_15px_40px_-5px_oklch(0.62 0.19 250)]";
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top announcement badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center space-x-2 rounded-full border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.03] p-1 pr-3 text-xs text-slate-600 dark:text-slate-400 transition-colors">
            <span className="rounded-full px-2 py-0.5 text-[10px] font-mono font-extrabold tracking-wide uppercase bg-brand-500 text-white dark:bg-[#00DC82] dark:text-[#020420]">
              NEW
            </span>
            <span className="flex items-center text-[11px] font-medium tracking-tight">
              Portfolio Engine v3.0 released
              <Sparkles className="ml-1.5 h-3 w-3 text-amber-500 dark:text-amber-400 animate-spin" />
            </span>
          </div>
        </div>

        {/* Headline content */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl md:text-7xl transition-colors">
            The Intuitive <br className="hidden sm:inline" />
            <span className="bg-linear-to-t from-brand-700 to-brand-500 dark:from-brand-600 dark:to-brand-400 bg-clip-text text-transparent">
              Developer Portfolio
            </span>{" "}
            Framework
          </h1>

          <p className="mx-auto max-w-2xl text-base text-slate-600 dark:text-slate-400 sm:text-lg md:text-xl font-normal leading-relaxed transition-colors">
            An open-source, modern-performance workspace. Build gorgeous developer profiles, showcase modules, edit live configurations, and inspect real-time system performance.
          </p>

          {/* Interactive command executor */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <div className="flex items-center space-x-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#04061a] px-4 py-2.5 w-full max-w-xs sm:w-auto font-mono text-xs transition-colors">
              <Terminal className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              <span className="text-slate-900 dark:text-slate-300 transition-colors">npx alex-dev init</span>
              <button 
                onClick={copyCommand}
                className="ml-auto transition duration-150 cursor-pointer text-slate-500 hover:text-slate-900 dark:hover:text-white"
                title="Copy initialization command"
              >
                {copied ? <Check className="h-4 w-4 text-brand-500 dark:text-brand-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setActiveSection("skills")}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-400 dark:border-brand-300 px-5 py-2.5 font-sans text-xs font-semibold shadow-xs transition-all duration-200 cursor-pointer w-full sm:w-auto bg-brand-500 text-white  hover:bg-brand-600 dark:bg-brand-400 dark:hover:bg-brand-500/90"
              >
                Get Started
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setActiveSection("terminal")}
                className="flex items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 font-sans text-xs font-semibold border transition-all duration-200 cursor-pointer w-full sm:w-auto bg-brand-50 text-brand-600 border-brand-200 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:border-brand-500/25 dark:hover:bg-brand-500/20"
              >
                <Zap className="h-4 w-4" />
                Live CLI
              </button>
            </div>
          </div>

          {/* Real-time reactive typewriter display */}
          <div className="pt-2">
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 transition-colors">
              ⚡ Featuring:{" "}
              <span className="font-semibold text-brand-600 dark:text-brand-400">
                {displayedText}
              </span>
              <span className="terminal-cursor"></span>
            </span>
          </div>

        </div>

        {/* Interactive Config Sandbox Block */}
        <div className="mt-16 md:mt-24">
            <div className="mx-auto max-w-5xl rounded-2xl border border-white dark:border-white/10 bg-white/95 dark:bg-[#030514]/90 backdrop-blur-md shadow-sm overflow-hidden transition-colors duration-300">
              
              {/* Window top bar */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#01030e] px-4 py-3 transition-colors">
                <div className="flex items-center space-x-2">
                  <span className="h-3 w-3 rounded-full bg-[#ef4444]" />
                  <span className="h-3 w-3 rounded-full bg-[#f59e0b]" />
                  <span className="h-3 w-3 rounded-full bg-[#10b981]" />
                  <span className="ml-2 font-mono text-xs text-slate-500">~/projects/alex-portfolio/nuxt.config.ts</span>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setActiveTab("config")}
                    className={`rounded-md px-2.5 py-1 text-xs font-mono transition cursor-pointer ${
                      activeTab === "config"
                        ? "bg-slate-200/60 text-slate-950 font-semibold dark:bg-white/10 dark:text-white"
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                  >
                    portfolio.config.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("output")}
                    className={`rounded-md px-2.5 py-1 text-xs font-mono transition cursor-pointer ${
                      activeTab === "output"
                        ? "bg-slate-200/60 text-slate-950 font-semibold dark:bg-white/10 dark:text-white"
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                  >
                    Live Preview Mode
                  </button>
                </div>
              </div>

              {/* Config workspace content */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[350px]">
                
                {/* Left Column: Interactive Controls */}
                <div className="col-span-1 md:col-span-5 border-r border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#030514]/90 p-6 flex flex-col justify-between transition-colors">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors">
                        <Code2 className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                        Portfolio Configurator
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal transition-colors">
                        Toggle active configuration flags to test real-time component updates and hydration scores.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* SSR Toggle */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white transition-colors">Server Side Rendering (SSR)</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 transition-colors">Pre-render page layouts on server edge</span>
                        </div>
                        <button
                          onClick={() => handleConfigToggle(() => setSsrEnabled(!ssrEnabled))}
                          className={`relative inline-flex h-5 w-10 items-center rounded-full transition cursor-pointer ${
                            ssrEnabled ? "bg-brand-500 dark:bg-[#00DC82]" : "bg-slate-300 dark:bg-white/10"
                          }`}
                        >
                          <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-[#020420] transition duration-200 ${
                            ssrEnabled ? "translate-x-5.5" : "translate-x-1"
                          }`} />
                        </button>
                      </div>

                      {/* DevTools Toggle */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white transition-colors">Nuxt DevTools Panel</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 transition-colors">Inject advanced bottom debugger drawer</span>
                        </div>
                        <button
                          onClick={() => handleConfigToggle(() => setDevtoolsEnabled(!devtoolsEnabled))}
                          className={`relative inline-flex h-5 w-10 items-center rounded-full transition cursor-pointer ${
                            devtoolsEnabled ? "bg-brand-500 dark:bg-[#00DC82]" : "bg-slate-300 dark:bg-white/10"
                          }`}
                        >
                          <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-[#020420] transition duration-200 ${
                            devtoolsEnabled ? "translate-x-5.5" : "translate-x-1"
                          }`} />
                        </button>
                      </div>

                      {/* Glow Intensity Selector */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white transition-colors">Theme Glow Intensity</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 transition-colors">Control strength of neon accent glow</span>
                        </div>
                        <div className="flex rounded-lg p-0.5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 transition-colors">
                          {(["low", "medium", "high"] as const).map((g) => (
                            <button
                              key={g}
                              onClick={() => handleConfigToggle(() => setGlowIntensity(g))}
                              className={`rounded px-2 py-0.5 text-[9px] font-mono font-bold capitalize transition cursor-pointer ${
                                glowIntensity === g 
                                  ? "bg-slate-100 text-slate-950 dark:bg-white/10 dark:text-white"
                                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-400"
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Active theme color display (Hardcoded representation) */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white transition-colors">Target Framework Accent</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 transition-colors">Palette switch color matches</span>
                        </div>
                        <span className="font-mono text-xs font-bold uppercase text-brand-600 dark:text-brand-400 transition-colors">
                          brand
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-white/10 mt-4 transition-colors">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 transition-colors">
                      <span>Config State:</span>
                      <span className="text-brand-500 dark:text-brand-400 flex items-center gap-1 transition-colors">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75"></span>
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                        </span>
                        synchronized
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Code Editor View or Live Preview render */}
                <div className="col-span-1 md:col-span-7 p-6 relative flex flex-col justify-between bg-white dark:bg-[#01020b]/95 transition-colors">
                  
                  {/* Loader Overlay */}
                  {mockLoading && (
                    <div className="absolute inset-0 bg-white/90 dark:bg-[#01020b]/90 flex flex-col items-center justify-center z-10 transition-colors">
                      <span className="h-7 w-7 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
                      <span className="mt-3 font-mono text-xs text-slate-600 dark:text-slate-400">Rebuilding bundle with HMR...</span>
                    </div>
                  )}

                  {activeTab === "config" ? (
                    /* Code Editor Mock */
                    <pre className="font-mono text-[11px] leading-relaxed text-slate-900 dark:text-slate-300 overflow-x-auto transition-colors">
                      <code>
                        <span className="text-slate-500 dark:text-slate-500">// portfolio.config.ts</span>{"\n"}
                        <span className="text-[#db2777] dark:text-[#f472b6]">export default</span> <span className="text-[#0284c7] dark:text-[#38bdf8]">definePortfolioConfig</span>{"({"}{"\n"}
                        {"  "}developer: {"{"}{"\n"}
                        {"    "}name: <span className="text-brand-600 dark:text-brand-300">"Alex Dev"</span>,{"\n"}
                        {"    "}role: <span className="text-brand-600 dark:text-brand-300">"Senior Frontend Architect"</span>,{"\n"}
                        {"    "}status: <span className="text-brand-600 dark:text-brand-300">"Available for Hire"</span>{"\n"}
                        {"  "}{"}"},{"\n"}
                        {"  "}ssr: <span className="text-amber-600 dark:text-amber-400">{ssrEnabled.toString()}</span>,{"\n"}
                        {"  "}devtools: <span className="text-amber-600 dark:text-amber-400">{devtoolsEnabled.toString()}</span>,{"\n"}
                        {"  "}loadedModules: <span className="text-purple-600 dark:text-purple-400">{installedCount}</span>,{"\n"}
                        {"  "}theme: <span className="text-brand-600 dark:text-brand-300">"brand"</span>,{"\n"}
                        {"  "}visualGlow: <span className="text-brand-600 dark:text-brand-300">"{glowIntensity}"</span>,{"\n"}
                        {"  "}uiKit: <span className="text-brand-600 dark:text-brand-300">"@nuxt/ui-pro"</span>{"\n"}
                        {"})"}{"\n"}
                      </code>
                    </pre>
                  ) : (
                    /* Visual Output Preview Mock */
                    <div className="flex-1 flex flex-col justify-center items-center">
                      <div 
                        className={`w-full max-w-sm rounded-xl p-5 border border-brand-200 dark:border-brand-500/20 text-left transition-all duration-300 relative overflow-hidden bg-slate-50 dark:bg-slate-950/90 ${getShadowClass()}`}
                      >
                        <div className="flex items-center justify-between mb-4 border-b border-slate-200 dark:border-white/5 pb-2 transition-colors">
                          <div className="flex items-center space-x-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 dark:bg-brand-400" />
                            <span className="font-mono text-[9px] font-semibold text-slate-600 dark:text-slate-400">SSR Live Preview</span>
                          </div>
                          <span className="rounded px-1.5 py-0.5 text-[8px] font-mono text-brand-600 border bg-white border-slate-200 dark:bg-white/5 dark:text-brand-400 dark:border-white/5 transition-colors">
                            99 Lighthouse
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white transition-colors">Alex Dev</h4>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 transition-colors">Senior Frontend Architect</p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            <span className="rounded px-1.5 py-0.5 text-[8.5px] font-mono bg-white border border-slate-200 text-slate-700 dark:bg-white/5 dark:border-white/10 dark:text-slate-300 transition-colors">
                              {installedCount} installed modules
                            </span>
                            <span className="rounded px-1.5 py-0.5 text-[8.5px] font-mono bg-white border border-slate-200 text-slate-700 dark:bg-white/5 dark:border-white/10 dark:text-slate-300 transition-colors">
                              ssr: {ssrEnabled ? "on" : "off"}
                            </span>
                          </div>

                          <div className="rounded-lg p-2.5 border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.02] transition-colors">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 transition-colors">Edge Rendering Latency:</span>
                              <span className="text-[10px] text-brand-600 dark:text-brand-400 font-mono font-bold transition-colors">
                                {ssrEnabled ? "14ms (cache hit)" : "120ms (client bounce)"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Performance stats bar */}
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-500 transition-colors">
                    <span className="flex items-center gap-1">
                      <Globe className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                      Edge nodes: 31/32 online
                    </span>
                    <span className="flex items-center gap-1">
                      <Cpu className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                      HMR: 12ms
                    </span>
                  </div>

                </div>

              </div>

            </div>
        </div>

      </div>
    </section>
  );
}