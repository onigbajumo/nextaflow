import { IoCheckmarkCircle } from "react-icons/io5";
import Button from "../button";
import Link from "next/link";

export default function Connect() {
  return (
    <main className="py-24 md:px-6 xl:px-12 px-4">
      <div className="max-w-7xl mx-auto w-full rounded-[32px] shadow-2xl p-6 md:p-12 grid md:grid-cols-2 gap-10 md:gap-14 items-center border border-white/15 bg-[linear-gradient(135deg,rgba(12,15,45,0.85),rgba(8,10,31,0.95))] backdrop-blur-sm">
        {/* Left Side */}
        <div className="md:pr-8">
          <span className="inline-flex items-center bg-[#6366f0]/15 border border-[#6366f0]/45 text-[#9ea3ff] px-4 py-2 rounded-full text-[11px] font-semibold mb-6 tracking-[0.16em] uppercase">
            DONE-FOR-YOU SETUP (OPTIONAL)
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-(--tertiary) leading-tight md:max-w-md">
            Want us to set everything up for you?
          </h1>

          <p className="mt-6 md:text-2xl text-xl font-medium text-[#7f86ff]">
            One-time setup: from $500
          </p>

          <p className="mt-4 text-gray-300/85 font-[300] md:text-lg text-md max-w-lg">
            No tech stress. We handle the hard part so you can focus on growing.
          </p>
          <Link href="/contact">
            <Button variant="outline" className="text-white my-10 rounded-full px-8 py-3 border-white/25 hover:bg-white/10">
              Connect With Us
            </Button>
          </Link>
        </div>

        {/* Right Side */}
        <div className="relative rounded-2xl p-7 border border-white/20 bg-[linear-gradient(180deg,rgba(15,18,53,0.76),rgba(8,10,30,0.9))]">
          <h3 className="text-2xl font-semibold text-(--tertiary) mb-8">
            We help you:
          </h3>

          <ul className="space-y-3 text-md">
            {[
              "Connect all channels",
              "Build your automations",
              "Test everything",
              "Go live faster",
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-4">
                <div>
                  <IoCheckmarkCircle size={22} className="text-[#7f86ff]" />
                </div>
                <span className="text-(--tertiary) font-[300]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
