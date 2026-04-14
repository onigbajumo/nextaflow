import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";
import { AnimatedItem } from "./animatedItem";
export default function RightContact() {
    return (
      <div>
        <div className="border-b border-white/10 pb-10">
          <AnimatedItem index={0} delay={0.05}>
            <h1 className="text-2xl lg:text-4xl font-[400] text-(--tertiary) leading-tight mb-12">
              We Are Always Ready To Help You And Answer Your Questions
            </h1>
          </AnimatedItem>

          <div className="space-y-6 mt-4">
            {/* Call Center */}
            <div className="flex items-start gap-4 ">
              <div className="w-10 h-10 flex items-center justify-center bg-(--primary) rounded-full shrink-0">
                <MdPhone className="text-black" size={22} />
              </div>

              <div>
                <p className="text-xs font-[500] tracking-wide text-gray-300 uppercase mb-1">
                  Call Center
                </p>
                <p className="text-lg font-[200] text-(--tertiary) md:text-md text-sm">
                  +1 (202) 971-0392
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center bg-(--primary) rounded-full shrink-0">
                <MdEmail className="text-black" size={22} />
              </div>

              <div>
                <p className="text-xs font-[500] tracking-wide text-gray-300 uppercase mb-1">
                  Email
                </p>
                <p className="text-lg text-(--tertiary) font-[200] md:text-md text-sm">
                  info@edoubleone.net
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-4 mt-8">
            <div className="w-10 h-10 flex items-center justify-center bg-(--primary) rounded-full shrink-0">
              <MdLocationOn className="text-black" size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-300 font-[500] mb-1">
                Our Location
              </p>
              <p className="text-(--tertiary) md:text-md text-sm font-[200] leading-relaxed">
                7404 Executive place, Lanham MD 20706, United States
              </p>
            </div>
          </div>
        </div>
        {/* Follow Us - with emojis exactly as in PNG */}
        <div className="mt-auto pt-6">
          <div className="flex items-center gap-6">
            <span className="text-sm font-[400] text-gray-300 uppercase">
              Follow Us:
            </span>
            <div className="flex items-center gap-4 text-2xl">
              {/* Twitter */}
              {/* <a
                href="https://x.com/edoubleoneinc?t=lrNy6KIiT9EGCUUO2fVenw&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#6366f1] text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-[#6366f1] hover:text-white hover:scale-110 cursor-pointer"
              >
                <FaTwitter size={16} />
              </a> */}
              {/* Instagram */}
              <a
                href="https://www.instagram.com/edoubleone_nextaflow?igsh=MXRlZGoyMHp1ZW0yMQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#6366f1] text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-[#6366f1] hover:text-white hover:scale-110 cursor-pointer"
              >
                <FaInstagram size={16} />
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/e-double-one-inc/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#6366f1] text-white h-8 w-8 flex items-center justify-center rounded-full border border-transparent transition-all duration-300 hover:bg-[#6366f1] hover:text-white hover:scale-110 cursor-pointer"
              >
                <FaLinkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
}