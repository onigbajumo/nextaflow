"use client";

import { usePathname } from "next/navigation";
import Footer from "./footer";

export default function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname === "/homepage-v2") return null;
  return <Footer />;
}
