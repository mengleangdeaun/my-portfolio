// src/components/SkillsRegistry.tsx
import { useState } from "react";
import { Search, Code2, Cpu, Database, Cloud, Star, Download, Check, Sparkles, Filter } from "lucide-react";

interface Skill {
  id: string;
  name: string;
  category: "frontend" | "backend" | "database" | "devops";
  version: string;
  maintainer: string;
  description: string;
  stats: string; // e.g. "12k deploys"
  stars: number;
  docsUrl: string;
  installed: boolean;
}

interface SkillsRegistryProps {
  addLog: (msg: string) => void;
  onInstallToggle: (skillId: string, installed: boolean) => void;
  skills: Skill[];
}

export default function SkillsRegistry({
  addLog,
  onInstallToggle,
  skills
}: SkillsRegistryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "frontend" | "backend" | "database" | "devops">("all");
  const [installingId, setInstallingId] = useState<string | null>(null);

  // Filters logic
  const filteredSkills = skills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          skill.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "all" || skill.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInstallClick = (skill: Skill) => {
    if (skill.installed) {
      onInstallToggle(skill.id, false);
      addLog(`[Modules] Uninstalled skill module: ${skill.name}`);
    } else {
      setInstallingId(skill.id);
      addLog(`[Modules] Compiling node dependencies for target module: ${skill.name}...`);
      
      setTimeout(() => {
        onInstallToggle(skill.id, true);
        setInstallingId(null);
        addLog(`[Modules] Successfully registered & compiled module: ${skill.name} (v${skill.version})`);
      }, 800);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "frontend": return <Code2 className="h-4 w-4" />;
      case "backend": return <Cpu className="h-4 w-4" />;
      case "database": return <Database className="h-4 w-4" />;
      case "devops": return <Cloud className="h-4 w-4" />;
      default: return <Code2 className="h-4 w-4" />;
    }
  };

  return (
    <section id="skills-section" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Title & Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 transition-colors">
          <Filter className="h-3 w-3 text-brand-600 dark:text-brand-400" />
          <span className="font-mono font-semibold">Nuxt Ecosystem Directory</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors">
          Explore <span className="text-brand-600 dark:text-brand-400">Portfolio Modules</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base transition-colors">
          Discover, customize, and install third-party developer libraries and full-stack technical competencies into the active portfolio configuration context.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
        
        {/* Search Input */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search portfolio modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-white/80 border border-white rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 dark:bg-[#04061a] dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:border-white/20 transition-all font-sans"
          />
        </div>

        {/* Category Toggles */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Modules" },
            { id: "frontend", label: "Frontend", icon: Code2 },
            { id: "backend", label: "Backend", icon: Cpu },
            { id: "database", label: "Database", icon: Database },
            { id: "devops", label: "DevOps / Infra", icon: Cloud }
          ].map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center space-x-1.5 rounded-lg px-3 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                  isSelected 
                    ? "bg-brand-100 border border-brand-200 text-brand-700 dark:bg-brand-700 dark:border-white/10 dark:text-white"
                    : "bg-white/80 border border-white dark:border-gray-900 text-slate-600 hover:text-slate-900 dark:bg-[#04061a]/60 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto hidden lg:block">
          <span className="font-mono text-xs text-slate-500 dark:text-slate-500 transition-colors">
            Showing <strong className="text-slate-900 dark:text-white">{filteredSkills.length}</strong> of {skills.length} core stacks
          </span>
        </div>
      </div>

      {/* Grid of Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => {
          const isInstalling = installingId === skill.id;

          return (
            <div
              key={skill.id}
              className="rounded-2xl border border-white ring-1 ring-white dark:ring-0 shadow-sm bg-white/80 p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group hover:border-brand-300 dark:bg-[#03061c]/80 dark:border-white/5 dark:hover:border-brand-500/30 "
            >
              <div>
                {/* Header info of Card */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 group-hover:text-brand-600 dark:bg-white/[0.03] dark:border-white/5 dark:text-slate-300 dark:group-hover:text-white transition-colors">
                    {getCategoryIcon(skill.category)}
                  </div>
                  
                  <div className="flex items-center space-x-1.5">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-600 border border-slate-200 font-semibold capitalize dark:bg-white/5 dark:text-slate-400 dark:border-white/5 transition-colors">
                      {skill.category}
                    </span>
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-mono text-brand-600 font-bold border border-brand-200 dark:bg-brand-400/5 dark:text-brand-400 dark:border-brand-400/10 transition-colors">
                      v{skill.version}
                    </span>
                  </div>
                </div>

                {/* Card Title & Maintainer */}
                <div className="space-y-1 mb-3">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300 transition-colors duration-150">
                    {skill.name}
                  </h3>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-500 font-mono transition-colors">
                    <span>by</span>
                    <div className="h-3.5 w-3.5 rounded-full bg-linear-to-tr from-brand-500 to-brand-600" />
                    <span className="text-slate-700 dark:text-slate-400 font-medium transition-colors">{skill.maintainer}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal line-clamp-3 mb-6 transition-colors">
                  {skill.description}
                </p>
              </div>

              {/* Card Footer (Action & Metrics) */}
              <div className="border-t border-slate-100 dark:border-white/5 pt-4 flex items-center justify-between mt-auto transition-colors">
                <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-500 dark:text-slate-500 transition-colors">
                  <div className="flex items-center space-x-1">
                    <Download className="h-3.5 w-3.5" />
                    <span>{skill.stats}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3.5 w-3.5 text-amber-500" />
                    <span>{skill.stars}</span>
                  </div>
                </div>

                {/* Install Toggle Button */}
                <button
                  onClick={() => handleInstallClick(skill)}
                  disabled={isInstalling}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold font-sans transition-colors cursor-pointer flex items-center space-x-1.5 ${
                    skill.installed 
                      ? "bg-brand-50 text-brand-700 border border-brand-200 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:border-brand-500/25 dark:hover:bg-brand-500/20"
                      : isInstalling
                      ? "bg-slate-100 text-slate-500 border border-slate-200 dark:bg-white/10 dark:text-slate-400 dark:border-white/10"
                      : "bg-brand-500 text-white hover:bg-brand-600 dark:bg-brand-500 dark:text-white dark:hover:bg-brand-400"
                  }`}
                >
                  {isInstalling ? (
                    <>
                      <span className="h-3 w-3 animate-spin rounded-full border border-slate-500 border-t-transparent dark:border-slate-400 dark:border-t-transparent" />
                      <span>Installing...</span>
                    </>
                  ) : skill.installed ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Active</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Install</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}