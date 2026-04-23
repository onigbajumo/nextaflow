import { services } from "@/utils/constant";
import { AnimatedItem } from "../animatedItem";
import Image from "next/image";
import Title from "../title";
import Button from "../button";
import Link from "next/link";
import GlowOrb from "../GlowOrb";

export default function Services() {
  return (
    <section className="py-24 relative overflow-hidden">
      <GlowOrb color="var(--accent)" size="600px" x="10%" y="80%" opacity={0.05} />
      
      <div className="text-center relative z-10 mb-16">
        <Title text="Our Features" />
        <AnimatedItem index={0} delay={0.05}>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Every Feature Is Designed to <span className="text-[var(--primary)]">Grow Your Revenue</span>
          </h2>
          <p className="text-gray-400 lg:text-xl text-lg font-[300] max-w-2xl mx-auto">
            Nexaflow gives you everything you need to run your business in one automated system that works as hard as you do.
          </p>
        </AnimatedItem>
      </div>

      <div className="max-w-7xl mx-auto md:px-6 xl:px-12 px-4 grid lg:grid-cols-3 md:grid-cols-2 gap-8 relative z-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="group flex flex-col bg-[#070714] border border-white/5 rounded-3xl overflow-hidden hover:border-[var(--accent)]/40 hover:shadow-[0_0_50px_rgba(99,102,241,0.1)] transition-all duration-500"
          >
            {/* IMAGE HEADER */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                fill
                src={service.image}
                alt={service.title}
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070714] to-transparent opacity-60" />
              
              {/* Number/Index badge */}
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-sm font-bold text-white/60">
                0{index + 1}
              </div>
            </div>

            <div className="p-8 flex-grow flex flex-col">
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[var(--primary)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#6366f0] text-sm font-medium tracking-wide">
                  {service.subtitle}
                </p>
              </div>

              <p className="text-gray-400 font-[300] leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              {/* Outcome Badge */}
              <div className="flex justify-between items-center mt-auto">
                 <div className="bg-[var(--accent)]/10 text-[var(--accent)] px-4 py-1.5 rounded-full text-xs font-bold border border-[var(--accent)]/20">
                    {service.outcome}
                 </div>
                 <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN" className="text-white/40 hover:text-white transition-colors">
                   <span className="text-sm font-medium">Learn more →</span>
                 </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 flex justify-center">
        <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
          <Button
            variant="outline"
            className="border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black font-bold px-10 py-6 text-lg rounded-xl transition-all duration-300"
          >
             See All Features — Start Free Trial
          </Button>
        </Link>
      </div>
    </section>
  );
}
