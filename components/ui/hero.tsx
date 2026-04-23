"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function BlurIn({
  children,
  delay = 0,
  duration = 0.6,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SplitText({
  text,
  className = "",
  asBlock = false,
}: {
  text: string;
  className?: string;
  asBlock?: boolean;
}) {
  const words = text.split(" ");

  return (
    <span className={asBlock ? `block ${className}` : className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: "easeOut",
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#070612]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/nextbg.png"
          alt="Hero background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#070612]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2)_0%,rgba(7,6,18,0.75)_50%,rgba(7,6,18,0.95)_100%)]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#070612] to-transparent" />

      <div className="relative z-20 flex h-full items-center justify-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col items-center gap-12 text-center">
              <div className="flex flex-col items-center gap-6">
                <BlurIn>
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-white/80" />
                    <span>New AI Automation Ally</span>
                  </div>
                </BlurIn>

                <h1 className="text-4xl font-medium leading-tight text-foreground md:text-5xl lg:text-6xl lg:leading-[1.2]">
                  <SplitText text="Unlock the Power of AI" asBlock />
                  <span className="inline">
                    <SplitText text="for Your" />
                  </span>{" "}
                  <span className="inline font-serif italic">
                    <SplitText text="Business." />
                  </span>
                </h1>

                <BlurIn delay={0.4}>
                  <p className="max-w-xl text-lg font-normal leading-relaxed text-white/80">
                    Our cutting-edge AI platform automates, analyzes, and
                    accelerates your workflows so you can focus on what really
                    matters.
                  </p>
                </BlurIn>
              </div>

              <BlurIn delay={0.6}>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link
                    href="/book-call"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-background transition-opacity duration-300 hover:opacity-90"
                  >
                    <span>Book A Free Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    className="rounded-full bg-white/20 px-8 py-3 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/25"
                  >
                    Learn now
                  </button>
                </div>
              </BlurIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
