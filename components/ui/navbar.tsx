"use client";
import { useEffect, useState } from "react";
import { navLinks } from "@/utils/constant";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/Nextaflow.png";
import Button from "../button";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`
          fixed top-0 inset-x-0 z-60
          flex items-center justify-between
          px-4 md:px-6
          h-20
          transition-all duration-500
          ${scrolled ? "bg-[#0f1b19]" : "bg-transparent"}
        `}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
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
                      ? "bg-[var(--primary)] text-gray-900"
                      : "text-[var(--tertiary)] hover:text-[var(--primary)]"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <Link href="/contact">
            <Button variant="outline" className="text-white">
              Get In Touch
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="lg:hidden text-white text-3xl"
        >
          <HiMenu />
        </button>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Mobile Slide Menu */}
      <div
        className={`
          fixed top-0 right-0 h-full w-72 bg-[#0f1b19] z-50
          transform transition-transform duration-500 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            onClick={() => setMenuOpen(false)}
            className="text-white text-3xl"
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

          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            <Button variant="outline" className="text-white w-full">
              Get In Touch
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
