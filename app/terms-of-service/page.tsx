import { terms } from "@/utils/constant";
import { FileText } from "lucide-react";

export default function TermsOfService() {
  return (
    <main className="bg-[#020108] text-white min-h-screen pt-36 pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#6366f0]" />
            </div>
            <span className="text-[#a3e635] text-xs font-bold tracking-[0.2em] uppercase">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Terms of Service</h1>
          <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
            By accessing or using Nextaflow, you agree to be bound by these Terms of Service. Please read them carefully before using our platform.
          </p>
          <div className="h-[1px] w-full bg-white/5 mt-8" />
        </div>

        {/* Content */}
        <div className="space-y-12">
          {terms.map((section, index) => (
            <div key={index}>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-[#6366f0] text-sm font-bold tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>

              <div className={`space-y-3 ${section.content.length > 1 ? "pl-4 border-l border-white/5" : ""}`}>
                {section.content.map((paragraph, i) => (
                  <p key={i} className="text-slate-400 text-base font-light leading-relaxed flex items-start gap-3">
                    {section.content.length > 1 && (
                      <span className="text-[#a3e635] mt-1 shrink-0">›</span>
                    )}
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-slate-500 text-sm font-light">
          Last updated: April 2026 · Questions? Email{" "}
          <a href="mailto:info@edoubleone.net" className="text-[#6366f0] hover:text-indigo-400 transition-colors">
            info@edoubleone.net
          </a>
        </div>
      </div>
    </main>
  );
}
