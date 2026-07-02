// src/components/DevTools.tsx
import { useState, useEffect } from "react";
import { 
  X, Info, FolderGit, BarChart2, Settings, Activity, RotateCcw, Zap, Minimize2, Maximize2, Check 
} from "lucide-react";

interface DevToolsProps {
  ssrEnabled: boolean;
  setSsrEnabled: (val: boolean) => void;
  devtoolsEnabled: boolean;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  installedCount: number;
  logs: string[];
  addLog: (logMessage: string) => void;
  matrixRain: boolean;
  setMatrixRain: (val: boolean) => void;
}

export default function DevTools({
  ssrEnabled,
  setSsrEnabled,
  devtoolsEnabled,
  activeSection,
  setActiveSection,
  installedCount,
  logs,
  addLog,
  matrixRain,
  setMatrixRain
}: DevToolsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "routes" | "assets" | "settings" | "logs">("overview");
  const [isMinimized, setIsMinimized] = useState(false);

  // Optimizer simulation states
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizeProgress, setOptimizeProgress] = useState(0);
  const [assetSizes, setAssetSizes] = useState({
    mainJs: 142.8,
    indexCss: 24.5,
    heroAsset: 112.0
  });

  // Track page loads
  useEffect(() => {
    addLog(`[DevTools] Connected successfully to unified theme.`);
  }, [addLog]);

  if (!devtoolsEnabled) {
    return null;
  }

  // Handle asset compression
  const runAssetOptimization = () => {
    setIsOptimizing(true);
    setOptimizeProgress(0);
    addLog("[DevTools] Running bundle compression optimizer...");
    
    const interval = setInterval(() => {
      setOptimizeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAssetSizes({
            mainJs: 78.4,
            indexCss: 14.1,
            heroAsset: 56.5
          });
          setIsOptimizing(false);
          addLog("[DevTools] Bundle compression completed! Reduced static bundle size by 47.8%.");
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  // Reset optimization
  const resetAssetSizes = () => {
    setAssetSizes({
      mainJs: 142.8,
      indexCss: 24.5,
      heroAsset: 112.0
    });
    addLog("[DevTools] Reset asset sizes to default non-optimized files.");
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex flex-col items-center justify-end px-4 pointer-events-none">
      
      {/* 1. CLOSED FLOATING PILL */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            addLog("[DevTools] Dashboard drawer opened.");
          }}
          className="pointer-events-auto flex items-center space-x-2.5 rounded-full border border-slate-200 bg-white/90 px-4 py-2 shadow-xl backdrop-blur-md cursor-pointer hover:border-slate-300 hover:scale-105 transition-all group dark:border-white/10 dark:bg-[#04071d]/90 dark:shadow-2xl dark:hover:border-white/20"
        >
          {/* Logo element */}
          <div className="relative h-4 w-5">
            <svg viewBox="0 0 45 35" fill="none" className="h-full w-full">
              <path d="M17 35L31 10L45 35H17Z" fill="#00C58E" fillOpacity="0.8" />
              <path d="M0 35L17 5L34 35H0Z" fill="#00DC82" />
            </svg>
          </div>
          <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wide flex items-center gap-1.5 transition-colors">
            Nuxt DevTools
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
          </span>
          <span className="h-4 w-[1px] bg-slate-200 dark:bg-white/10 transition-colors" />
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 transition-colors">
            HMR: <span className="text-emerald-600 dark:text-emerald-400 font-bold">12ms</span>
          </span>
          <span className="h-4 w-[1px] bg-slate-200 dark:bg-white/10 hidden sm:inline transition-colors" />
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 hidden sm:inline transition-colors">
            Active: <span className="text-slate-900 dark:text-white capitalize">{activeSection}</span>
          </span>
        </button>
      )}

      {/* 2. OPENED DRAWER */}
      {isOpen && (
        <div 
          className={`pointer-events-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl overflow-hidden transition-all duration-300 dark:border-white/10 dark:bg-[#04061a]/95 ${
            isMinimized ? "h-14" : "h-[420px]"
          }`}
        >
          {/* Top Header of drawer */}
          <div className="flex h-13 items-center justify-between border-b border-slate-200 bg-slate-50 px-4 dark:border-white/5 dark:bg-[#01030e] transition-colors">
            
            <div className="flex items-center space-x-3">
              <div className="relative h-4.5 w-5.5">
                <svg viewBox="0 0 45 35" fill="none" className="h-full w-full">
                  <path d="M17 35L31 10L45 35H17Z" fill="#00C58E" fillOpacity="0.8" />
                  <path d="M0 35L17 5L34 35H0Z" fill="#00DC82" />
                </svg>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white transition-colors">Nuxt DevTools</span>
                <span className="rounded bg-emerald-100 border border-emerald-200 px-1 py-[1px] text-[8px] font-mono text-emerald-700 font-bold dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 transition-colors">
                  LOCAL v3.0.1
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            {!isMinimized && (
              <nav className="hidden sm:flex items-center space-x-1">
                {[
                  { id: "overview", label: "Overview", icon: Info },
                  { id: "routes", label: "Routes Inspector", icon: FolderGit },
                  { id: "assets", label: "Asset Analyzer", icon: BarChart2 },
                  { id: "settings", label: "Stylizer", icon: Settings },
                  { id: "logs", label: "Live Logs", icon: Activity }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1 text-xs font-mono font-medium transition-colors cursor-pointer ${
                        isActive 
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" 
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.02] border border-transparent"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Control Buttons */}
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white cursor-pointer transition-colors"
                title={isMinimized ? "Maximize DevTools" : "Minimize DevTools"}
              >
                {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  addLog("[DevTools] Closed DevTools panel.");
                }}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-red-100 hover:text-red-600 dark:text-slate-400 dark:hover:bg-[#ef4444]/20 dark:hover:text-[#ef4444] cursor-pointer transition-colors"
                title="Close DevTools"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Tab content area (Only render if not minimized) */}
          {!isMinimized && (
            <div className="h-[355px] bg-slate-50 dark:bg-[#030414] overflow-y-auto p-5 transition-colors">
              
              {/* Tab 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-8 space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500 font-mono mb-2 transition-colors">
                        Diagnostics & Performance Metrics
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 transition-colors">
                        Diagnostics represent page performance benchmarks, virtual memory metrics, and hydration statistics for the portfolio frame.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500 uppercase transition-colors">Page Load speed</span>
                        <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 transition-colors">0.08s</div>
                        <span className="text-[9px] text-slate-500">Hydration complete</span>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500 uppercase transition-colors">Interactive Route</span>
                        <div className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400 mt-1 uppercase transition-colors">/{activeSection}</div>
                        <span className="text-[9px] text-slate-500">Fast path rendering</span>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-3 col-span-2 sm:col-span-1 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500 uppercase transition-colors">Total Bundle Size</span>
                        <div className="text-lg font-bold font-mono text-amber-600 dark:text-yellow-400 mt-1 transition-colors">
                          {(assetSizes.mainJs + assetSizes.indexCss + assetSizes.heroAsset).toFixed(1)} KB
                        </div>
                        <span className="text-[9px] text-slate-500">Optimizations: active</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/5 dark:bg-[#01020d] transition-colors">
                      <h5 className="text-[11px] font-mono text-slate-700 dark:text-slate-400 font-bold mb-2 uppercase flex items-center gap-1.5 transition-colors">
                        <Activity className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400 animate-pulse" />
                        Edge Server Checklist
                      </h5>
                      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 transition-colors">
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>HMR (Hot Module Replace): OK</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 transition-colors">
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>SSR Render Cache: Hit</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 transition-colors">
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Installed Modules: {installedCount}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 transition-colors">
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Cloudflare DNS Routing: OK</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-white dark:bg-slate-950/95 rounded-xl border border-slate-200 dark:border-white/5 p-4 flex flex-col justify-between transition-colors">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider block mb-3 transition-colors">
                        Server Engine Config
                      </span>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-600 dark:text-slate-400 transition-colors">SSR Rendering:</span>
                        <button 
                          onClick={() => setSsrEnabled(!ssrEnabled)}
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
                            ssrEnabled 
                              ? "bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" 
                              : "bg-orange-100 text-orange-700 border border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20"
                          }`}
                        >
                          {ssrEnabled ? "SSR ENABLED" : "SPA EXCLUSIVE"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-600 dark:text-slate-400 transition-colors">Loaded Modules:</span>
                        <span className="text-slate-900 dark:text-white font-bold transition-colors">{installedCount}</span>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-200 dark:border-white/5 mt-4 transition-colors">
                      <div className="rounded bg-slate-50 p-2 border border-slate-200 dark:bg-white/5 dark:border-white/5 transition-colors">
                        <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-normal transition-colors">
                            The dynamic theme colors were removed in this version. The app natively uses standard Tailwind utility classes for consistent dark and light modes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: ROUTES */}
              {activeTab === "routes" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500 font-mono mb-2 transition-colors">
                      Interactive Router Inspection
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 transition-colors">
                      Nuxt maps folders directly to page routes. You can inspect the application directory trees and navigate between pages instantly.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono">
                    {[
                      { path: "/", id: "hero", label: "index.tsx", desc: "Hero Landing Banner" },
                      { path: "/skills", id: "skills", label: "modules.tsx", desc: "Skills Module Registry" },
                      { path: "/projects", id: "projects", label: "projects.tsx", desc: "Awesome Projects Showcase" },
                      { path: "/experience", id: "docs", label: "docs/experience.md", desc: "Documentation Bio Timeline" },
                      { path: "/terminal", id: "terminal", label: "terminal.tsx", desc: "Interactive Sandbox Shell" },
                      { path: "/contact", id: "contact", label: "hub/contact.tsx", desc: "NuxtHub Serverless Deploy" }
                    ].map((route) => {
                      const isActive = activeSection === route.id;
                      return (
                        <button
                          key={route.id}
                          onClick={() => {
                            setActiveSection(route.id);
                            addLog(`[Router] Dispatched pushState navigation to route: ${route.path}`);
                          }}
                          className={`rounded-xl p-3 text-left border cursor-pointer transition-colors ${
                            isActive 
                              ? "bg-white border-emerald-300 shadow-md text-slate-900 dark:bg-white/5 dark:border-white/10 dark:text-white dark:shadow-xl" 
                              : "bg-white/50 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:bg-slate-950/40 dark:border-white/5 dark:text-slate-400 dark:hover:border-white/10 dark:hover:text-white"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold font-mono transition-colors">{route.path}</span>
                            {isActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 transition-colors" />
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-300 font-bold mb-0.5 transition-colors">{route.label}</div>
                          <div className="text-[9px] text-slate-400 dark:text-slate-500 leading-normal transition-colors">{route.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: ASSETS */}
              {activeTab === "assets" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500 font-mono mb-2 transition-colors">
                        Bundle & Static Assets Analyzer
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed transition-colors">
                        Assess package sizes of index files. Press the optimization algorithm button to compress code, lazy-load pictures, and clean dead branches.
                      </p>
                    </div>
                    <div className="space-y-2 font-mono text-xs">
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-slate-600 dark:text-slate-400 transition-colors">client_bundle.js</span>
                        <div className="flex items-center space-x-2">
                          <span className={`${assetSizes.mainJs < 100 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-yellow-400"} transition-colors`}>
                            {assetSizes.mainJs.toFixed(1)} KB
                          </span>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase transition-colors">JS Bundle</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-slate-600 dark:text-slate-400 transition-colors">compiled_utilities.css</span>
                        <div className="flex items-center space-x-2">
                          <span className={`${assetSizes.indexCss < 20 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-yellow-400"} transition-colors`}>
                            {assetSizes.indexCss.toFixed(1)} KB
                          </span>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase transition-colors">Tailwind</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                        <span className="text-slate-600 dark:text-slate-400 transition-colors">hero_avatar.png</span>
                        <div className="flex items-center space-x-2">
                          <span className={`${assetSizes.heroAsset < 80 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-yellow-400"} transition-colors`}>
                            {assetSizes.heroAsset.toFixed(1)} KB
                          </span>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase transition-colors">WebP Image</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between dark:border-white/5 dark:bg-[#01020d] transition-colors">
                    <div>
                      <span className="text-[10px] font-mono text-slate-600 dark:text-slate-500 uppercase tracking-wider block mb-3 font-semibold transition-colors">
                        Gzip/Brotli Compression Tool
                      </span>
                      
                      {isOptimizing ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="text-slate-500 dark:text-slate-400 animate-pulse transition-colors">Running Brotli algorithm...</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold transition-colors">{optimizeProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-white/5 rounded-full h-1.5 overflow-hidden transition-colors">
                            <div 
                              className="h-full bg-emerald-500 dark:bg-[#00DC82] transition-all" 
                              style={{ width: `${optimizeProgress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal transition-colors">
                            Static analyzer indicates that bundle files can be reduced by <strong>45%+</strong> utilizing tree-shaking and asset compression.
                          </p>
                          {assetSizes.mainJs < 100 && (
                            <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold mt-2 transition-colors">
                              <Check className="h-4 w-4" />
                              <span>Brotli optimized bundles active!</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <button
                        onClick={runAssetOptimization}
                        disabled={isOptimizing || assetSizes.mainJs < 100}
                        className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 font-sans text-xs font-bold cursor-pointer transition-colors ${
                          assetSizes.mainJs < 100 
                            ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed dark:bg-white/5 dark:text-slate-500 dark:border-white/5" 
                            : "bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-[#00DC82] dark:text-[#020420] dark:hover:opacity-90"
                        }`}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        Optimize Assets
                      </button>
                      {assetSizes.mainJs < 100 && (
                        <button
                          onClick={resetAssetSizes}
                          className="flex h-8.5 w-8.5 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white transition-colors"
                          title="Reset Asset Sizes"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: SETTINGS */}
              {activeTab === "settings" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500 font-mono mb-2 transition-colors">
                      Visual Stylizer Controls
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 transition-colors">
                      Configure secondary interactive visuals, terminal typing speeds, and UI animations of this page structure.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4 dark:border-white/5 dark:bg-slate-950/80 transition-colors">
                      {/* Matrix Rain Toggle */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-mono text-slate-900 dark:text-white transition-colors">Easter-Egg: Matrix Rain stream</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-500 transition-colors">Overlay digital stream across the screen</span>
                        </div>
                        <button
                          onClick={() => {
                            setMatrixRain(!matrixRain);
                            addLog(`[DevTools] Matrix Rain toggled: ${(!matrixRain).toString()}`);
                          }}
                          className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors cursor-pointer ${
                            matrixRain ? "bg-emerald-500 dark:bg-[#00DC82]" : "bg-slate-300 dark:bg-white/10"
                          }`}
                        >
                          <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-[#020420] transition duration-200 ${
                            matrixRain ? "translate-x-5.5" : "translate-x-1"
                          }`} />
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between dark:border-white/5 dark:bg-[#01020d] transition-colors">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-slate-600 dark:text-slate-500 uppercase tracking-wider block font-semibold transition-colors">
                          Custom Variables Export
                        </span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 transition-colors">
                          Settings defined here are compiled directly to client state storage, enabling HMR transitions across elements.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setMatrixRain(false);
                          setSsrEnabled(true);
                          addLog("[DevTools] Settings reset to factory standard.");
                        }}
                        className="w-full text-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 py-1.5 text-xs font-semibold cursor-pointer transition-colors dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
                      >
                        Reset Factory Defaults
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 5: LOGS */}
              {activeTab === "logs" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500 font-mono transition-colors">
                        Active Telemetry & Engine Logs
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 transition-colors">
                        Live dashboard compiling HMR rebuild speeds, edge queries, route transitions, and dev tools adjustments.
                      </p>
                    </div>
                    <button
                      onClick={() => addLog("[DevTools] Flushed console streams.")}
                      className="rounded bg-slate-100 border border-slate-200 px-2 py-0.5 text-[9px] font-mono text-slate-600 hover:text-slate-900 cursor-pointer dark:bg-white/5 dark:border-white/5 dark:text-slate-400 dark:hover:text-white transition-colors"
                    >
                      Clear Log Feed
                    </button>
                  </div>
                  
                  <div className="rounded-xl border border-slate-200 bg-white p-3 h-[200px] overflow-y-auto font-mono text-[10px] leading-relaxed text-slate-600 space-y-1 scrollbar-thin dark:border-white/5 dark:bg-slate-950 dark:text-slate-400 transition-colors">
                    {logs.map((log, idx) => (
                      <div key={idx} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] py-0.5 px-1 rounded flex items-start gap-1 transition-colors">
                        <span className="text-slate-400 dark:text-slate-600 shrink-0 transition-colors">[{new Date().toLocaleTimeString()}]</span>
                        <span className="break-all">{log}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}