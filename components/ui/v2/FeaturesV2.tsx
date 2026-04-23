"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { services } from "@/utils/constant";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function FeaturesV2() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["2%", "-2%"]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#04091f] py-32"
    >
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.22)_0%,transparent_70%)] pointer-events-none z-10" />
      {/* Agentic Background Image Generated Specifically For This */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[url('/images/features_bg.png')] bg-cover bg-fixed bg-center opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,1,8,0)_0%,rgba(2,1,8,0.8)_80%,rgba(2,1,8,1)_100%)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04091f] via-transparent to-[#04091f] opacity-100 pointer-events-none" />
        <motion.div
          animate={{ y: [0, -24, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl pointer-events-none"
        />
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8"
      >
        
        {/* Header Section */}
        <div className="mb-20 text-center max-w-3xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-4 py-1.5 text-sm font-medium text-[#a3e635] shadow-[0_0_15px_rgba(163,230,53,0.1)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Intelligent Integrations</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.2]"
          >
            Every Feature Is Designed to <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Grow Your Revenue</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Nexaflow gives you everything you need to run your business in one automated system that works as hard as you do.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-2"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-[2rem] bg-[#070514]/80 border border-white/5 overflow-hidden hover:border-[#6366f0]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(99,102,240,0.15)] backdrop-blur-md"
            >
              {/* Feature Image Header */}
              <div className="relative h-60 w-full overflow-hidden bg-black/50">
                <Image
                  fill
                  src={service.image}
                  alt={service.title}
                  className="object-cover group-hover:scale-105 group-hover:rotate-1 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-lighten"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070514]/90 via-[#070514]/40 to-transparent" />
                <div className="absolute top-5 left-5 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/70 font-bold text-sm z-10 group-hover:text-[#a3e635] group-hover:border-[#a3e635]/30 transition-colors">
                  0{idx + 1}
                </div>
              </div>

              {/* Feature Details */}
              <div className="px-8 pb-8 pt-4 flex flex-col flex-grow relative z-10">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#a3e635] text-sm font-medium tracking-wide mb-4">
                  {service.subtitle}
                </p>
                <p className="text-slate-400 font-light leading-relaxed text-[15px] mb-8 flex-grow">
                  {service.description}
                </p>

                {/* Footer of Card */}
                <div className="mt-auto border-t border-white/5 pt-6 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                  <div className="inline-flex self-start xl:self-center px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[13px] font-semibold">
                    {service.outcome}
                  </div>
                  <Link 
                     href="/book-call" 
                     className="flex items-center text-sm font-semibold text-white/50 group-hover:text-white transition-colors w-fit whitespace-nowrap"
                  >
                    Learn more <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 text-[#a3e635]" />
                  </Link>
                </div>
              </div>
              
              {/* Card Ambient Glow */}
              <div className="absolute -inset-2 bg-gradient-to-b from-blue-500/0 via-purple-500/5 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action below features */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.3 }}
           className="mt-20 flex justify-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium text-lg transition-all backdrop-blur-sm group shadow-xl"
          >
            See All Features <span className="text-slate-500 mx-2">|</span> <span className="text-[#a3e635]">Start Free Trial</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </motion.div>
    </section>
  );
}
