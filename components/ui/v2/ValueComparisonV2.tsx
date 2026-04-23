"use client";

import { motion } from "framer-motion";
import { features, plans } from "@/utils/constant";
import { X, Check } from "lucide-react";
import { useIsNigeria } from "@/hooks/useIsNigeria";

export default function ValueComparisonV2() {
  const { isNigeria } = useIsNigeria();
  const starterPlan = plans[0];
  const nextaflowPrice = isNigeria ? starterPlan.priceNGN : starterPlan.price;

  return (
    <section className="relative overflow-hidden py-24 bg-[#04091f]">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.22)_0%,transparent_70%)] pointer-events-none" />
      {/* Subtle Background Glow for Table Area */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(circle_at_center,rgba(99,102,240,0.05)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-6 xl:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
             initial={{ opacity: 0, y: 15 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex justify-center items-center"
          >
            <div className="relative flex items-center px-6 py-1 border border-red-500/30 bg-red-500/10 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.1)]">
               <span className="text-red-400 text-xs font-bold tracking-widest uppercase">Stop Overpaying</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Replacing Your Entire Stack
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            See exactly how much you can save every month by putting all your business tools under one roof. No more duct-taped software.
          </motion.p>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="rounded-[2rem] bg-[#070514]/80 border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl"
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 bg-white/[0.02]">
            <div className="col-span-12 md:col-span-5 text-sm font-semibold text-slate-300 uppercase tracking-wider">Features You Need</div>
            <div className="col-span-12 md:col-span-4 text-sm font-semibold text-red-300/80 uppercase tracking-wider">What You Replace</div>
            <div className="hidden md:block col-span-3 text-sm font-semibold text-blue-300 uppercase tracking-wider text-right">Their Cost</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-white/5">
            {features.map((item, idx) => {
              const isTotal = item.name === "OVERALL PRICE";

              if (isTotal) {
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * idx }}
                    className="grid grid-cols-12 gap-4 p-8 bg-black/40 border-t border-white/20 items-center"
                  >
                    <div className="col-span-12 md:col-span-9 flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-red-500/20 flex items-center justify-center">
                        <X className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white">Your Current Monthly Cost</div>
                        <div className="text-slate-400 text-sm">When paying for software separately</div>
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3 text-right">
                      <div className="text-lg md:text-2xl font-extrabold text-red-400 line-through decoration-red-500/50 leading-tight">
                        {isNigeria ? item.priceNGN : item.price}
                      </div>
                    </div>
                  </motion.div>
                );
              }

              const displayPrice = isNigeria ? item.priceNGN : item.price;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.03 * idx }}
                  whileHover={{ x: 3 }}
                  className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-white/[0.01] transition-colors"
                >
                  <div className="col-span-12 md:col-span-5 flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-[#a3e635]/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#a3e635]" />
                    </div>
                    <span className="text-white font-medium">{item.name}</span>
                  </div>
                  <div className="col-span-6 md:col-span-4 flex items-center gap-2 text-slate-400 text-sm">
                    {item.replaces && (
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 whitespace-nowrap">
                        {item.replaces}
                      </span>
                    )}
                  </div>
                  <div className="col-span-6 md:col-span-3 text-right text-slate-300 font-semibold md:pr-4">
                    {displayPrice}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Value Nextaflow Row */}
          <div className="p-8 bg-gradient-to-r from-blue-900/40 to-purple-900/40 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(163,230,53,0.15)_0%,transparent_50%)]" />
            <div className="relative z-10 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-12 md:col-span-9 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-[#a3e635] flex items-center justify-center shadow-[0_0_20px_rgba(163,230,53,0.5)]">
                  <Check className="w-6 h-6 text-black" strokeWidth={3} />
                </div>
                <div>
                  <div className="text-2xl font-bold tracking-tight text-white">Nextaflow CRM</div>
                  <div className="text-[#a3e635] text-sm font-semibold tracking-wide">Unlimited users. All features included.</div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 text-right">
                <div className="text-4xl font-extrabold text-white">
                  {nextaflowPrice}<span className="text-xl text-slate-400 font-medium">/mo</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
