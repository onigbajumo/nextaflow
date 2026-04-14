"use client";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";
import { AnimatedItem } from "../animatedItem";
import Button from "../button";
import Image from "next/image";
import logo from "@/public/images/Nextaflow.png";
import Link from "next/link";


export default function Footer() {
  return (
    <>
      <hr className="border-t border-white/7 my-12" />
      <footer className="bg-white/2 pt-6 text-gray-300 h-full mt-[7rem]">
        <div className="md:px-6 xl:px-12 px-4 pt-16">
          {/* Top Section */}
          <div className="grid md:grid-cols-3 grid-cols-1 md:gap-12 border-b border-white/7 pb-14">
            <AnimatedItem index={0} delay={0.05}>
              {/* logo */}
              <div className="max-w-xl">
                <Image
                  src={logo}
                  alt="Nextaflow Logo"
                  className="md:h-8 h-5 w-auto"
                  width={200}
                  height={200}
                />
                <p className="mt-4 max-w-sm lg:text-[16px] text-[13px] font-[300] text-[var(--tertiary)]">
                  NextaFlow is an all-in-one CRM and automation platform
                  designed to help businesses grow without juggling multiple
                  tools. We don’t just give you the software — we set it up for
                  you.
                </p>
              </div>
            </AnimatedItem>
            <AnimatedItem index={1} delay={0.1}>
              {/* Contact Info */}
              <div className="space-y-2 text-[var(--tertiary)] pt-8 md:pt-0">
                <h2>Address</h2>
                <div className="flex items-center gap-2">
                  <MdLocationOn size={20} />
                  <span className="font-[300] max-w-sm lg:text-[16px] text-[13px]">
                    {" "}
                    7404 Executive place, Lanham MD 20706, United States
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MdEmail size={20} />
                  <span className="font-[300] lg:text-[16px] text-[13px]">
                    info@edoubleone.net
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MdPhone size={20} />
                  <span className="font-[300] lg:text-[16px] text-[13px]">
                    +1 (202) 971-0392
                  </span>
                </div>
              </div>
            </AnimatedItem>

            <div className="flex-col flex md:mt-0 mt-8">
              {/* Signup */}
              <Link href="/contact" className="text-center md:text-right">
                <Button variant="primary">Get In Touch</Button>
              </Link>
              <AnimatedItem index={2} delay={0.15}>
                {/* Social Icons */}
                <div className="flex gap-4 items-center mt-4">
                  <h2 className="text-gray-300 lg:text-sm text-[13px] font-[400] uppercase">
                    Follow Us :
                  </h2>
                  <div className="flex justify-center gap-4">
                    {/* Twitter */}
                    {/* <a
                      href="https://x.com/edoubleoneinc?t=lrNy6KIiT9EGCUUO2fVenw&s=09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-black hover:text-white hover:scale-110 cursor-pointer"
                    >
                      <FaTwitter size={16} />
                    </a> */}

                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/edoubleone_nextaflow?igsh=MXRlZGoyMHp1ZW0yMQ%3D%3D&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-black hover:text-white hover:scale-110 cursor-pointer"
                    >
                      <FaInstagram size={16} />
                    </a>

                    {/* LinkedIn */}
                    <a
                      href="https://www.linkedin.com/company/e-double-one-inc/posts/?feedView=all"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-black hover:text-white hover:scale-110 cursor-pointer"
                    >
                      <FaLinkedin size={16} />
                    </a>
                  </div>
                </div>
              </AnimatedItem>
            </div>
          </div>
          <AnimatedItem index={4} delay={0.25}>
            {/* Divider */}
            <div className=" pt-24 text-center text-[13px] text-[#1a1a1a] font-[200]">
              © 2026 NextaFlow. All rights reserved.
            </div>
          </AnimatedItem>
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            {/* Powered by */}
            <AnimatedItem index={5} delay={0.35}>
              <p className="text-sm font-[300] text-[var(--tertiary)]">
                Powered by:&nbsp;
                <a
                  href="http://edoubleone.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-[#6366f1] font-[500]">
                    Edoubleone.net
                  </span>
                </a>
              </p>
            </AnimatedItem>

            {/* Links */}
            <AnimatedItem index={6} delay={0.45}>
              <div className="flex items-center font-[300] space-x-3 text-sm text-[var(--tertiary)]">
                <a href="/privacy-policy" className="underline text-[13px]">
                  Privacy Policy
                </a>
                <span className="text-[#1a1a1a]">|</span>
                <a href="/terms-of-service" className="underline text-[13px]">
                  Terms of Service
                </a>
                <span className="text-[#1a1a1a]">|</span>
                <a href="/security-policy" className="underline text-[13px]">
                  Security Policy
                </a>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </footer>
    </>
  );
}
