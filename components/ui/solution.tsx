'use client';

import React from 'react';
import { AnimatedItem } from '../animatedItem';
import { FaArrowRightLong } from "react-icons/fa6";
import Button from '../button';
import Link from 'next/link';
import GlowOrb from '../GlowOrb';

const steps = [
  {
    number: '01',
    title: 'A lead finds you',
    desc: 'Nextaflow captures them instantly from any channel — Instagram, Facebook, Web or SMS.'
  },
  {
    number: '02',
    title: 'They get nurtured',
    desc: 'Personalised messages are sent at the exact right moment to build trust and urgency.'
  },
  {
    number: '03',
    title: 'They book and pay',
    desc: 'Revenue grows without you chasing anyone. Your business runs on autopilot.'
  }
];

export default function Solution() {
  return (
    <section className="py-24 relative overflow-hidden">
      <GlowOrb color="#6366f0" size="500px" x="90%" y="20%" opacity={0.05} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10">
        <div className="text-center mb-20">
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">One System. Everything Connected. <span className="text-[var(--primary)]">Revenue on Autopilot.</span></h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg font-[300]">
              Nextaflow is the all-in-one growth engine that replaces your CRM, email marketing, social media planner, funnel builder, booking system, and automation tools — and makes them work together automatically.
            </p>
          </AnimatedItem>
        </div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block -z-10 translate-y-[-50px]" />

          <div className="grid lg:grid-cols-3 gap-12 relative">
            {steps.map((step, i) => (
              <AnimatedItem key={i} index={i + 2} delay={0.1 * i}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl font-bold text-[var(--primary)] mb-8 shadow-2xl relative">
                    {step.number}
                    {i < 2 && (
                       <div className="absolute top-1/2 left-full w-12 flex justify-center items-center text-white/20 hidden lg:flex">
                         <FaArrowRightLong />
                       </div>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 font-[300] leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <AnimatedItem index={6} delay={0.5}>
             <div className="mb-10">
                <span className="text-xl md:text-2xl font-bold text-[var(--accent)] glow-text">
                  No chasing. No chaos. No forgotten follow-ups.
                </span>
             </div>
             <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
                <Button variant="outline" className="border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black font-bold px-10 py-6 text-lg rounded-xl transition-all duration-300">
                  See How It Works — Free Demo
                </Button>
             </Link>
          </AnimatedItem>
        </div>
      </div>
    </section>
  );
}
