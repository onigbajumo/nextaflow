import { beliefs } from "@/utils/constant";
import { IoCheckmarkCircle } from "react-icons/io5";
import { AnimatedItem } from "@/components/animatedItem";
import Title from "../../components/title";
import Image from "next/image";
import Cta from "@/components/ui/cta";
import AboutServices from "@/components/aboutServices";

export default function About() {
  return (
    <section className="pt-[10rem]">
      <div className="max-w-7xl mx-auto md:px-6 px-4 xl:px-12 grid lg:grid-cols-2 gap-10">
        {/* LEFT CONTENT */}
        <div className="max-w-5xl">
          <div className="">
            <Title text="About us" />
          </div>
          <AnimatedItem index={0} delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-[400] text-[#6366f1] mb-6 leading-tight">
              We Help Businesses <br />
              Grow Without Stress
            </h2>
          </AnimatedItem>
          <AnimatedItem index={1} delay={0.1}>
            <p className="text-[var(--tertiary)] md:text-md text-sm  mb-6 font-[300]">
              Nextaflow was built for people who work hard and want their
              business to work hard too.
            </p>
          </AnimatedItem>
          <AnimatedItem index={2} delay={0.15}>
            <p className="text-(--tertiary) font-[200] md:text-md text-sm mb-6 leading-relaxed">
              We saw many business owners doing everything right posting online,
              answering messages, running ads but still feeling tired,
              overwhelmed, and stuck. Not because they were lazy, but because
              they were doing too much alone.
            </p>
          </AnimatedItem>
          <AnimatedItem index={3} delay={0.25}>
            <h3 className="md:text-2xl text-(--tertiary) font-[400] mb-4 text-md">
              So we built Nextaflow.
            </h3>
          </AnimatedItem>
          <AnimatedItem index={4} delay={0.35}>
            <p className="text-(--tertiary) font-[200] mb-8 leading-relaxed md:text-md text-sm ">
              Nextaflow is a simple system that helps your business reply
              faster, follow up better, and book more customers without you
              chasing people all day.
            </p>
          </AnimatedItem>
          {/* MAPPED LIST */}
          <div className="space-y-4">
            {beliefs.map((item, index) => (
              <AnimatedItem key={index} index={index} delay={0.45 * index}>
                <div
                  key={index}
                  className="flex items-start gap-3 text-[var(--tertiary)] md:text-md text-sm  font-[300]"
                >
                  <span className="text-[var(--primary)] mt-1 text-lg">
                    <IoCheckmarkCircle />
                  </span>
                  <span className="">{item}</span>
                </div>
              </AnimatedItem>
            ))}
          </div>
          {/* about services */}
          <AboutServices />
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <div className=" rounded-2xl">
            <AnimatedItem index={6} delay={0.55}>
              <Image
                width={200}
                height={200}
                src="/images/crm7.png"
                alt="CRM platform helping small businesses"
                className="rounded-xl w-full h-full object-cover"
              />
            </AnimatedItem>
          </div>
        </div>
      </div>
      <Cta />
    </section>
  );
}
