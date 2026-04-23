"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "\"They took the initiative to understand our target audience deeply. The strategy they developed was spot on, and captured our brand identity perfectly. The creative campaigns brought significant results, and helped us secure a strong partnership.\"",
    name: "Andrew Miller",
    company: "ADAM / Software",
  },
  {
    text: "They truly grasped the core of our brand and who we are trying to reach. The marketing plan they built was spot on, capturing our identity perfectly. The innovative ideas led to a noticeable sales spike, and helped us lock in a partnership.",
    name: "Ethan Miller",
    company: "Nova Software",
  },
  {
    text: "From the start, they made an effort to really understand our business and audience. The strategy they built felt tailor-made, and the campaigns brought in great results. We saw a clear spike in sales and even formed a new strategic collaboration thanks to their efforts.",
    name: "David Anderson",
    company: "ADOBE Software",
  },
  {
    text: "Taking the initiative to learn who our brand truly serves, they met our audience needs. The strategy they delivered was not only creative but also highly effective. Our web sales jumped, and we were able to form a strategic alliance with them.",
    name: "Sarah Lynn",
    company: "Oracle Systems",
  },
  {
    text: "Understanding our audience intimately, they delivered a strategy that connected with our core market. The resulting campaigns resulted in an impressive ROI increase, opening doors to a vital corporate partnership we desired.",
    name: "Michael Chen",
    company: "IBM Corp",
  },
];

const CONFIGS = [
  { rotation: -12, scale: 0.82, x: "-60%", zIndex: 10, opacity: 0.55 },
  { rotation: -6,  scale: 0.91, x: "-30%", zIndex: 20, opacity: 0.75 },
  { rotation:  0,  scale: 1,    x:   "0%", zIndex: 30, opacity: 1    },
  { rotation:  6,  scale: 0.91, x:  "30%", zIndex: 20, opacity: 0.75 },
  { rotation: 12,  scale: 0.82, x:  "60%", zIndex: 10, opacity: 0.55 },
];

function getConfig(index: number, active: number) {
  const n = testimonials.length;
  const diff = ((index - active) % n + n) % n;
  const normalized = diff > n / 2 ? diff - n : diff;
  return CONFIGS[normalized + 2] ?? { rotation: 0, scale: 0, x: "0%", zIndex: 0, opacity: 0 };
}

export default function TestimonialsV2() {
  const [active, setActive] = useState(2);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [resetKey]);

  const go = (index: number) => {
    const n = testimonials.length;
    setActive(((index % n) + n) % n);
    setResetKey(k => k + 1);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#04091f] py-32 lg:py-48">
      {/* Background inspired by testimonial.png */}
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.22)_0%,transparent_70%)] pointer-events-none z-10" />
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[url('/images/testimonial_bg.png')] bg-cover bg-center opacity-30 mix-blend-screen"
          style={{ maskImage: 'radial-gradient(circle at center, black, transparent 55%)' }}
        />
        {/* Glowing middle light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(circle_at_center,rgba(99,102,240,0.1)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8 flex flex-col items-center">
        {/* Header */}
        <div className="text-center space-y-6 mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center items-center"
          >
            <div className="relative flex items-center px-6 py-1">
              <div className="absolute left-0 w-8 h-[1px] bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mx-4">Testimonial</span>
              <div className="absolute right-0 w-8 h-[1px] bg-gradient-to-l from-transparent to-blue-500" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight"
          >
            Our Clients Love to <br /> Use Our Products
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg max-w-xl mx-auto font-light"
          >
            Free Up Your Time to Focus on What Matters Most
          </motion.p>
        </div>

        {/* Fan card slider */}
        <div className="relative w-full max-w-[270px] md:max-w-[360px] h-[500px] md:h-[540px] flex items-center justify-center">
          {testimonials.map((t, i) => {
            const cfg = getConfig(i, active);
            const isActive = i === active;
            
            return (
              <motion.div
                key={i}
                onClick={() => go(i)}
                initial={false}
                animate={{
                  rotate: cfg.rotation,
                  scale: cfg.scale,
                  x: cfg.x,
                  opacity: cfg.opacity,
                }}
                transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                style={{ zIndex: cfg.zIndex, transformOrigin: "bottom center" }}
                className={`absolute w-full h-[460px] md:h-[500px] bg-[#070514]/90 backdrop-blur-xl rounded-3xl border p-8 md:p-10 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer select-none group transition-colors duration-500 ${
                  isActive ? "border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)]" : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className={`mb-8 w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-500 ${
                   isActive ? "bg-blue-500/20 text-blue-400" : "bg-white/5 text-slate-500"
                }`}>
                  <Quote className="w-5 h-5 fill-current" />
                </div>

                <p className="text-slate-300 text-[16px] md:text-lg leading-relaxed flex-grow font-light italic">
                  {t.text}
                </p>

                <div className="mt-8 flex items-center gap-4 border-t border-white/5 pt-8">
                  <div className="flex-grow">
                    <h4 className="text-white font-bold text-base">{t.name}</h4>
                    <p className="text-blue-400/80 text-xs mt-1 font-semibold uppercase tracking-widest">{t.company}</p>
                  </div>
                  {isActive && (
                    <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                  )}
                </div>
                
                {/* Micro-glow effect on active */}
                {isActive && (
                   <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.1),transparent_50%)] pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Indicators */}
        <div className="flex items-center gap-2 mt-20 relative z-40 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active 
                  ? "w-8 bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  : "w-2 bg-white/10 hover:bg-white/30"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
