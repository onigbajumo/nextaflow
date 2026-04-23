"use client";

import { features } from "@/utils/constant";
import { IoCheckmarkCircle } from "react-icons/io5";
import { useIsNigeria } from "@/hooks/useIsNigeria";
import { AnimatedItem } from "../animatedItem";
import GlowOrb from "../GlowOrb";

export default function ValueComparison() {
  const { isNigeria } = useIsNigeria();

  return (
    <section className="py-24 relative overflow-hidden">
      <GlowOrb color="#6366f0" size="600px" x="50%" y="100%" opacity={0.05} />
      
      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Stop Paying $1,600+ a Month for Tools <span className="text-[var(--accent)]">That Don’t Talk to Each Other.</span>
            </h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <div className="inline-block bg-[var(--primary)]/10 border border-[var(--primary)]/30 px-6 py-3 rounded-2xl mb-8">
              <p className="text-[var(--primary)] text-xl md:text-2xl font-bold">
                With Nextaflow, You Save up to {isNigeria ? "₦1,900,000" : "$1,583"} Every Month.
              </p>
            </div>
          </AnimatedItem>
        </div>

        <div className="glass-card rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest whitespace-nowrap">
                  <th className="py-6 px-6 text-left font-bold">What you need</th>
                  <th className="py-6 px-6 text-left font-bold">Other tools</th>
                  <th className="py-6 px-6 text-left font-bold">Their cost</th>
                  <th className="py-6 px-6 text-center font-bold bg-[#6366f0]/10 text-[#6366f0]">Nextaflow</th>
                </tr>
              </thead>

              <tbody>
                {features.map((item, index) => {
                  const isLast = index === features.length - 1;

                  return (
                    <tr
                      key={index}
                      className={`border-b border-white/5 transition-colors ${
                        !isLast ? "hover:bg-white/5" : "bg-[#6366f0]/5"
                      }`}
                    >
                      {/* Feature */}
                      <td className={`py-5 px-6 ${isLast ? "font-bold text-white text-lg" : "text-gray-300 font-[300]"}`}>
                        {item.name}
                      </td>

                      {/* Replaces */}
                      <td className="py-5 px-6">
                        {!isLast && item.replaces && (
                          <span className="text-gray-500 text-sm font-[300]">
                            {item.replaces}
                          </span>
                        )}
                      </td>

                      {/* Other Tools Price */}
                      <td className={`py-5 px-6 font-mono ${isLast ? "text-[var(--accent)] text-xl font-bold" : "text-gray-400"}`}>
                        {isNigeria ? item.priceNGN : item.price}
                      </td>

                      {/* Nextaflow Column */}
                      <td className={`py-5 px-6 text-center ${isLast ? "" : ""}`}>
                        {isLast ? (
                          <span className="text-[var(--primary)] text-2xl font-black glow-text">
                            {isNigeria ? "₦50,000/mo" : "$97/mo"}
                          </span>
                        ) : (
                          <div className="flex justify-center">
                            <IoCheckmarkCircle
                              size={24}
                              className="text-[#6366f0]"
                            />
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <AnimatedItem index={5} delay={0.4}>
          <p className="text-center mt-12 text-gray-400 max-w-2xl mx-auto font-[300]">
            Nextaflow replaces all these expensive platforms and connects them into one seamless ecosystem. No more duct-taping tools with Zapier.
          </p>
        </AnimatedItem>
      </div>
    </section>
  );
}
