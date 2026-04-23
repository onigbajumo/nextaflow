"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { plans } from "@/utils/constant";
import Link from "next/link";
import Image from "next/image";
import { useIsNigeria } from "@/hooks/useIsNigeria";

export default function PricingV2() {
  const [isAnnual, setIsAnnual] = useState(false);
  const { isNigeria } = useIsNigeria();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const cardsY = useTransform(scrollYProgress, [0, 1], ["4%", "-2%"]);

  // Helper to extract numbers from a string (e.g. "₦50,000" -> 50000)
  const parsePrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
  };

  // Helper to format currency
  const formatValue = (num: number, isNg: boolean) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: isNg ? 'NGN' : 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#04091f] py-32 border-t border-white/5"
    >
      {/* netbg2.png coming in from the top */}
      <div className="absolute inset-x-0 top-0 h-[70%] pointer-events-none">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[url('/images/netbg2.png')] bg-cover bg-top opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#04091f]" />
      </div>
      {/* Beam: spread bright glow shining onto the grid */}
      <motion.div
        animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.75)_0%,rgba(109,68,255,0.28)_45%,transparent_70%)] pointer-events-none"
      />
      {/* Wide ambient spread */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.25)_0%,rgba(99,102,240,0.08)_50%,transparent_75%)] pointer-events-none" />
      {/* Faint floor glow around the cards */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12)_0%,transparent_70%)] pointer-events-none" />

      <motion.div
        style={{ y: cardsY }}
        className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
          <motion.div
             initial={{ opacity: 0, y: 15 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex justify-center items-center"
          >
            <div className="relative flex items-center px-6 py-1">
               <div className="absolute left-0 w-6 h-[1px] bg-gradient-to-r from-transparent to-blue-500" />
               <span className="text-blue-300 text-sm font-medium tracking-wide mx-4">Pricing</span>
               <div className="absolute right-0 w-6 h-[1px] bg-gradient-to-l from-transparent to-blue-500" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            A plan that works for <br className="hidden md:block" />
            every business size.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Start for free, upgrade when you need to.
          </motion.p>
        </div>

        {/* Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-white/5 border border-white/10 rounded-full p-1.5 flex items-center shadow-lg backdrop-blur-md">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                !isAnnual ? "bg-[#6366f0] text-white shadow-md shadow-[#6366f0]/20" : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`flex items-center px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                isAnnual ? "bg-[#6366f0] text-white shadow-md shadow-[#6366f0]/20" : "text-slate-400 hover:text-white"
              }`}
            >
              Annual 
              <span className="ml-2 text-[10px] bg-[#a3e635] text-[#04091f] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto items-center">
          {plans.map((plan, i) => {
             // 1. Determine base strings based on geo
             const basePriceStr = isNigeria ? plan.priceNGN : plan.price;
             const link = isNigeria ? plan.paymentLinkNGN : plan.paymentLink;

             // 2. Parse out the pure number mapping
             const numericPrice = parsePrice(basePriceStr);

             // 3. Calculate full Annual Sum (Numeric Price * 12 months * 0.8 discount)
             const fullAnnualPrice = Math.floor(numericPrice * 12 * 0.8);
             
             // 4. Strings for display
             const displayPrice = isAnnual ? formatValue(fullAnnualPrice, isNigeria) : formatValue(numericPrice, isNigeria);
             
             return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: plan.isPopular ? -6 : -4 }}
                className={`relative flex flex-col rounded-3xl p-8 backdrop-blur-md transition-all duration-300 ${
                  plan.isPopular 
                    ? "bg-[#0f1130]/90 border-2 border-[#6366f0] shadow-[0_0_40px_rgba(99,102,240,0.15)] md:-translate-y-4 min-h-[580px] z-10" 
                    : "bg-[#070514]/80 border border-white/10 opacity-90 hover:opacity-100 min-h-[500px]"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-[#6366f0] text-white text-[11px] font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-[0_0_15px_rgba(99,102,240,0.4)]">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.subtitle}</p>
                
                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold tracking-tight text-white whitespace-nowrap">
                      {displayPrice}
                    </span>
                    <span className="text-slate-400 font-medium mb-1 whitespace-nowrap">
                      {isAnnual ? "/ year" : "/ month"}
                    </span>
                  </div>
                  {/* Context for Annual Discount */}
                  {isAnnual ? (
                    <div className="text-[#a3e635] text-[13px] font-medium mt-2 tracking-wide">
                      A one-off payment for the whole year
                    </div>
                  ) : (
                    <div className="text-slate-500 text-[13px] font-medium mt-2 tracking-wide opacity-0 pointer-events-none">Placeholder</div>
                  )}
                </div>

                {/* Updated Payment Link with Price and Billing Params */}
                <Link
                  href={`${link}?billing=${isAnnual ? 'annual' : 'monthly'}&price=${isAnnual ? fullAnnualPrice : numericPrice}`}
                  target="_blank"
                  className={`w-full py-3.5 rounded-xl text-center text-sm font-semibold transition-all mb-8 ${
                    plan.isPopular
                      ? "bg-[#6366f0] hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                  }`}
                >
                  {isAnnual ? `Get ${plan.name} (Annual)` : plan.button}
                </Link>

                <div className="mt-2 space-y-4 flex-grow border-t border-white/5 pt-6">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        plan.isPopular ? "bg-blue-500/20" : "bg-white/5"
                      }`}>
                        <Check className={`w-3 h-3 ${plan.isPopular ? "text-blue-400" : "text-white/60"}`} strokeWidth={3} />
                      </div>
                      <span className="text-slate-300 text-sm">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Done-For-You Upsell */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -4 }}
          className="relative mt-16 max-w-4xl mx-auto rounded-3xl overflow-hidden border border-[#6366f0]/25 text-center md:text-left md:flex items-center justify-between gap-12 p-8 md:p-12 group bg-[linear-gradient(120deg,rgba(8,10,33,0.92),rgba(23,21,64,0.75))]"
        >
          <Image
            src="/images/nextbg.png"
            alt=""
            fill
            className="object-cover object-center opacity-[0.15]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(8,10,33,0.88),rgba(20,18,58,0.82))]" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366f0]/5 rounded-full blur-3xl group-hover:bg-[#6366f0]/10 transition-colors pointer-events-none" />

          <div className="mb-6 md:mb-0 relative z-10">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Want us to build it <span className="text-[#6366f0]">For You?</span>
            </h3>
            <p className="text-gray-300/80 font-light max-w-md">
              Don&apos;t have time to set up your own automations? Our expert team can build your entire revenue engine for you.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <div className="mb-4">
              <span className="text-gray-400 text-sm block mb-1">Starts from</span>
              <span className="text-3xl font-black text-white">
                {isNigeria ? "₦250,000" : "$500"}
              </span>
              <span className="text-gray-500 text-sm ml-1">one-time</span>
            </div>
            <Link
              href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-100 text-[#07040f] font-bold px-8 py-3 text-sm transition-all duration-200"
            >
              Get Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
