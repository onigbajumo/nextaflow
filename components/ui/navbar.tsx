"use client";
import { useState } from "react";
import { navLinks } from "@/utils/constant";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import Link from "next/link";
import Image from "next/image";


export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className={`
          fixed top-0 inset-x-0 z-30
          bg-[#04091f]/80 backdrop-blur-xl
          flex items-center justify-between
          px-4 md:px-6 xl:px-12
          h-20
          transition-all duration-500
          border-b border-white/10
        `}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/Nextaflow.png"
            alt="Nextaflow logo"
            className="md:h-8 h-5 w-auto"
            width={200}
            height={200}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-5 py-1 rounded-full text-sm font-[400] transition-all duration-300
                  ${
                    isActive
                      ? "bg-[#6366f0]/20 border border-[#6366f0]/45 text-[#b8bcff]"
                      : "text-[var(--tertiary)] hover:text-[#a6abff]"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <div className="relative inline-block group/btn">
            <div className="absolute w-full h-[calc(100%+3px)] right-[-7px] top-[-9px] bg-[#a3e635]/25 group-hover/btn:bg-[#a3e635]/45 transition-colors duration-300 -z-10" />
            <Link
              href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
              target="_blank"
              className="relative block bg-transparent border border-[#a3e635] text-white font-bold text-sm leading-6 px-6 py-2.5 select-none"
            >
              Get Free Trial
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(true)}
          className={`lg:hidden text-white text-3xl ${menuOpen ? "hidden" : "block"}`}
        >
          <HiMenu />
        </button>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Mobile Slide Menu */}
      <div
        className={`
          fixed top-0 right-0 h-full w-72 bg-[#0f1b19] z-50 lg:hidden
          transform transition-transform duration-500 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
          flex flex-col
        `}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(false);
            }}
            className="text-white text-3xl focus:outline-none"
          >
            <HiX />
          </button>
        </div>

        {/* Mobile Links */}
        <div className="flex flex-col gap-6 px-6 mt-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-lg font-[400] transition-all duration-300
                  ${
                    isActive
                      ? "text-[var(--primary)]"
                      : "text-white hover:text-[var(--primary)]"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}

          <div className="relative inline-block group/btn w-full">
            <div className="absolute w-full h-[calc(100%+3px)] right-[-7px] top-[-9px] bg-[#a3e635]/25 group-hover/btn:bg-[#a3e635]/45 transition-colors duration-300 -z-10" />
            <Link
              href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
              target="_blank"
              onClick={() => setMenuOpen(false)}
              className="relative block bg-transparent border border-[#a3e635] text-white font-bold text-base leading-6 px-6 py-3 select-none text-center"
            >
              Get Free Trial
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
