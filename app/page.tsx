"use client";
import About from "@/components/ui/about";
import Connect from "@/components/ui/connect";
import Cta from "@/components/ui/cta";
import Hero from "@/components/ui/hero";
import Industry from "@/components/ui/industry";
import Pricing from "@/components/ui/pricing";
import Services from "@/components/ui/services";
import ValueComparison from "@/components/ui/valueComparison";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Industry />
      <ValueComparison />
      <Pricing />
      <Connect />
      <Cta/>
    </>
  );
}
