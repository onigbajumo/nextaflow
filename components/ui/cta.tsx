import Link from "next/link";
import Button from "../button";
import { AnimatedItem } from "../animatedItem";
import { FaCheckCircle } from "react-icons/fa";
import Image from "next/image";

export default function Cta() {
  return (
    <section className="relative py-24 px-4 md:px-6 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image src="/images/netbg2.png" alt="" fill className="object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-[#070612]/78" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,240,0.18)_0%,transparent_72%)]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 opacity-30 [background:linear-gradient(to_top,rgba(105,117,255,0.14),rgba(105,117,255,0))]">
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_top,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:56px_56px] [transform:perspective(420px)_rotateX(58deg)_translateY(45%)] [transform-origin:bottom]" />
      </div>

      <div className="max-w-4xl mx-auto rounded-[36px] p-8 md:p-16 relative z-10 text-center bg-[linear-gradient(180deg,rgba(11,13,42,0.8),rgba(7,8,30,0.9))] border border-white/20 shadow-[0_0_60px_rgba(99,102,240,0.14)]">
        <AnimatedItem index={0} delay={0.05}>
          <span className="inline-flex bg-[#6366f0]/15 border border-[#6366f0]/30 text-[#9ea3ff] px-4 py-2 rounded-full text-[11px] font-semibold mb-8 uppercase tracking-[0.16em]">
            Get Started
          </span>
        </AnimatedItem>

        <AnimatedItem index={1} delay={0.1}>
          <h2 className="text-3xl md:text-6xl font-semibold text-white mb-7 leading-[1.1] tracking-tight">
            Make your productivity
            <br />
            more efficient from this time.
          </h2>
        </AnimatedItem>

        <AnimatedItem index={2} delay={0.15}>
          <p className="text-gray-300/85 md:text-lg text-base mb-10 max-w-2xl mx-auto font-[300] leading-relaxed">
            Get the demo and see how an AI-powered workflow can simplify your operations and accelerate growth.
          </p>
        </AnimatedItem>

        <AnimatedItem index={3} delay={0.2}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-12">
            {["Free Setup", "No Contract", "24/7 Support"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/80 text-sm font-[300]">
                <FaCheckCircle className="text-[#7f86ff]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </AnimatedItem>

        <AnimatedItem index={4} delay={0.25}>
          <div className="flex items-center justify-center">
            <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
              <Button className="bg-[#6971ff] hover:bg-[#7f86ff] text-white px-10 py-4 text-base font-semibold rounded-full border-none shadow-[0_0_34px_rgba(99,102,240,0.35)] transition-all duration-300">
                Get a Demo
              </Button>
            </Link>
          </div>
        </AnimatedItem>

        <AnimatedItem index={5} delay={0.3}>
          <p className="mt-10 text-gray-400/70 text-sm font-[300]">
            No credit card required. Be live in 24 hours.
          </p>
        </AnimatedItem>
      </div>
    </section>
  );
}
