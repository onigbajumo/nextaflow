import Link from "next/link";
import Button from "../button";
import { AnimatedItem } from "../animatedItem";

export default function Cta() {
  return (
    <>
      <hr className="border-t border-white/7 lg:my-12" />
      <section className="cta px-6 rounded-[30px] lg:mt-[10rem]">
        <div className="">
          <div className="py-10 text-center">
            <AnimatedItem index={0} delay={0.05}>
              <span className="inline-block bg-[#494b9f] border-[1px] border-[#6366f1] text-white px-4 py-2 rounded-full text-[10px] font-[400] mb-6">
                REVOLUTIONIZE YOUR MARKETING STRATEGY
              </span>
            </AnimatedItem>
            <AnimatedItem index={1} delay={0.1}>
              <p className="text-white md:text-3xl text-xl font-[300] tracking-tight md:max-w-xl mx-auto">
                Nexaflow provides the support and strength to ignite REAL
                business growth. Is your business next?
              </p>
            </AnimatedItem>
          </div>
          <div className="flex justify-center">
            <Link href="/contact">
              <AnimatedItem index={1} delay={0.15}>
                <Button variant="outline" className="py-3 px-8 text-white">
                  Connect With Us
                </Button>
              </AnimatedItem>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
