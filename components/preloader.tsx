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
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black">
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
      )}

      {children}
    </>
  );
}
