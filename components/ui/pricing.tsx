"use client";

import { IoCheckmarkCircle } from "react-icons/io5";
import { plans } from "@/utils/constant";
import { AnimatedItem } from "../animatedItem";
import Button from "../button";
import Title from "../title";
import { useIsNigeria } from "@/hooks/useIsNigeria";
import GlowOrb from "../GlowOrb";
import Link from "next/link"

export default function Pricing() {
  const { isNigeria } = useIsNigeria();

  return (
    <section className="py-24 relative overflow-hidden">
      <GlowOrb color="var(--accent)" size="600px" x="100%" y="80%" opacity={0.05} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10">
        <div className="text-center mb-16">
          <Title text="PRICING PLANS" />
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">
              Choose How Fast You <span className="text-[var(--primary)]">Want to Grow</span>
            </h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <p className="text-gray-300/80 max-w-2xl mx-auto text-lg font-[300]">
              Nextaflow gives you everything you need to run your business in one automated system. No hidden fees. Cancel anytime.
            </p>
          </AnimatedItem>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-16 items-stretch">
          {plans.map((plan, index) => (
            <AnimatedItem key={index} index={index + 2} delay={0.1 * index} className="h-full">
              <div
                className={`group flex flex-col h-full rounded-[28px] p-8 transition-all duration-500 relative backdrop-blur-sm ${
                  plan.isPopular 
                    ? "bg-[linear-gradient(180deg,rgba(24,21,68,0.85)_0%,rgba(9,10,34,0.92)_100%)] border border-[#6366f0]/65 shadow-[0_0_44px_rgba(99,102,241,0.24)] lg:scale-[1.04] z-10" 
                    : "bg-[linear-gradient(180deg,rgba(10,12,38,0.72)_0%,rgba(7,8,28,0.88)_100%)] border border-white/15 hover:border-[#6366f0]/45"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6366f0] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.18em]">
                    Most Popular
                  </div>
                )}
                
                <div className="flex-grow">
                  <h3 className="text-3xl font-semibold mb-2 tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="text-gray-300/80 mb-8 font-[300] text-sm leading-relaxed min-h-16">{plan.subtitle}</p>
                  
                  <div className="mb-8 flex items-end gap-1 border-b border-white/10 pb-6">
                    <span className="text-5xl font-semibold text-white tracking-tighter">
                      {isNigeria ? plan.priceNGN : plan.price}
                    </span>
                    <span className="text-gray-400 font-medium text-base">/ per month</span>
                  </div>
                  
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <IoCheckmarkCircle className="text-[#7f86ff] mt-0.5 shrink-0" size={18} />
                        <span className="text-gray-300 text-sm font-[300]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-auto">
                    <p className="text-[var(--primary)] font-semibold text-sm mb-6">
                      ✓ {plan.note}
                    </p>
                    <Button
                      className={`w-full py-5 rounded-full font-semibold transition-all duration-300 ${
                        plan.isPopular 
                          ? "bg-[#5f67f7] hover:bg-[#7279ff] text-white shadow-[0_8px_30px_rgba(99,102,241,0.42)] border-none" 
                          : "bg-transparent hover:bg-white/8 text-white border border-white/25"
                      }`}
                      onClick={() => window.open(isNigeria ? plan.paymentLinkNGN : plan.paymentLink, "_blank")}
                    >
                      {plan.button}
                    </Button>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>

        {/* DONE FOR YOU UPSELL */}
        <AnimatedItem index={6} delay={0.5}>
          <div className="max-w-4xl mx-auto glass-card border border-[var(--primary)]/25 rounded-3xl p-8 md:p-12 text-center md:text-left md:flex items-center justify-between gap-12 relative overflow-hidden group bg-[linear-gradient(120deg,rgba(8,10,33,0.92),rgba(23,21,64,0.75))]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)]/5 rounded-full -translate-x-[-50%] -translate-y-[50%] blur-3xl group-hover:bg-[var(--primary)]/10 transition-colors" />
            
            <div className="mb-6 md:mb-0 relative z-10">
              <h3 className="text-2xl font-semibold mb-4">Want us to build it <span className="text-[var(--primary)]">For You?</span></h3>
              <p className="text-gray-300/80 font-[300] max-w-md">
                Don’t have time to set up your own automations? Our expert team can build your entire revenue engine for you.
              </p>
            </div>
            
            <div className="relative z-10">
              <div className="mb-4">
                <span className="text-gray-400 text-sm block mb-1">Starts from</span>
                <span className="text-3xl font-black text-white">$500</span>
                <span className="text-gray-500 text-sm ml-1">one-time</span>
              </div>
              <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
                <Button className="bg-[var(--primary)] text-black font-bold px-8 py-3 rounded-xl border-none">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedItem>
      </div>
    </section>
  );
}
