import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

interface CtaSectionProps {
  heading?: string;
  subtext?: string;
  variant?: "dark" | "copper";
}

export default function CtaSection({
  heading = "Redo att börja planera ditt drömkök?",
  subtext = "Vi besöker dig kostnadsfritt, mäter och ger dig en detaljerad offert inom 48 timmar.",
  variant = "dark",
}: CtaSectionProps) {
  const bg = variant === "copper" ? "bg-copper" : "bg-forest";
  const btnClass =
    variant === "copper"
      ? "bg-white hover:bg-linen text-copper"
      : "bg-copper hover:bg-copper-dark text-white";
  const secondaryBtnClass =
    variant === "copper"
      ? "border-white/60 hover:border-white text-white"
      : "border-linen/40 hover:border-linen text-linen";

  return (
    <section className={`${bg} section-padding`} aria-labelledby="cta-heading">
      <div className="container-narrow text-center">
        <h2
          id="cta-heading"
          className="font-serif text-3xl lg:text-4xl text-linen mb-4"
        >
          {heading}
        </h2>
        <p className="text-linen/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/kontakt"
            className={`inline-flex items-center justify-center font-semibold text-base px-7 py-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-linen ${btnClass}`}
          >
            {siteConfig.cta}
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className={`inline-flex items-center justify-center border-2 font-semibold text-base px-7 py-4 rounded-full transition-colors ${secondaryBtnClass}`}
          >
            Ring {siteConfig.phone}
          </a>
        </div>
        <p className="mt-4 text-linen/40 text-sm">
          Svar {siteConfig.responseTime}
        </p>
      </div>
    </section>
  );
}
