import Link from "next/link";
import { services } from "@/content/services";

const serviceIcons: Record<string, string> = {
  kitchen: "🍳",
  build: "🔧",
  carpenter: "🪚",
};

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-linen" aria-labelledby="services-heading">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Vad vi gör
          </p>
          <h2
            id="services-heading"
            className="font-serif text-3xl lg:text-4xl text-forest mb-4"
          >
            Allt ditt kök behöver
          </h2>
          <p className="text-ink/60 leading-relaxed">
            Från enkel montering till komplex totalrenovering – vi hanterar hela
            projektet med egna hantverkare och behöriga partners för el och VVS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/tjanster/${service.slug}`}
              className="group bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              aria-label={`Läs mer om ${service.title}`}
            >
              <div className="text-4xl mb-4">{serviceIcons[service.icon]}</div>
              <h3 className="font-serif text-xl text-forest mb-3 group-hover:text-copper transition-colors">
                {service.title}
              </h3>
              <p className="text-ink/60 text-sm leading-relaxed mb-4">
                {service.shortDescription}
              </p>
              <p className="text-copper text-sm font-semibold">
                Pris från {service.priceRange.split("–")[0]} kr →
              </p>
            </Link>
          ))}
        </div>

        {/* Extra tjänster */}
        <div className="mt-12 bg-white rounded-2xl p-8">
          <h3 className="font-serif text-xl text-forest mb-6 text-center">
            Vi koordinerar även
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "El & belysning",
              "VVS & anslutning",
              "Kakel & klinker",
              "Golvläggning",
              "Målning",
              "Rivning",
            ].map((extra) => (
              <div
                key={extra}
                className="text-center py-3 px-2 rounded-xl bg-linen text-ink/70 text-sm font-sans"
              >
                {extra}
              </div>
            ))}
          </div>
          <p className="text-center text-ink/50 text-xs mt-4">
            El och VVS utförs av behöriga yrkesmän via våra fasta partners
          </p>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/tjanster"
            className="text-copper font-semibold hover:text-copper-dark transition-colors text-sm"
          >
            Se alla tjänster →
          </Link>
        </div>
      </div>
    </section>
  );
}
