"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const Form = dynamic(() => import("../../components/form"), { ssr: false });

const contactInfo = [
  { icon: Phone, label: "Call Us", value: "+1 (202) 971-0392", href: "tel:+12029710392" },
  { icon: Mail, label: "Email Us", value: "info@edoubleone.net", href: "mailto:info@edoubleone.net" },
  { icon: MapPin, label: "Our Location", value: "7404 Executive Place, Lanham MD 20706, United States", href: "#" },
];

export default function Contact() {
  return (
    <main className="bg-[#020108] text-white min-h-screen">

      {/* ── Hero ── */}
      <section className="relative w-full overflow-hidden pt-40 pb-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-center opacity-20 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020108]/60 via-transparent to-[#020108]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.18)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
            <div className="flex items-center px-6 py-1">
              <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#a3e635]" />
              <span className="text-[#a3e635] text-xs font-bold tracking-[0.2em] uppercase mx-4">Contact Us</span>
              <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#a3e635]" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]"
          >
            We Are Always Ready <br />
            <span className="text-slate-400 font-light">To Help You</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg font-light"
          >
            Have a question or want to see Nextaflow in action? Reach out and we'll respond within one business day.
          </motion.p>
        </div>
      </section>

      {/* ── Contact Grid ── */}
      <section className="pb-32">
        <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-8 items-start">

          {/* Left — Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#070514]/80 border border-white/10 backdrop-blur-md rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-[#6366f0]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Get In Touch</h2>
            </div>
            <Form />
          </motion.div>

          {/* Right — Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-[#070514]/80 border border-white/10 backdrop-blur-md rounded-3xl p-8 md:p-10 space-y-8">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>

              <div className="space-y-6">
                {contactInfo.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <a key={i} href={item.href} className="flex items-start gap-4 group">
                      <div className="h-12 w-12 rounded-2xl bg-[#6366f0]/10 border border-[#6366f0]/20 flex items-center justify-center shrink-0 group-hover:bg-[#6366f0]/20 transition-colors">
                        <Icon className="w-5 h-5 text-[#6366f0]" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-1">{item.label}</p>
                        <p className="text-white font-medium group-hover:text-blue-400 transition-colors">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Socials */}
              <div className="border-t border-white/5 pt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4">Follow Us</p>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/edoubleone_nextaflow"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-[#6366f0]/50 hover:bg-[#6366f0]/10 transition-all group"
                  >
                    <FaInstagram className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/e-double-one-inc"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-[#6366f0]/50 hover:bg-[#6366f0]/10 transition-all group"
                  >
                    <FaLinkedin className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick CTA card */}
            <div className="bg-gradient-to-br from-[#6366f0]/20 to-[#a3e635]/5 border border-[#6366f0]/20 rounded-3xl p-8 space-y-4">
              <p className="text-[#a3e635] text-xs font-bold tracking-widest uppercase">Prefer to talk?</p>
              <h3 className="text-2xl font-bold text-white">Book a Free Strategy Call</h3>
              <p className="text-slate-400 text-sm font-light">
                See Nextaflow working live for your business in a 30-minute screen-share session with our team.
              </p>
              <a
                href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm"
              >
                Book Free Call →
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
