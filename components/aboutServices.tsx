import { about } from "@/utils/constant";
import { AnimatedItem } from "./animatedItem";

export default function AboutServices() {
  return (
    <section className="">
      <AnimatedItem index={6} delay={0.05}>
        <h2 className="text-[#6366f1] tracking-widest text-sm font-[400] uppercase mb-4 pt-10">
          Our Core Services
        </h2>
      </AnimatedItem>

      <div className=" mx-auto grid md:grid-cols-2 gap-6">
        {about.map((about, index) => {
          const Icon = about.icon;
            return (
              <AnimatedItem key={index} index={index} delay={0.1 * index}>
                <div key={index} className="space-y-4">
                  {/* Icon */}
                  <div className="w-6 h-6 flex items-center justify-center text-(--primary)">
                    <Icon size={36} strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 className="md:text-lg text-md font[400] text-(--tertiary)">
                    {about.title}
                  </h3>

                  {/* Description */}
                  <p className="text-(--tertiary) text-md font-[200]">
                    {about.description}
                  </p>
                </div>
              </AnimatedItem>
            );
        })}
      </div>
    </section>
  );
}
