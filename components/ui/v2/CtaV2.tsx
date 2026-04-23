"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { useRef } from "react";

export default function CtaV2() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end start"],
  });
  const topBgY = useTransform(scrollYProgress, [0, 1], ["-8%", "10%"]);
  const logoY = useTransform(scrollYProgress, [0, 1], ["8%", "-4%"]);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#04091f] flex flex-col items-center overflow-hidden border-t border-white/5"
    >

      {/* ── CTA block with nextbg.png background ── */}
      <div className="relative w-full py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.04, 1], y: [0, -10, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            style={{ y: topBgY }}
            className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-center opacity-90"
          />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#04091f] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#04091f] to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Make your Productivity <br className="hidden md:block" />
            more efficient. From this time.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Get the Demo and unleash your productivity. Feel Free to get the<br className="hidden md:block" />
            latest Technology. Have a good time
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="pt-6 flex justify-center"
          >
            <motion.div
              whileHover={{ y: -2, scale: 1.02 }}
              className="relative inline-block group/btn"
            >
              <div className="absolute w-full h-[calc(100%+3px)] right-[-7px] top-[-9px] bg-[#D5EDF6] group-hover/btn:bg-[#6DCFF6] transition-colors duration-300 -z-10" />
              <Link
                href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                target="_blank"
                className="relative block bg-transparent border border-[#266DB6] text-[#00132C] font-bold text-base leading-6 px-6 py-4 md:px-8 select-none"
              >
                Start Free Trial
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Footer grid ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-32 pb-0">
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 border-t border-white/5 pt-16">
          {/* Branding */}
          <div className="md:col-span-4 space-y-6">
            <Link href="/" className="inline-block group transition-transform hover:scale-105">
              <Image src="/images/Nextaflow.png" alt="Nextaflow" width={180} height={45} className="h-10 w-auto" />
            </Link>
            <p className="text-slate-400 text-sm max-w-[280px] leading-relaxed">
              Revolutionizing business growth by making high-fidelity automation and lead generation accessible to everyone.
            </p>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
            <div className="space-y-1">
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Email</h5>
              <p className="text-white font-medium hover:text-blue-400 transition-colors">info@edoubleone.net</p>
            </div>
            <div className="space-y-1">
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Phone number</h5>
              <p className="text-white font-medium hover:text-blue-400 transition-colors">+1 (202) 971-0392</p>
            </div>
            <div className="space-y-1">
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Location</h5>
              <p className="text-white font-medium">7404 Executive Place, Lanham MD 20706</p>
            </div>
          </div>

          {/* Newsletter + Socials */}
          <div className="md:col-span-4 space-y-8">
            <div className="space-y-4">
              <h5 className="text-sm font-semibold text-slate-300">Subscribe to our newsletter</h5>
              <div className="flex items-center border-b border-white/10 pb-3 group focus-within:border-blue-500 transition-colors">
                <input
                  type="email"
                  className="bg-transparent text-sm w-full outline-none text-white placeholder-slate-600"
                  placeholder="name@company.com"
                />
                <button className="flex items-center gap-2 bg-[#0a0a14] border border-white/10 px-4 py-2 rounded-lg text-xs text-white hover:bg-[#6366f0] hover:border-transparent transition-all shrink-0 font-bold">
                  Submit <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href="https://www.instagram.com/edoubleone_nextaflow" target="_blank" rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group">
                <FaInstagram className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
              <a href="https://www.linkedin.com/company/e-double-one-inc" target="_blank" rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group">
                <FaLinkedin className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright bar — inside the footer grid container */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 uppercase tracking-[0.15em] font-bold py-8 mt-12 border-t border-white/5 gap-4">
          <p>&copy; 2026 Nextaflow. Licensed under Edoubleone.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:text-white transition-colors group"
          >
            Back to top <ArrowUpRight className="w-3 h-3 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

      </div>{/* end max-w-7xl */}

      {/* Bottom Section: Giant Logo — full viewport width */}
      <div className="relative w-full min-h-[420px] flex flex-col justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[url('/images/footer_bg_v2.png')] bg-cover bg-center" />
        </div>
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ y: logoY }}
          className="relative z-30 w-full flex justify-center items-center py-12"
        >
          <Image
            src="/images/Nextaflow.png"
            alt="Nextaflow"
            width={1200}
            height={240}
            className="w-full max-w-5xl h-auto object-contain select-none filter drop-shadow-[0_0_40px_rgba(59,130,246,0.4)]"
          />
        </motion.div>
      </div>
    </footer>
  );
}
