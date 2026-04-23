import HeroV2 from "@/components/ui/v2/HeroV2";
import FeaturesV2 from "@/components/ui/v2/FeaturesV2";
import IndustryV2 from "@/components/ui/v2/IndustryV2";
import TestimonialsV2 from "@/components/ui/v2/TestimonialsV2";
import ValueComparisonV2 from "@/components/ui/v2/ValueComparisonV2";
import PricingV2 from "@/components/ui/v2/PricingV2";
import CtaV2 from "@/components/ui/v2/CtaV2";

export default function HomepageV2() {
  return (
    <main className="bg-[#04091f] min-h-screen text-slate-50 selection:bg-teal-500/30">
      <HeroV2 />
      <FeaturesV2 />
      <IndustryV2 />
      <ValueComparisonV2 />
      <PricingV2 />
      <TestimonialsV2 />
      <CtaV2 />
    </main>
  );
}
