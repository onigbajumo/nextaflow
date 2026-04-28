"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { services } from "@/utils/constant";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Services() {
  return (
    <main className="bg-[#020108] text-white min-h-screen">

      {/* ── Page Hero ── */}
      <section className="relative w-full overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/netbg2.png')] bg-cover bg-center opacity-25 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020108]/70 via-transparent to-[#020108]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.1)_0%,transparent_65%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-4 py-1.5 text-sm font-medium text-[#a3e635]">
              <Sparkles className="h-4 w-4" />
              <span>Intelligent Integrations</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]"
          >
            Every Feature Is Designed to <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Grow Your Revenue
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed font-light"
          >
            The All-In-One Growth Engine to Automate, Advertise, and Scale Your Business — without the tech headache.
          </motion.p>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-12 pb-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group relative flex flex-col rounded-[2rem] bg-[#070514]/80 border border-white/5 overflow-hidden hover:border-[#6366f0]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(99,102,240,0.12)] backdrop-blur-md"
              >
                {/* Service Image */}
                <div className="relative h-56 w-full overflow-hidden bg-black/40">
                  <Image
                    fill
                    src={service.image}
                    alt={service.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-lighten"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070514]/90 via-[#070514]/30 to-transparent" />
                  <div className="absolute top-5 left-5 z-10">
                    <span className="px-3 py-1 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/20 text-[#a3e635] text-[10px] font-bold tracking-widest uppercase">
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-8 pb-8 pt-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#a3e635] text-sm font-semibold tracking-wide mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-slate-400 font-light leading-relaxed text-[15px] mb-6 flex-grow">
                    {service.description}
                  </p>

                  <div className="mt-auto border-t border-white/5 pt-6 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                    {service.outcome && (
                      <div className="inline-flex self-start xl:self-center px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[13px] font-semibold">
                        ✓ {service.outcome}
                      </div>
                    )}
                    <Link
                      href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                      target="_blank"
                      className="flex items-center text-sm font-semibold text-white/50 group-hover:text-white transition-colors w-fit whitespace-nowrap"
                    >
                      Book a Demo <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 text-[#a3e635]" />
                    </Link>
                  </div>
                </div>

                {/* Ambient glow */}
                <div className="absolute -inset-2 bg-gradient-to-b from-blue-500/0 via-purple-500/5 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to put your business on autopilot?
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto font-light">
              Recoup your investment with just 1–2 new clients. Start free today, no card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(99,102,240,0.3)] text-base"
              >
                Get Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-xl transition-all text-base"
              >
                See Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
