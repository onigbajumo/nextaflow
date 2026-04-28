"use client";

import { useEffect, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/public/images/Nextaflow.png";

interface PreloaderProps {
  children: ReactNode;
  duration?: number;
}

export default function Preloader({
  children,
  duration = 1500,
}: PreloaderProps) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [pathname, duration]); 

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#04091f] overflow-hidden">
          {/* nextbg.png background */}
          <div className="absolute inset-0 bg-[url('/images/nextbg.png')] bg-cover bg-[50%_75%] bg-no-repeat opacity-90" />
          {/* top radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,240,0.28)_0%,transparent_70%)] pointer-events-none" />
          {/* bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#04091f] via-transparent to-transparent opacity-80" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="animate-fade">
              <Image
                src={logo}
                alt="Nextaflow logo"
                width={200}
                height={200}
                priority
              />
            </div>
            <p className="mt-6 text-sm tracking-widest text-white animate-pulse">
              LOADING
            </p>
          </div>
        </div>
      )}

      {children}
    </>
  );
}
