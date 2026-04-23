"use client";

import { industries } from "@/utils/constant";
import { AnimatedItem } from "../animatedItem";
import GlowOrb from "../GlowOrb";

export default function Industry() {
  return (
    <section className="relative overflow-hidden py-24">
      <GlowOrb color="var(--accent)" size="600px" x="0%" y="50%" opacity={0.05} />
      <GlowOrb color="var(--primary)" size="400px" x="100%" y="20%" opacity={0.03} />

      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10 text-center">
        <AnimatedItem index={0} delay={0.05}>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">
            Built for Your Industry. <span className="text-[var(--primary)]">Configured for Your Growth.</span>
          </h2>
        </AnimatedItem>
        
        <AnimatedItem index={1} delay={0.1}>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-[300] mb-16">
            Nextaflow isn’t just software. It’s a growth engine pre-configured for exactly how your industry operates. Whether you’re booking patients, clients, or appointments, our workflows are built for you.
          </p>
        </AnimatedItem>

        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {industries.map((item, index) => {
            const Icon = item.icon;

            return (
              <AnimatedItem key={item.name} index={index + 2} delay={0.05 * index}>
                <div
                  className="flex items-center gap-3 rounded-2xl bg-[#070714] border border-white/5 px-6 py-4 hover:border-[#6366f0]/30 hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 text-[#6366f0] group-hover:text-[var(--primary)] transition-colors">
                    <Icon size={20} />
                  </div>

                  <span className="text-white font-[500] whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              </AnimatedItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
