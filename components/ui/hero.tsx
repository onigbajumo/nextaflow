import { AnimatedItem } from "../animatedItem";
import Image from "next/image";
import AvatarGroup from "../avatarGroup";
import Button from "../button";
import Stats from "../stats";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="text-white pt-10">
      <div className="md:px-6 xl:px-12 px-4 pt-24 grid lg:grid-cols-2 grid-cols-1">
        {/* LEFT CONTENT */}
        <div>
          <AnimatedItem index={0} delay={0.05}>
            <span className="inline-block bg-[#415211] border-[1px] border-[var(--primary)] text-[var(--primary)] px-4 py-2 rounded-full text-[10px] font-[400] mb-4">
              ALL-IN-ONE CRM & AUTOMATION PLATFORM
            </span>
          </AnimatedItem>

          <AnimatedItem index={1} delay={0.1}>
            <h1 className="md:text-4xl text-3xl text-(--tertiary) md:text-[45px] font-[500] leading-tight mb-4 md:max-w-lg">
              Ignite REAL Business Growth with&nbsp;
              <span className="text-[#6366f1]">Nextaflow</span>
            </h1>
          </AnimatedItem>
          <AnimatedItem index={2} delay={0.15}>
            <p className="text-(--tertiary) font-[200] md:text-lg text-md mb-4 max-w-lg">
              Stop juggling multiple tools. NextaFlow gives you CRM, marketing
              automation, pipelines, and customer management fully set up for
              you.
            </p>
          </AnimatedItem>
          <AnimatedItem index={3} delay={0.25}>
            {/* button */}
            <div className="flex md:flex-row flex-col gap-6">
              <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
                <Button variant="primary" className="w-[200px]">
                  Get Free Trial
                </Button>
              </Link>

              <Link href="/services">
                <Button variant="outline" className="w-[200px]">
                  Explore Solutions
                </Button>
              </Link>
            </div>
          </AnimatedItem>
          <AnimatedItem index={4} delay={0.35}>
            <div className="mt-4 flex items-center gap-4">
              <AvatarGroup />
              <h2 className="md:text-md text-[12px] text-[var(--tertiary)]">
                Trusted by 1,000+ growing businesses
              </h2>
            </div>
          </AnimatedItem>
        </div>

        {/* RIGHT IMAGE */}

        <div className="">
          {/* RIGHT IMAGE */}
          <div className="relative w-full min-h-[400px] lg:min-h-full md:my-10 lg:my-0">
            <AnimatedItem index={5} delay={0.45}>
              <Image
                src="/images/sales2.png"
                alt="CRM Automation Platform"
                fill
                className="object-cover"
                priority
              />
            </AnimatedItem>
          </div>
        </div>
      </div>
      {/* stats */}
      <Stats />
      <hr className="border-t border-white/7 my-12" />
    </section>
  );
}
