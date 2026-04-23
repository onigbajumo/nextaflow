"use client";

import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";
import { AnimatedItem } from "../animatedItem";
import Button from "../button";
import Image from "next/image";
import Link from "next/link";
import CyberGrid from "../CyberGrid";
import SpeedLights from "../SpeedLights";

export default function Footer() {
  return (
    <footer className="relative text-gray-400 pt-24 pb-12 overflow-hidden" style={{backgroundImage: "url('/images/netbg2.png')", backgroundSize: "cover", backgroundPosition: "center"}}>
      <div className="absolute inset-0 bg-black/85 z-0" />
      {/* Background Visuals */}
      <CyberGrid opacity={0.08} color="rgba(99, 102, 240, 0.15)" />
      <SpeedLights className="opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
          {/* BRANDING COLUMN */}
          <div className="lg:col-span-2">
            <AnimatedItem index={0} delay={0.05}>
              <Link href="/">
                <Image
                  src="/images/Nextaflow.png"
                  alt="Nextaflow Logo"
                  className="h-10 w-auto mb-8"
                  width={200}
                  height={50}
                />
              </Link>
              <p className="md:text-lg text-gray-400 font-[300] max-w-md leading-relaxed mb-8">
                Your business growth shouldn’t feel like a second job. Nextaflow automates your revenue engine so you can focus on what you do best.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/edoubleone_nextaflow" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--primary)] hover:text-black transition-all">
                  <FaInstagram />
                </a>
                <a href="https://www.linkedin.com/company/e-double-one-inc" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--primary)] hover:text-black transition-all">
                  <FaLinkedin />
                </a>
              </div>
            </AnimatedItem>
          </div>

          {/* QUICK LINKS */}
          <div>
            <AnimatedItem index={1} delay={0.1}>
              <h4 className="text-white font-bold mb-6 text-lg">Product</h4>
              <ul className="space-y-4 font-[300]">
                <li><Link href="/services" className="hover:text-[var(--primary)] transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-[var(--primary)] transition-colors">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-[var(--primary)] transition-colors">Book a Demo</Link></li>
              </ul>
            </AnimatedItem>
          </div>

          {/* CONTACT */}
          <div>
            <AnimatedItem index={2} delay={0.15}>
              <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
              <ul className="space-y-4 font-[300] text-sm">
                <li className="flex gap-3">
                  <MdLocationOn className="text-[var(--primary)] shrink-0" size={20} />
                  <span>7404 Executive place, Lanham MD 20706</span>
                </li>
                <li className="flex gap-3">
                  <MdEmail className="text-[var(--primary)] shrink-0" size={18} />
                  <span>info@edoubleone.net</span>
                </li>
                <li className="flex gap-3">
                  <MdPhone className="text-[var(--primary)] shrink-0" size={18} />
                  <span>+1 (202) 971-0392</span>
                </li>
              </ul>
            </AnimatedItem>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm font-[300]">
            © 2026 Nextaflow. Licensed under Edoubleone.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-bold">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms</Link>
            <Link href="/security-policy" className="hover:text-white">Security</Link>
          </div>

          <div className="text-sm font-[300]">
            Powered by <a href="http://edoubleone.net/" target="_blank" rel="noreferrer" className="text-[var(--accent)] font-bold">Edoubleone.net</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
