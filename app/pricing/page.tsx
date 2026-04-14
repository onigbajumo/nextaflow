"use client";

import { IoCheckmarkCircle } from "react-icons/io5";
import { plans } from "@/utils/constant";
import Title from "../../components/title";
import Button from "../../components/button";
import Cta from "@/components/ui/cta";
import { AnimatedItem } from "@/components/animatedItem";
import { useIsNigeria } from "@/hooks/useIsNigeria";

export default function Pricing() {
  const { isNigeria } = useIsNigeria();

  return (
    <section className="pt-[10rem]">
      <div className="text-center">
        <Title text="PRICING PLANS" />
        <AnimatedItem index={0} delay={0.05}>
          <h2 className="md:text-4xl text-2xl font-[400] text-(--tertiary)">
            Simple Plans That Grow With You
          </h2>
        </AnimatedItem>
        <AnimatedItem index={1} delay={0.1}>
          <p className="text-[15px] font-[300] pt-2 text-gray-300">
            Nextaflow gives you everything you need to run your business in one
            system.
          </p>
        </AnimatedItem>
      </div>
<<<<<<< HEAD

      <div className="max-w-7xl mt-20 mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-4 md:px-6 px-4">
=======
      <div className="max-w-6xl mt-20 mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-4 md:px-6 px-4">
>>>>>>> 5c2c0d2d2c1e0bb225c0bfea8a71f41cfecba916
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white/3 rounded-2xl p-10 flex flex-col justify-between border border-[#6366f1]"
          >
            <div>
              <h3 className="text-xl text-(--tertiary) font-[400] tracking-wide mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-300 mb-6 font-[300]">{plan.subtitle}</p>
              <div className="mb-8">
                <span className="text-5xl font-[500] text-(--primary) tracking-tighter">
                  {isNigeria ? plan.priceNGN : plan.price}
                </span>
                <span className="text-gray-300 text-lg ml-2 font-[200]">
                  / month
                </span>
              </div>
              <h4 className="font-[400] text-white mb-4">What you get:</h4>
              <ul className="space-y-2 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <IoCheckmarkCircle className="text-[#6366f1]" size={20} />
                    <span className="text-gray-300 text-[14px] font-[200]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-300 font-[300] text-[12px] italic mb-6">
                {plan.note}
              </p>
            </div>

<<<<<<< HEAD
            <Button
              variant="outline"
              className="text-[var(--tertiary)]"
              onClick={() => !isNigeria && window.open(plan.paymentLink, "_blank")}
              disabled={isNigeria}
            >
              {isNigeria ? "Coming Soon" : plan.button}
=======
            {/* Button */}
            <Button variant="outline" className="text-[var(--tertiary)]">
              {plan.button}
>>>>>>> 5c2c0d2d2c1e0bb225c0bfea8a71f41cfecba916
            </Button>
          </div>
        ))}
      </div>

      <hr className="border-t border-white/7 my-12" />
      <Cta />
    </section>
  );
}
