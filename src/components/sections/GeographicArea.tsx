import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function GeographicArea() {
  return (
    <section
      className="section-padding bg-linen-dark"
      aria-labelledby="area-heading"
    >
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Var vi jobbar
          </p>
          <h2
            id="area-heading"
            className="font-serif text-3xl lg:text-4xl text-forest mb-4"
          >
            Verksamma i Stockholm med omnejd
          </h2>
          <p className="text-ink/60 leading-relaxed">
            Vi utför köksrenoveringar och montage i hela Storstockholm. Här är
            de områden vi arbetar i mest frekvent – men hör av dig om du bor
            utanför listan.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {siteConfig.areas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-1.5 bg-white border border-linen-dark text-forest font-sans font-medium text-sm px-4 py-2 rounded-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-copper inline-block" />
              {area}
            </span>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center bg-copper hover:bg-copper-dark text-white font-semibold px-7 py-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper"
          >
            {siteConfig.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
