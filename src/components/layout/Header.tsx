"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/siteConfig";

const navLinks = [
  { href: "/tjanster", label: "Tjänster" },
  { href: "/referensprojekt", label: "Referensprojekt" },
  { href: "/rot-avdrag", label: "ROT-avdrag" },
  { href: "/sa-arbetar-vi", label: "Så arbetar vi" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/guider", label: "Guider" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-forest shadow-lg" : "bg-forest/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className="font-serif text-xl lg:text-2xl text-linen tracking-wide hover:text-copper transition-colors"
            aria-label="Knoll och Tott Bygg AB – till startsidan"
          >
            Knoll & Tott
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Huvudnavigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-linen/80 hover:text-linen transition-colors font-sans tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="ml-2 bg-copper hover:bg-copper-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper"
            >
              Få offert
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
            aria-label={isOpen ? "Stäng meny" : "Öppna meny"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            <span className="sr-only">{isOpen ? "Stäng meny" : "Öppna meny"}</span>
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        id="mobile-nav"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-screen" : "max-h-0"}`}
        aria-hidden={!isOpen}
      >
        <nav className="bg-forest-dark border-t border-white/10 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-linen/80 hover:text-linen py-2 font-sans text-base transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            className="block mt-4 bg-copper hover:bg-copper-dark text-white text-center font-semibold px-5 py-3 rounded-full transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {siteConfig.cta}
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="block text-center text-linen/60 text-sm mt-2"
          >
            {siteConfig.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
