import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Calendar, ArrowRight, Clock, Shield, Star } from "lucide-react";

const reasons = [
  "See a live demo of your exact business type",
  "Get a custom automation roadmap in 30 minutes",
  "Understand exactly what Nextaflow would do for YOU",
  "No pressure. No pitch. Just value.",
];

const trust = [
  { icon: Clock, label: "30-Minute Call", desc: "Fast, focused, no fluff" },
  { icon: Shield, label: "No Sales Pressure", desc: "We answer your questions" },
  { icon: Star, label: "Expert Guidance", desc: "Real strategies, not scripts" },
];

export default function BookCallPage() {
  return (
    <main className="bg-[#020108] text-white min-h-screen">

      {/* ── Hero ── */}
      <section className="relative w-full overflow-hidden pt-40 pb-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-center opacity-25 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020108]/70 via-transparent to-[#020108]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.12)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left */}
            <div className="space-y-8 pt-4">
              <div className="flex items-center px-0">
                <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#a3e635]" />
                <span className="text-[#a3e635] text-xs font-bold tracking-[0.2em] uppercase mx-4">Free Strategy Call</span>
                <div className="w-16 h-[1px] bg-gradient-to-l from-[#a3e635] to-transparent" />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Let&apos;s Map Your <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Growth System
                </span>
              </h1>

              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-lg">
                Schedule your free 30-minute strategy call. We&apos;ll show you exactly how Nextaflow would work for your business — live, on screen, no fluff.
              </p>

              {/* Reasons */}
              <div className="space-y-4">
                {reasons.map((reason, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-[#a3e635]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#a3e635]" />
                    </div>
                    <span className="text-slate-300 font-light">{reason}</span>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {trust.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="bg-[#070514]/80 border border-white/5 rounded-2xl p-4 text-center space-y-2">
                      <div className="h-10 w-10 rounded-xl bg-[#6366f0]/10 flex items-center justify-center mx-auto">
                        <Icon className="w-5 h-5 text-[#6366f0]" />
                      </div>
                      <p className="text-white text-xs font-bold">{item.label}</p>
                      <p className="text-slate-500 text-[10px] font-light">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right — CTA Card */}
            <div className="relative">
              <div className="bg-[#070514]/80 border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 space-y-8 shadow-[0_0_60px_rgba(99,102,240,0.15)]">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center">
                    <Calendar className="w-7 h-7 text-[#6366f0]" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Book Your Call</h2>
                    <p className="text-slate-400 text-sm font-light">Instant confirmation · No card needed</p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-white/5 pt-6">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Clock className="w-4 h-4 text-[#a3e635] shrink-0" />
                    <span>30-minute session via Zoom or Google Meet</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-[#a3e635] shrink-0" />
                    <span>Live walkthrough tailored to your industry</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-[#a3e635] shrink-0" />
                    <span>Custom automation map for your business</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-[#a3e635] shrink-0" />
                    <span>Pricing discussion included if you're ready</span>
                  </div>
                </div>

                <Link
                  href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                  target="_blank"
                  className="w-full flex items-center justify-center gap-3 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-[0_0_30px_rgba(99,102,240,0.3)] text-base"
                >
                  <Calendar className="w-5 h-5" />
                  Open Booking Calendar
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-center text-slate-500 text-xs font-light">
                  Slots fill fast. Secure yours before they&apos;re gone.
                </p>
              </div>
              <div className="absolute -inset-4 z-[-1] bg-gradient-to-br from-blue-500/15 to-purple-500/15 blur-3xl opacity-60 rounded-full" />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
