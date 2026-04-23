'use client';

import React from 'react';
import { AnimatedItem } from '../animatedItem';
import { FaLinkSlash, FaRegClock, FaMoneyBillTrendUp } from "react-icons/fa6";
import { MdPhoneMissed, MdOutlinePersonOff } from "react-icons/md";
import { PiUserFocusFill } from "react-icons/pi";

const problems = [
  {
    icon: <FaLinkSlash className="text-3xl" />,
    title: 'Fractured tools',
    desc: 'You’re paying for 8 different apps that don’t talk to each other'
  },
  {
    icon: <PiUserFocusFill className="text-3xl" />,
    title: 'Falling lead',
    desc: 'Potential clients are slipping away because nobody followed up in time'
  },
  {
    icon: <FaRegClock className="text-3xl" />,
    title: 'Manual tasks',
    desc: 'You’re spending 3+ hours a day on manual tasks that a system could do in seconds'
  },
  {
    icon: <MdPhoneMissed className="text-3xl" />,
    title: 'Missed calls',
    desc: 'Every missed call is a missed sale — and you don’t even know it’s happening'
  },
  {
    icon: <FaMoneyBillTrendUp className="text-3xl" />,
    title: 'Money drain',
    desc: 'You’re paying $1,600+ a month for tools that still leave gaps in your pipeline'
  },
  {
    icon: <MdOutlinePersonOff className="text-3xl" />,
    title: 'Exhaustion',
    desc: 'Growth feels heavy because you’re carrying it alone instead of letting a system carry it'
  }
];

export default function Problem() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-12">
        <div className="text-center mb-16">
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Running a Business <span className="text-[var(--primary)]">Shouldn’t Feel Like This.</span></h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-[300]">
              Most business owners are doing everything right — posting content, running ads, answering messages — and still wondering why growth feels so heavy. The problem isn’t effort. It’s the system.
            </p>
          </AnimatedItem>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((item, i) => (
            <AnimatedItem key={i} index={i + 2} delay={0.1 * i}>
              <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-[var(--accent)]/30 transition-all duration-300 group h-full">
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 font-[300] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </AnimatedItem>
          ))}
        </div>

        <div className="mt-16 text-center">
          <AnimatedItem index={9} delay={0.6}>
            <p className="text-xl font-bold text-white">
              Nextaflow was built exactly for this moment.
            </p>
          </AnimatedItem>
        </div>
      </div>
    </section>
  );
}
