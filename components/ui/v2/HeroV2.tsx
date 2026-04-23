"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import dashboardImg from "@/material/Dashboard overview UI.jpeg";

export default function HeroV2() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] w-full overflow-hidden bg-[#04091f] pt-32 pb-20"
    >
      {/* Top glow */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ y: glowY }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.28)_0%,transparent_70%)] pointer-events-none z-10"
      />
      {/* Background Using nextbg.png highly visible */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.05, 1], x: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ y: bgY }}
          className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-[50%_75%] bg-no-repeat opacity-100"
        />
        {/* Subtle overlay only at the very bottom so text is readable but background shines */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#04091f] via-transparent to-transparent opacity-90" />
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-20 flex flex-col items-center justify-center space-y-12 px-4 lg:px-8 mx-auto max-w-7xl"
      >
        <div className="max-w-4xl text-center space-y-6">
          <motion.div
             initial={{ opacity: 0, y: 15 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="flex justify-center items-center"
          >
            <motion.div
              animate={{ boxShadow: ["0 0 0 rgba(163,230,53,0)", "0 0 24px rgba(163,230,53,0.2)", "0 0 0 rgba(163,230,53,0)"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex items-center px-6 py-1"
            >
               <div className="absolute left-0 w-8 h-[1px] bg-gradient-to-r from-transparent to-[#a3e635]" />
               <span className="text-[#a3e635] text-sm font-medium tracking-widest uppercase mx-4">A.I Driven</span>
               <div className="absolute right-0 w-8 h-[1px] bg-gradient-to-l from-transparent to-[#a3e635]" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl font-bold tracking-tight text-white md:text-7xl lg:leading-[1.1]"
          >
            Transform Your Business <br className="hidden md:block"/>
            with AI-Powered Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-slate-300"
          >
            Our AI platform automates repetitive tasks
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 pt-6"
          >
            {/* Button-51 adapted for hero — lime accent */}
            <div className="relative inline-block group/btn">
              <div className="absolute w-full h-[calc(100%+3px)] right-[-7px] top-[-9px] bg-[#a3e635]/25 group-hover/btn:bg-[#a3e635]/45 transition-colors duration-300 -z-10" />
              <Link
                href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                target="_blank"
                className="relative block bg-transparent border border-[#a3e635] text-white font-bold text-base leading-6 px-6 py-4 md:px-8 select-none"
              >
                Get Free Trial
              </Link>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center justify-center border border-white/20 bg-black/40 hover:bg-white/10 px-8 py-4 text-base font-semibold text-white transition-all backdrop-blur-md"
            >
              Explore Solutions
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          whileHover={{ y: -6 }}
          className="relative mt-8 w-full max-w-5xl group"
        >
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0f] p-2 shadow-[0_0_50px_rgba(30,58,138,0.3)] backdrop-blur-sm transition-all duration-500 hover:border-white/20">
            <div className="overflow-hidden rounded-xl border border-white/5 relative">
              <Image
                src={dashboardImg}
                alt="AI Dashboard Mockup"
                className="w-full h-auto object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                placeholder="blur"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04091f] via-transparent to-transparent opacity-40" />
            </div>
          </div>
          <div className="absolute -inset-4 z-[-1] rounded-full bg-gradient-to-b from-blue-500/20 to-purple-500/20 blur-3xl opacity-50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
