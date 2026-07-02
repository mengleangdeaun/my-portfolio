// src/components/ContactHub.tsx
import { useState } from "react";
import { Mail, Send, CheckCircle2, MessageSquare, Server, Globe, Sparkles, AlertCircle } from "lucide-react";

interface ContactHubProps {
  addLog: (msg: string) => void;
}

export default function ContactHub({ addLog }: ContactHubProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "general",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    addLog(`[NuxtHub] Initiating secure POST request to /api/contact...`);
    addLog(`[NuxtHub] Payload size: ${JSON.stringify(formData).length} bytes. Authenticating...`);

    // Simulate API network delay
    setTimeout(() => {
      setStatus("success");
      addLog(`[NuxtHub] Edge function executed successfully. [200 OK]`);
      addLog(`[NuxtHub] Email queued for delivery via Resend/SendGrid bridge.`);
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({ name: "", email: "", topic: "general", message: "" });
        setStatus("idle");
      }, 4000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Header Block */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 transition-colors">
          <Server className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          <span className="font-mono font-semibold">Serverless API Endpoints</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl transition-colors">
          Secure <span className="text-emerald-600 dark:text-emerald-400">NuxtHub</span> Protocol
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-normal leading-relaxed transition-colors">
          Initialize a direct connection with my primary edge node. Form submissions are processed securely via serverless functions and routed directly to my inbox.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        
        {/* Left Column: Diagnostics & Info */}
        <div className="col-span-1 lg:col-span-5 space-y-6">
          
          {/* Server Status Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/5 dark:bg-[#03061c]/80 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 mb-4 transition-colors">
              <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Network Diagnostics</span>
            </h3>
            
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 dark:bg-white/[0.02] dark:border-white/5 transition-colors">
                <span className="text-slate-500 dark:text-slate-400">Edge Region:</span>
                <span className="text-slate-900 dark:text-slate-300 font-semibold flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  </span>
                  US-East-1 (Active)
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 dark:bg-white/[0.02] dark:border-white/5 transition-colors">
                <span className="text-slate-500 dark:text-slate-400">API Route:</span>
                <span className="text-slate-900 dark:text-slate-300 font-semibold">/api/contact [POST]</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 dark:bg-white/[0.02] dark:border-white/5 transition-colors">
                <span className="text-slate-500 dark:text-slate-400">Availability:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Accepting Contracts</span>
              </div>
            </div>
          </div>

          {/* Direct Links */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/5 dark:bg-[#03061c]/80 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 transition-colors">Direct Channels</h3>
            <div className="space-y-3">
              <a href="mailto:hello@alexdev.io" className="flex items-center space-x-3 text-sm text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 border border-slate-200 group-hover:bg-emerald-50 group-hover:border-emerald-200 dark:bg-white/5 dark:border-white/5 dark:group-hover:bg-emerald-500/10 dark:group-hover:border-emerald-500/20 transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="font-mono">hello@alexdev.io</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex items-center space-x-3 text-sm text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 border border-slate-200 group-hover:bg-emerald-50 group-hover:border-emerald-200 dark:bg-white/5 dark:border-white/5 dark:group-hover:bg-emerald-500/10 dark:group-hover:border-emerald-500/20 transition-colors">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <span className="font-mono">@alexdev_io</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interaction Form */}
        <div className="col-span-1 lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm dark:border-white/5 dark:bg-[#03061c]/80 transition-colors">
          
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center space-y-4 animate-in fade-in duration-500">
              <div className="h-16 w-16 rounded-full bg-emerald-100 border-4 border-emerald-50 flex items-center justify-center dark:bg-emerald-500/20 dark:border-emerald-500/10 transition-colors">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors">Transmission Successful</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-sm transition-colors">
                Your payload has been securely routed to my inbox. I will analyze the contents and initialize a response shortly.
              </p>
              <div className="pt-4 font-mono text-[10px] text-slate-500 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 dark:bg-white/5 dark:border-white/10 dark:text-slate-400 transition-colors">
                Status: 200 OK | Latency: 142ms
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 transition-colors">
                  <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  Initialize Communication
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 transition-colors">
                  Construct your message payload below. All fields except attachments are required.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide transition-colors">
                    Developer / Sender Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={status === "submitting"}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-50 dark:bg-[#01020a] dark:border-white/10 dark:text-white dark:focus:ring-emerald-400/50 transition-all font-sans"
                    placeholder="Jane Doe"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide transition-colors">
                    Return Endpoint (Email)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={status === "submitting"}
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-50 dark:bg-[#01020a] dark:border-white/10 dark:text-white dark:focus:ring-emerald-400/50 transition-all font-sans"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              {/* Topic Selection */}
              <div className="space-y-1.5">
                <label htmlFor="topic" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide transition-colors">
                  Communication Vector (Topic)
                </label>
                <select
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-50 dark:bg-[#01020a] dark:border-white/10 dark:text-white dark:focus:ring-emerald-400/50 transition-all font-sans appearance-none"
                >
                  <option value="general">General Inquiry</option>
                  <option value="freelance">Freelance / Contract Opportunity</option>
                  <option value="fulltime">Full-Time Position</option>
                  <option value="open_source">Open Source Collaboration</option>
                </select>
              </div>

              {/* Message Textarea */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide transition-colors">
                  Payload Contents (Message)
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={status === "submitting"}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-50 dark:bg-[#01020a] dark:border-white/10 dark:text-white dark:focus:ring-emerald-400/50 transition-all font-sans resize-none"
                  placeholder="Describe your project requirements or technical needs..."
                />
              </div>

              {/* Submit Action */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-white/5 mt-4 transition-colors">
                <span className="hidden sm:flex items-center text-[10px] font-mono text-slate-500 dark:text-slate-400 gap-1.5 transition-colors">
                  <AlertCircle className="h-3 w-3" />
                  Protected by standard edge SSL configurations.
                </span>
                
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={`flex w-full sm:w-auto items-center justify-center space-x-2 rounded-xl px-6 py-2.5 font-sans text-sm font-bold shadow-sm transition-all duration-200 cursor-pointer ${
                    status === "submitting"
                      ? "bg-slate-300 text-slate-500 dark:bg-white/10 dark:text-slate-400 cursor-not-allowed"
                      : "bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-[#00DC82] dark:text-[#020420] dark:hover:bg-[#00c373]"
                  }`}
                >
                  {status === "submitting" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-500 border-t-transparent dark:border-slate-400 dark:border-t-transparent" />
                      <span>Compiling Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Execute POST / Dispatch</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
}