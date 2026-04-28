"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight, Users, Zap, Target, TrendingUp } from "lucide-react";
import { beliefs, about } from "@/utils/constant";

const stats = [
  { value: "500+", label: "Businesses Powered" },
  { value: "3x", label: "Average Revenue Growth" },
  { value: "$1,500+", label: "Saved Per Month" },
  { value: "24hrs", label: "Average Setup Time" },
];

const iconMap = { Users, Zap, Target, TrendingUp };

export default function About() {
  return (
    <main className="bg-[#020108] text-white min-h-screen">

      {/* ── Hero ── */}
      <section className="relative w-full overflow-hidden pt-40 pb-28">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-center opacity-30 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020108]/60 via-transparent to-[#020108]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.2)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center"
          >
            <div className="flex items-center px-6 py-1">
              <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#a3e635]" />
              <span className="text-[#a3e635] text-xs font-bold tracking-[0.2em] uppercase mx-4">About Nextaflow</span>
              <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#a3e635]" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
          >
            We Help Businesses <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Grow Without Stress
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed font-light"
          >
            Nextaflow was built for people who work hard and want their business to work hard too — without burning out doing it alone.
          </motion.p>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-white/5 bg-white/[0.02] py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Mission / Story ── */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                We saw the problem <br />
                <span className="text-slate-400 font-light">firsthand.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                We saw many business owners doing everything right — posting online, answering messages, running ads — but still feeling tired, overwhelmed, and stuck. Not because they were lazy, but because they were doing too much alone.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                So we built Nextaflow. A simple system that helps your business reply faster, follow up better, and book more customers — without you chasing people all day.
              </p>
              <div className="space-y-4 pt-4">
                {beliefs.map((belief, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-[#a3e635]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#a3e635]" />
                    </div>
                    <span className="text-slate-300 text-base font-light">{belief}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(99,102,240,0.15)]">
              <Image
                src="/images/crm7.png"
                alt="Nextaflow CRM Platform"
                width={700}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -inset-4 z-[-1] bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl opacity-60 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* ── What We Do ── */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-white tracking-tight"
            >
              One System. Everything Connected.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 max-w-xl mx-auto"
            >
              Revenue on autopilot. No more duct-taped tools, no more missed leads.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative bg-[#070514]/80 border border-white/5 rounded-3xl p-8 hover:border-[#6366f0]/40 hover:shadow-[0_0_30px_rgba(99,102,240,0.1)] transition-all duration-500 backdrop-blur-md"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center mb-6 group-hover:bg-[#6366f0]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#6366f0]" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Inline ── */}
      <section className="py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Ready to stop doing it all alone?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg font-light"
          >
            Start your free trial today. No credit card required. Be live in 24 hours.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(99,102,240,0.3)] text-base"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-xl transition-all text-base"
            >
              Talk to Us
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
