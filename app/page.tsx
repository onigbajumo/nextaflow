"use client";

import Problem from "@/components/ui/problem";
import Solution from "@/components/ui/solution";
import Connect from "@/components/ui/connect";
import Cta from "@/components/ui/cta";
import Hero from "@/components/ui/hero";
import Industry from "@/components/ui/industry";
import Pricing from "@/components/ui/pricing";
import Services from "@/components/ui/services";
import Testimonials from "@/components/ui/testimonials";
import ValueComparison from "@/components/ui/valueComparison";

type AgenticSectionProps = {
  children: React.ReactNode;
  background: "nextbg" | "netbg2" | "gradient";
  bgOpacity?: string;
  overlayOpacity?: string;
  tone?: "violet" | "indigo" | "neutral";
  imagePosition?: "left" | "center" | "right";
  imageScale?: string;
  withGridFloor?: boolean;
};

function AgenticSection({
  children,
  background,
  bgOpacity = "opacity-20",
  overlayOpacity = "bg-[#070612]/88",
  tone = "neutral",
  imagePosition = "center",
  imageScale = "bg-[length:120%_auto]",
  withGridFloor = false,
}: AgenticSectionProps) {
  const bgClass =
    background === "nextbg"
      ? "bg-[url('/images/nextbg.png')]"
      : background === "netbg2"
      ? "bg-[url('/images/netbg2.png')]"
      : "bg-[radial-gradient(120%_120%_at_10%_10%,rgba(99,102,241,0.16)_0%,rgba(7,6,18,0.98)_56%,#070612_100%)]";

  const positionClass =
    imagePosition === "left"
      ? "bg-left"
      : imagePosition === "right"
      ? "bg-right"
      : "bg-center";

  const toneGlow =
    tone === "violet"
      ? "bg-[radial-gradient(100%_90%_at_15%_10%,rgba(168,85,247,0.14)_0%,rgba(7,6,18,0)_70%)]"
      : tone === "indigo"
      ? "bg-[radial-gradient(100%_90%_at_85%_10%,rgba(99,102,241,0.14)_0%,rgba(7,6,18,0)_70%)]"
      : "bg-[radial-gradient(100%_90%_at_50%_0%,rgba(148,163,184,0.08)_0%,rgba(7,6,18,0)_70%)]";

  return (
    <section className="relative overflow-hidden">
      <div
        className={`absolute inset-0 ${bgClass} ${positionClass} ${imageScale} ${bgOpacity} bg-no-repeat md:bg-fixed`}
      />
      <div className={`absolute inset-0 ${overlayOpacity}`} />
      <div className={`pointer-events-none absolute inset-0 ${toneGlow}`} />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,6,18,0.94)_0%,rgba(7,6,18,0.25)_20%,rgba(7,6,18,0.2)_80%,rgba(7,6,18,0.94)_100%)]" />
      {withGridFloor && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 opacity-35 [background:linear-gradient(to_top,rgba(105,117,255,0.14),rgba(105,117,255,0))]">
          <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_top,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:56px_56px] [transform:perspective(420px)_rotateX(58deg)_translateY(45%)] [transform-origin:bottom]" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="bg-[#070612]">
      <Hero />

      <AgenticSection
        background="nextbg"
        bgOpacity="opacity-38"
        overlayOpacity="bg-[#070612]/72"
        tone="violet"
        imagePosition="left"
        imageScale="bg-[length:130%_auto]"
      >
        <Problem />
      </AgenticSection>

      <AgenticSection
        background="gradient"
        bgOpacity="opacity-100"
        overlayOpacity="bg-[#070612]/82"
        tone="indigo"
        imagePosition="center"
        imageScale="bg-[length:120%_auto]"
      >
        <Solution />
      </AgenticSection>

      <AgenticSection
        background="netbg2"
        bgOpacity="opacity-36"
        overlayOpacity="bg-[#070612]/74"
        tone="indigo"
        imagePosition="right"
        imageScale="bg-[length:125%_auto]"
      >
        <Services />
      </AgenticSection>

      <AgenticSection
        background="gradient"
        bgOpacity="opacity-100"
        overlayOpacity="bg-[#070612]/84"
        tone="neutral"
      >
        <Testimonials />
      </AgenticSection>

      <AgenticSection
        background="nextbg"
        bgOpacity="opacity-34"
        overlayOpacity="bg-[#070612]/74"
        tone="violet"
        imagePosition="right"
        imageScale="bg-[length:128%_auto]"
      >
        <Industry />
      </AgenticSection>

      <AgenticSection
        background="netbg2"
        bgOpacity="opacity-34"
        overlayOpacity="bg-[#070612]/76"
        tone="indigo"
        imagePosition="left"
        imageScale="bg-[length:128%_auto]"
      >
        <ValueComparison />
      </AgenticSection>

      <AgenticSection
        background="gradient"
        bgOpacity="opacity-100"
        overlayOpacity="bg-[#070612]/88"
        tone="neutral"
        withGridFloor
      >
        <Pricing />
      </AgenticSection>

      <AgenticSection
        background="nextbg"
        bgOpacity="opacity-30"
        overlayOpacity="bg-[#070612]/78"
        tone="violet"
        imagePosition="center"
        imageScale="bg-[length:125%_auto]"
      >
        <Connect />
      </AgenticSection>

      <Cta />
    </main>
  );
}
