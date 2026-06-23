import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  return (
    <section
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      aria-label="Introduktion"
    >
      {/* Bakgrundsbild */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=85"
          alt="Modernt renoverat kök i Stockholm – ljusa skåp, marmorbänkskiva och köksö"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/70 to-forest/30" />
      </div>

      {/* Innehåll */}
      <div className="relative container-wide py-20 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-4">
            Köksspecialister i Stockholm
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-linen leading-tight mb-6">
            Köket du drömt om –{" "}
            <span className="text-copper">levererat i tid</span>
          </h1>
          <p className="text-linen/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
            Vi hanterar hela din köksrenovering – från rivning till inflyttning.
            En projektledare, ett ansvar, ett resultat du är nöjd med.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center bg-copper hover:bg-copper-dark text-white font-semibold text-base px-7 py-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper"
            >
              {siteConfig.cta}
            </Link>
            <Link
              href="/referensprojekt"
              className="inline-flex items-center justify-center border-2 border-linen/60 hover:border-linen text-linen font-semibold text-base px-7 py-4 rounded-full transition-colors"
            >
              Se våra projekt
            </Link>
          </div>

          <p className="mt-4 text-linen/50 text-sm">
            Svar {siteConfig.responseTime}
          </p>
        </div>
      </div>

      {/* Scroll-indikator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-linen/40">
        <span className="text-xs font-sans tracking-widest uppercase">Scrolla</span>
        <div className="w-0.5 h-8 bg-linen/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-copper animate-[slideDown_1.5s_ease-in-out_infinite]" style={{ height: "50%" }} />
        </div>
      </div>
    </section>
  );
}
