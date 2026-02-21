import { industries } from "@/utils/constant";
import Image from "next/image";
import { AnimatedItem } from "../animatedItem";

export default function Industry() {
  return (
    <section className="relative overflow-hidden md:py-24 py-16">
      {/* Soft radial highlight */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/3 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto md:px-6 px-4 grid lg:grid-cols-2 gap-16">
        {/* LEFT IMAGE */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <Image
              width={200}
              height={200}
              src="/images/crm6.png"
              alt="Industries"
              className="w-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-[400] text-(--tertiary) mb-6">
              Built for Businesses That Are Ready to Scale
            </h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.25}>
            <p className="text-gray-300 font-[200] max-w-xl mb-10">
              We partner with service-based companies ready to automate,
              advertise, and dominate their industries. We handle everything
              from setup to execution.
            </p>
          </AnimatedItem>

          {/* INDUSTRY LIST */}
          <div className="grid sm:grid-cols-2 gap-4">
            {industries.map((item, index) => {
              const Icon = item.icon;

              return (
                <AnimatedItem key={index} index={index} delay={0.25 * index}>
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-xl bg-white/3 backdrop-blur-md px-5 py-1 shadow-sm border border-white/6"
                  >
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-[#0f1b19]">
                      <Icon className="text-(--primary) text-xl" />
                    </div>

                    <span className="text-(--tertiary) font-[300]">
                      {item.name}
                    </span>
                  </div>
                </AnimatedItem>
              );
            })}
          </div>
        </div>
      </div>
      <hr className="border-t border-white/7 my-12" />
    </section>
  );
}
