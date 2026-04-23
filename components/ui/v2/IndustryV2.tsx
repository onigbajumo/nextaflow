"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { industries } from "@/utils/constant";
import { useRef } from "react";

export default function IndustryV2() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 lg:py-24 bg-[#04091f] border-t border-white/5 border-b"
    >
      {/* Top glow */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.22)_0%,transparent_70%)] pointer-events-none z-10"
      />
      {/* Background with netbg2.png and middle-bottom glowing light */}
      <div className="absolute inset-0 z-0 pointer-events-none flex flex-col items-center justify-end">
        {/* Switched from bg-cover and scale-[1.1] to exact width sizing to eliminate stretching/blur */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[url('/images/netbg2.png')] bg-[length:100%_auto] lg:bg-[length:1440px_auto] bg-bottom bg-no-repeat opacity-100 mix-blend-screen"
        />
        
        {/* Intense light gradient at the middle bottom highlighting the grid mesh */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,240,0.4)_0%,rgba(163,230,53,0.15)_40%,rgba(0,0,0,0)_70%)]" />
        
        <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-[#04091f] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 15 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex justify-center items-center mb-6"
        >
          <div className="relative flex items-center px-6 py-1">
             <div className="absolute left-0 w-8 h-[1px] bg-gradient-to-r from-transparent to-[#a3e635]" />
             <span className="text-[#a3e635] text-sm font-medium tracking-widest uppercase mx-4">Growth Sectors</span>
             <div className="absolute right-0 w-8 h-[1px] bg-gradient-to-l from-transparent to-[#a3e635]" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight"
        >
          Built for Your Industry. <br className="hidden md:block" />
          <span className="text-slate-400 font-light">Configured for Your Growth.</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg mb-16 leading-relaxed"
        >
          Nextaflow isn’t just software. It’s a growth engine pre-configured for exactly how your industry operates. Whether you’re booking patients, clients, or appointments, our workflows are built for you.
        </motion.p>

        {/* Sectors Tags Grid */}
        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {industries.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div 
                key={item.name} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
              >
                <motion.div
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="flex items-center gap-3 rounded-full bg-white/[0.03] border border-white/5 pr-6 pl-2 py-2 hover:border-[#a3e635]/30 hover:bg-[#a3e635]/5 transition-all duration-300 group cursor-default shadow-lg hover:shadow-[0_0_20px_rgba(163,230,53,0.1)]"
                >
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[#070514] border border-white/5 text-slate-400 group-hover:text-[#a3e635] group-hover:border-[#a3e635]/20 group-hover:bg-[#a3e635]/10 transition-colors shadow-inner">
                    <Icon size={18} />
                  </div>
                  <span className="text-slate-200 text-sm font-medium whitespace-nowrap group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
