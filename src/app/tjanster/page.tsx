import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Tjänster – Köksrenovering & montering i Stockholm",
  description:
    "Vi erbjuder kompletta köksrenoveringar, montering, platsbyggt snickeri, el, VVS och ytskikt. Läs mer om våra tjänster och begär offert.",
  alternates: { canonical: "/tjanster" },
};

export default function TjansterPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Tjänster" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
              Våra tjänster
            </h1>
            <p className="text-ink/60 text-lg leading-relaxed">
              Från enkel montering till komplex totalrenovering – vi har ett
              erbjudande som passar ditt projekt och din budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/tjanster/${service.slug}`}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-xl text-forest mb-2 group-hover:text-copper transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-ink/60 text-sm leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>
                  <p className="text-copper text-sm font-semibold">
                    {service.priceRange} →
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Koordinerade tjänster */}
          <div className="bg-white rounded-2xl p-8 lg:p-12">
            <h2 className="font-serif text-2xl text-forest mb-2 text-center">
              Vi koordinerar även
            </h2>
            <p className="text-center text-ink/50 text-sm mb-8">
              Utförs av behöriga partners under vår projektledning
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "El & belysning", note: "Behörig elektriker" },
                { label: "VVS & anslutning", note: "Behörig rörmokare" },
                { label: "Kakel & klinker", note: "Certifierad kaklare" },
                { label: "Golvläggning", note: "Alla golvmaterial" },
                { label: "Målning", note: "Vägg, tak, snickerier" },
                { label: "Rivning", note: "Inkl. bortforsling" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-center p-4 bg-linen rounded-xl"
                >
                  <p className="font-semibold text-forest text-sm">
                    {item.label}
                  </p>
                  <p className="text-ink/40 text-xs mt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
