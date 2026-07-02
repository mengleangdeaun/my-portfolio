// src/components/Footer.tsx
import { Terminal,  Heart, ArrowUpRight } from "lucide-react";

interface FooterProps {
  setActiveSection: (sec: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Home", id: "hero" },
    { label: "Modules", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "docs" },
    { label: "Terminal", id: "terminal" },
    { label: "NuxtHub API", id: "contact" }
  ];

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-white/5 dark:bg-[#01020a] transition-colors duration-300 relative z-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand & Value Prop */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div
              className="flex cursor-pointer items-center space-x-2.5 transition hover:opacity-90 inline-flex"
              onClick={() => setActiveSection("hero")}
            >
              <div className="relative h-6 w-6 text-white">
                <svg viewBox="0 0 45 35" fill="none" className="h-full w-full">
                  <path d="M17 35L31 10L45 35H17Z" fill="#00C58E" fillOpacity="0.8" />
                  <path d="M0 35L17 5L34 35H0Z" fill="#00DC82" />
                  <path d="M8.5 20L17 5L25.5 20H8.5Z" fill="white" fillOpacity="0.15" />
                </svg>
              </div>
              <div className="flex items-center space-x-1">
                <span className="font-sans font-bold tracking-tight text-slate-900 dark:text-white transition-colors">alex</span>
                <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 transition-colors">.dev</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed transition-colors">
              An open-source, high-performance developer portfolio architecture. Built with React, compiled with Vite, and styled with native Tailwind CSS.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                {/* <Github className="h-5 w-5" /> */}
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#1DA1F2] transition-colors">
                <span className="sr-only">Twitter</span>
                {/* <Twitter className="h-5 w-5" /> */}
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#0A66C2] transition-colors">
                <span className="sr-only">LinkedIn</span>
                {/* <Linkedin className="h-5 w-5" /> */}
              </a>
            </div>
          </div>

          {/* Quick Links Nav */}
          <div className="col-span-1">
            <h3 className="text-xs font-mono font-bold tracking-wider text-slate-900 uppercase dark:text-white mb-4 transition-colors">
              Directory
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveSection(link.id)}
                    className="text-sm text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Open Source */}
          <div className="col-span-1">
            <h3 className="text-xs font-mono font-bold tracking-wider text-slate-900 uppercase dark:text-white mb-4 transition-colors">
              Resources
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="group flex items-center text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
                  <span>Source Code</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
                  <span>Component Library</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </a>
              </li>
              <li>
                <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 transition-colors">
                  <Terminal className="h-4 w-4" />
                  <span className="font-mono text-xs">v3.0.0-rc</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-500 transition-colors">
            &copy; {currentYear} Alex Dev. All rights reserved. Released under the MIT License.
          </p>
          <div className="flex items-center space-x-1 text-xs text-slate-500 dark:text-slate-500 transition-colors">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-red-500 fill-current" />
            <span>and</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">Tailwind CSS</span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}