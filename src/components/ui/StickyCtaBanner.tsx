"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

export default function StickyCtaBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="bg-forest flex items-center justify-between px-4 py-3 gap-3 shadow-lg border-t border-white/10">
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className="flex-1 text-center border border-linen/40 text-linen text-sm font-medium py-2.5 rounded-full hover:bg-linen/10 transition-colors"
        >
          Ring oss
        </a>
        <Link
          href="/kontakt"
          className="flex-1 text-center bg-copper hover:bg-copper-dark text-white text-sm font-semibold py-2.5 rounded-full transition-colors"
        >
          Begär offert
        </Link>
      </div>
    </div>
  );
}
