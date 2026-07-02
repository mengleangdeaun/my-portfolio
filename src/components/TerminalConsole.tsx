// src/components/TerminalConsole.tsx
import React, { useState, useRef, useEffect } from "react";
import { Terminal, CornerDownLeft, HelpCircle } from "lucide-react";

interface TerminalConsoleProps {
  addLog: (msg: string) => void;
  matrixRain: boolean;
  setMatrixRain: (val: boolean) => void;
  installedCount: number;
}

export default function TerminalConsole({
  addLog,
  matrixRain,
  setMatrixRain,
  installedCount
}: TerminalConsoleProps) {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<Array<{ type: "input" | "output"; text: string | React.ReactNode }>>([
    { type: "output", text: "Welcome to Portfolio CLI v3.0 (React/Nuxt-hybrid engine)" },
    { type: "output", text: "Type 'help' or click any of the shortcut commands below to explore." }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Execute terminal instructions
  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    addLog(`[Terminal] User executed CLI command: "${trimmed}"`);

    // Add input command to history
    const newHistory = [...history, { type: "input" as const, text: `alex@portfolio:~$ ${cmd}` }];

    switch (trimmed) {
      case "help":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 py-1">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold transition-colors">Available Commands:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-600 dark:text-slate-300 transition-colors">
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">whoami</span> - Display detailed developer bio & ASCII art</div>
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">skills</span> - Print installed active framework stacks</div>
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">projects</span> - View local file structure tree of projects</div>
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">matrix</span> - Toggle retro matrix code falling stream</div>
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">stats</span> - View package diagnostic size checks</div>
                <div><span className="text-blue-600 dark:text-blue-400 font-semibold transition-colors">clear</span> - Clear current console terminal logs</div>
              </div>
            </div>
          )
        });
        break;

      case "whoami":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-3 py-1 font-mono">
              <pre className="text-emerald-600 dark:text-emerald-400 text-[10px] leading-tight select-none transition-colors">
{`    _     _                 _____                
   / \\   | | ___ __  __    |  _  \\  ___ _   __  
  / _ \\  | |/ _ \\\\ \\/ /    | | | | / _ \\ | / /  
 / ___ \\ | |  __/ >  <     | |_| |  __/ |/ /   
/_/   \\_\\|_|\\___|/_/\\_\\    |_____/ \\___|___/    `}
              </pre>
              <div className="text-slate-700 dark:text-slate-300 space-y-1.5 text-xs transition-colors">
                <div><strong className="text-slate-900 dark:text-white transition-colors">Name:</strong> Alex Dev</div>
                <div><strong className="text-slate-900 dark:text-white transition-colors">Role:</strong> Senior Software Engineer & Technical Architect</div>
                <div><strong className="text-slate-900 dark:text-white transition-colors">Philosophy:</strong> Creating elegant, bulletproof frontends that scale infinitely. Inspired by open source, clean configuration files, and fast hydration engines.</div>
                <div><strong className="text-slate-900 dark:text-white transition-colors">Focus:</strong> React, Next.js, Nuxt UI design patterns, Serverless, Cloudflare Edge, and state engines.</div>
                <div><strong className="text-slate-900 dark:text-white transition-colors">Location:</strong> Earth, remote-first.</div>
              </div>
            </div>
          )
        });
        break;

      case "skills":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-2 py-1 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold transition-colors">Installed Stack Registry modules ({installedCount} loaded):</div>
              <div className="space-y-1.5">
                <div>React.js      [████████████████████] 100% (Expert Module)</div>
                <div>TypeScript    [██████████████████░░] 90%  (Production Lead)</div>
                <div>Tailwind CSS  [████████████████████] 100% (Core Stylizer)</div>
                <div>Node.js       [████████████████░░░░] 80%  (Edge Functions)</div>
                <div>PostgreSQL    [██████████████░░░░░░] 70%  (Cloud DB / KV)</div>
              </div>
              <p className="text-[10px] text-slate-500 italic mt-1">
                Note: Install more skills in the "Modules" tab of the portfolio page structure!
              </p>
            </div>
          )
        });
        break;

      case "projects":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 py-1 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold transition-colors">📁 ~/projects/alex-portfolio/src/</div>
              <div>├── <span className="text-blue-600 dark:text-blue-400 transition-colors">components/</span></div>
              <div>│   ├── Header.tsx</div>
              <div>│   ├── Hero.tsx</div>
              <div>│   ├── DevTools.tsx</div>
              <div>│   ├── SkillsRegistry.tsx</div>
              <div>│   └── ProjectsShowcase.tsx</div>
              <div>├── <span className="text-blue-600 dark:text-blue-400 transition-colors">pages/</span></div>
              <div>│   ├── OmniScribe_Docs/ <span className="text-slate-400 dark:text-slate-500 font-bold transition-colors">(v3.0)</span></div>
              <div>│   ├── Vortex_Analytics/ <span className="text-slate-400 dark:text-slate-500 font-bold transition-colors">(v1.1)</span></div>
              <div>│   └── PulseFlow_UI/ <span className="text-slate-400 dark:text-slate-500 font-bold transition-colors">(v2.0)</span></div>
              <div>└── App.tsx</div>
            </div>
          )
        });
        break;

      case "matrix":
        setMatrixRain(!matrixRain);
        newHistory.push({
          type: "output",
          text: `[CLI] Toggled background digital matrix stream: ${(!matrixRain).toString().toUpperCase()}`
        });
        break;

      case "stats":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 py-1 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold transition-colors">Environment Diagnostics:</div>
              <div>Client Heap: 14.8 MB</div>
              <div>Active route: /terminal</div>
              <div>Hydration status: OK (HMR listening)</div>
              <div>Total loaded modules: {installedCount} packages registered</div>
            </div>
          )
        });
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      default:
        newHistory.push({
          type: "output",
          text: (
            <div className="text-[#ef4444] font-mono text-xs">
              bash: command not found: "{trimmed}". Type <span className="underline font-bold">help</span> to view active options.
            </div>
          )
        });
        break;
    }

    setHistory(newHistory);
    setInputVal("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 transition-colors">
          <Terminal className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          <span className="font-mono font-semibold">Developer Shell Sandbox</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl transition-colors">
          Interactive <span className="text-emerald-600 dark:text-emerald-400 transition-colors">Live CLI</span> Console
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm transition-colors">
          Run command streams straight to our virtual portfolio core stack. Trigger matrix drops, print bio schemas, or check system configurations.
        </p>
      </div>

      {/* Terminal window mock */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden dark:bg-[#02030d] dark:border-white/10 transition-colors">
        
        {/* Top Window Actions bar */}
        <div className="flex h-11 items-center justify-between border-b border-slate-200 bg-slate-100 px-4 dark:border-white/5 dark:bg-[#010208] transition-colors">
          <div className="flex items-center space-x-2">
            <span className="h-3 w-3 rounded-full bg-[#ef4444]" />
            <span className="h-3 w-3 rounded-full bg-[#f59e0b]" />
            <span className="h-3 w-3 rounded-full bg-[#10b981]" />
            <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400 transition-colors">alex@portfolio: ~</span>
          </div>
          <div className="flex items-center space-x-3 font-mono text-[10px] text-slate-500 transition-colors">
            <span>bash</span>
            <span>UTF-8</span>
          </div>
        </div>

        {/* Console display logs history */}
        <div className="p-5 h-[340px] overflow-y-auto font-mono text-xs text-slate-800 dark:text-slate-300 space-y-2 transition-colors">
          {history.map((line, idx) => (
            <div 
              key={idx} 
              className={`leading-relaxed whitespace-pre-wrap ${
                line.type === "input" 
                  ? "text-slate-900 font-bold dark:text-white" 
                  : "text-slate-700 dark:text-slate-300"
              } transition-colors`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-slate-50 p-3 flex items-center dark:border-white/5 dark:bg-[#010207] transition-colors">
          <span className="font-mono text-xs text-emerald-600 font-semibold mr-2 shrink-0 dark:text-[#00DC82] transition-colors">
            alex@portfolio:~$
          </span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'whoami', 'skills'..."
            className="flex-1 bg-transparent text-xs font-mono text-slate-900 focus:outline-none border-none placeholder-slate-400 dark:text-white dark:placeholder-slate-600 transition-colors"
            autoFocus
          />
          <button 
            type="submit"
            className="ml-2 p-1.5 rounded-lg bg-slate-200/50 border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-200 cursor-pointer transition dark:bg-white/5 dark:border-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10"
            title="Execute line"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        </form>

      </div>

      {/* Helper click shortcuts below terminal */}
      <div className="mt-4 flex flex-wrap gap-2 items-center justify-center">
        <span className="font-mono text-[10px] text-slate-500 uppercase mr-1 flex items-center gap-1">
          <HelpCircle className="h-3 w-3" />
          CLI Shortcuts:
        </span>
        {[
          { label: "whoami", cmd: "whoami" },
          { label: "skills", cmd: "skills" },
          { label: "projects", cmd: "projects" },
          { label: "matrix stream", cmd: "matrix" },
          { label: "diagnostics", cmd: "stats" },
          { label: "clear logs", cmd: "clear" }
        ].map((btn, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => executeCommand(btn.cmd)}
            className="rounded bg-white border border-slate-200 hover:bg-slate-50 px-2.5 py-1 text-[10px] font-mono text-slate-600 transition cursor-pointer dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10 dark:hover:border-white/10 dark:text-slate-300"
          >
            {btn.label}
          </button>
        ))}
      </div>

    </section>
  );
}