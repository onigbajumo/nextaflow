import { IoCheckmarkCircle } from "react-icons/io5";
import Button from "../button";
import Link from "next/link";

export default function Connect() {
  return (
    <main className="min-h-screen flex items-center justify-center md:px-6 xl:px-12 px-4 pt-24">
      <div className="max-w-7xl w-full rounded-xl shadow-2xl md:p-12 p-4 grid md:grid-cols-2 gap-14 items-center border-[2px] border-white/3">
        {/* Left Side */}
        <div>
          <span className="inline-block bg-[#415211] border-[1px] border-[var(--primary)] text-[var(--primary)] px-4 py-2 mt-6 rounded-full text-[10px] font-[400] mb-6">
            DONE-FOR-YOU SETUP (OPTIONAL)
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-[400] text-(--tertiary) leading-tight md:max-w-md">
            Want us to set everything up for you?
          </h1>

          <p className="mt-6 md:text-2xl text-xl font-[300] text-[#6366f1]">
            One-time setup: from $500
          </p>

          <p className="mt-4 text-gray-300 font-[200] md:text-lg text-md">
            No tech stress. We handle the hard part so you can focus on growing.
          </p>
          <Link href="/contact">
            <Button variant="outline" className="text-white my-10">
              Connect With Us
            </Button>
          </Link>
        </div>

        {/* Right Side */}
        <div className="relative bg-white/7 rounded-lg p-6 border-[1px] border-white/3">
          <h3 className="text-2xl font-[400] text-(--tertiary) mb-8">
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
                  <IoCheckmarkCircle size={25} className="text-(--primary)" />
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
