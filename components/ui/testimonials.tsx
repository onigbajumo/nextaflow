'use client';

import React from 'react';
import { AnimatedItem } from '../animatedItem';
import Image from 'next/image';
import { FaStar } from "react-icons/fa";
import GlowOrb from '../GlowOrb';

const testimonials = [
  {
    name: 'Sarah T.',
    role: 'Wellness Coach',
    location: 'Lagos',
    image: '/images/avartar1.png',
    quote: 'Before Nextaflow I was manually following up with every lead and still losing half of them. Within the first month the automated sequences alone brought in 14 new bookings I would never have gotten. The system paid for itself in the first week.',
    result: '14 new clients in first 30 days'
  },
  {
    name: 'Dr. James Okoro',
    role: 'Medical Clinic Owner',
    location: 'Abuja',
    image: '/images/avarta2.png',
    quote: 'The missed-call text-back feature is a game changer. We used to miss at least 5 patients a day because we were busy on other calls. Now they get an instant text and book themselves through the link. Our patient volume is up 40%.',
    result: '40% increase in patient bookings'
  },
  {
    name: 'Michael Chen',
    role: 'Real Estate Agent',
    location: 'Remote',
    image: '/images/avata4.png',
    quote: 'I was paying for 5 different subscriptions that didn\'t talk to each other. Nextaflow replaced everything. My lead flow is now a predictable pipeline. I can see exactly where every dollar is in my business at all times.',
    result: 'Saved $1,200/mo on software'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <GlowOrb color="var(--accent)" size="600px" x="80%" y="10%" opacity={0.05} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12 relative z-10">
        <div className="text-center mb-16">
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">
              Real Businesses. Real Results. <span className="text-[var(--primary)]">Real Revenue.</span>
            </h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <p className="text-gray-300/80 max-w-2xl mx-auto text-lg font-[300]">
              Don’t take our word for it. Here is what service business owners like you are saying after using Nextaflow:
            </p>
          </AnimatedItem>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 items-stretch">
          {testimonials.map((t, i) => (
            <AnimatedItem key={i} index={i + 2} delay={0.1 * i}>
              <div
                className={`relative overflow-hidden rounded-[26px] border p-8 flex flex-col h-full transition-all duration-300 ${
                  i === 1
                    ? "bg-[linear-gradient(180deg,rgba(18,21,64,0.86),rgba(8,9,33,0.95))] border-[#6366f0]/45 shadow-[0_0_34px_rgba(99,102,241,0.22)]"
                    : "bg-[linear-gradient(180deg,rgba(10,12,40,0.8),rgba(7,8,30,0.92))] border-white/15 hover:border-[#6366f0]/35"
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#6366f0]/60">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{t.name}</h4>
                    <p className="text-sm text-gray-300/70">{t.role}, {t.location}</p>
                  </div>
                </div>
                
                <div className="flex text-[#7680ff] mb-4">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>

                <p className="text-gray-200/90 font-[300] leading-relaxed mb-6 flex-grow">
                  {t.quote}
                </p>

                <div className="mt-auto border-t border-white/10 pt-4">
                  <span className="text-[#8d94ff] font-semibold tracking-tight text-sm">
                    RESULT: {t.result}
                  </span>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>

        <div className="pt-10 border-t border-white/10 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-gray-400 mb-7">
            Trusted by growth-focused teams
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-white/55">
            <span className="text-sm md:text-base">HEALTHCARE</span>
            <span className="text-sm md:text-base">REAL ESTATE</span>
            <span className="text-sm md:text-base">EDUCATION</span>
            <span className="text-sm md:text-base">AGENCIES</span>
            <span className="text-sm md:text-base">LOCAL SERVICES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
