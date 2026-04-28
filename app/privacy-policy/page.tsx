import { privacy } from "@/utils/constant";
import { Shield } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#020108] text-white min-h-screen pt-36 pb-32">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#6366f0]" />
            </div>
            <span className="text-[#a3e635] text-xs font-bold tracking-[0.2em] uppercase">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Privacy Policy</h1>
          <p className="text-slate-400 text-lg font-light leading-relaxed max-w-2xl">
            At Nextaflow, we collect information necessary to provide our business automation, CRM, and customer relationship management services. We gather information including:
          </p>
          <div className="h-[1px] w-full bg-white/5 mt-8" />
        </div>

        {/* Content */}
        <div className="space-y-12">
          {privacy.map((section, index) => (
            <div key={index} className="group">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-[#6366f0] text-sm font-bold tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>

              {section.description && (
                <p className="text-slate-400 text-base font-light leading-relaxed mb-4">
                  {section.description}
                </p>
              )}

              {section.paragraph && (
                <p className="text-slate-400 text-base leading-relaxed font-light mb-4">
                  {section.paragraph}
                </p>
              )}

              {section.type === "list" && section.content && (
                <ul className="space-y-3 pl-4 border-l border-white/5">
                  {section.content.map((item, i) => (
                    <li key={i} className="text-slate-400 text-base font-light flex items-start gap-3">
                      <span className="text-[#a3e635] mt-1 shrink-0">›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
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
