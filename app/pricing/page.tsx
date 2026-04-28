"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { plans } from "@/utils/constant";
import { useIsNigeria } from "@/hooks/useIsNigeria";
import { Check, ArrowRight, Zap } from "lucide-react";

// Reuse price parsing from PricingV2
function parsePrice(str: string): number {
  return parseFloat(str.replace(/[^0-9.]/g, "")) || 0;
}

function formatValue(num: number, isNgn: boolean): string {
  if (isNgn) return `₦${num.toLocaleString()}`;
  return `$${num.toLocaleString()}`;
}

export default function Pricing() {
  const { isNigeria } = useIsNigeria();
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <main className="bg-[#020108] text-white min-h-screen">

      {/* ── Hero ── */}
      <section className="relative w-full overflow-hidden pt-40 pb-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-center opacity-25 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020108]/70 via-transparent to-[#020108]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.2)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6366f0]/30 bg-[#6366f0]/10 px-4 py-1.5 text-sm font-medium text-[#9ea3ff]">
              <Zap className="h-4 w-4" />
              <span>Choose How Fast You Want to Grow</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]"
          >
            Simple, Transparent <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Pricing Plans</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl font-light"
          >
            Nextaflow gives you everything you need to run your business in one system. Recoup your cost with just 1–2 new clients.
          </motion.p>

          {/* Annual/Monthly Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <span className={`text-sm font-semibold ${!isAnnual ? "text-white" : "text-slate-500"}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isAnnual ? "bg-[#6366f0]" : "bg-white/10"}`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-300 ${isAnnual ? "left-8" : "left-1"}`} />
            </button>
            <span className={`text-sm font-semibold ${isAnnual ? "text-white" : "text-slate-500"}`}>
              Annual <span className="text-[#a3e635] text-xs">Save 20%</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="pb-28">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-3 items-center">
            {plans.map((plan, i) => {
              const basePriceStr = isNigeria ? plan.priceNGN : plan.price;
              const link = isNigeria ? plan.paymentLinkNGN : plan.paymentLink;
              const numericPrice = parsePrice(basePriceStr);
              const fullAnnualPrice = Math.floor(numericPrice * 12 * 0.8);
              const displayPrice = isAnnual ? formatValue(fullAnnualPrice, isNigeria) : formatValue(numericPrice, isNigeria);

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`relative flex flex-col rounded-3xl p-8 backdrop-blur-md transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-[#0f1130]/90 border-2 border-[#6366f0] shadow-[0_0_50px_rgba(99,102,240,0.2)] md:-translate-y-4"
                      : "bg-[#070514]/80 border border-white/10 hover:border-[#6366f0]/30"
                  }`}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-[#6366f0] text-white text-[11px] font-bold uppercase tracking-widest py-1.5 px-5 rounded-full shadow-[0_0_15px_rgba(99,102,240,0.4)] whitespace-nowrap z-10">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mb-6">{plan.subtitle}</p>

                  <div className="mb-6">
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-bold text-white tracking-tight">{displayPrice}</span>
                      <span className="text-slate-400 mb-1 text-sm">{isAnnual ? "/ year" : "/ month"}</span>
                    </div>
                    {isAnnual ? (
                      <p className="text-[#a3e635] text-xs font-semibold mt-2">One-off payment · 20% off</p>
                    ) : (
                      <div className="h-4 mt-2" />
                    )}
                  </div>

                  <Link
                    href={`${link}?billing=${isAnnual ? "annual" : "monthly"}&price=${isAnnual ? fullAnnualPrice : numericPrice}`}
                    target="_blank"
                    className={`w-full py-3.5 rounded-xl text-center text-sm font-bold transition-all mb-8 block ${
                      plan.isPopular
                        ? "bg-[#6366f0] hover:bg-indigo-500 text-white shadow-lg"
                        : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                    }`}
                  >
                    {isAnnual ? `Get ${plan.name} (Annual)` : plan.button}
                  </Link>

                  <div className="space-y-3 border-t border-white/5 pt-6">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-4">What you get:</p>
                    {plan.features.map((feature, fi) => (
                      <div key={fi} className="flex items-center gap-3">
                        <div className="h-5 w-5 rounded-full bg-[#a3e635]/20 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#a3e635]" />
                        </div>
                        <span className="text-slate-300 text-sm font-light">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {plan.note && (
                    <p className="mt-8 text-slate-500 text-xs italic border-t border-white/5 pt-4">{plan.note}</p>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Done For You Upsell */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-3xl bg-gradient-to-r from-[#0f1130]/80 to-[#070514]/80 border border-[#6366f0]/20 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-8"
          >
            <div className="flex-grow space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/20">
                <Zap className="w-3.5 h-3.5 text-[#a3e635]" />
                <span className="text-[#a3e635] text-xs font-bold tracking-widest uppercase">Done For You</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Need us to set it all up for you?</h3>
              <p className="text-slate-400 font-light max-w-xl">
                Our team handles everything — account setup, CRM build-out, automation workflows, funnel design, and full go-live. You focus on your clients, we handle the system.
              </p>
              <p className="text-white font-bold">From $500 one-time setup fee</p>
            </div>
            <div className="shrink-0">
              <Link
                href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                target="_blank"
                className="inline-flex items-center gap-2 bg-[#a3e635] hover:bg-lime-400 text-black font-bold px-8 py-4 rounded-xl transition-all text-base whitespace-nowrap"
              >
                Book a Strategy Call <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Trust note */}
          <p className="text-center text-slate-500 text-sm mt-8 font-light">
            No credit card required · Cancel anytime · Be live in 24 hours
          </p>
        </div>
      </section>
    </main>
  );
}
