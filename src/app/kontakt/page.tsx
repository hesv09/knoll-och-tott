import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Kontakta oss – Begär kostnadsfri offert",
  description:
    "Begär kostnadsfri offert på din köksrenovering. Vi svarar inom 24 timmar på vardagar. Verksamma i Danderyd, Täby, Lidingö, Nacka, Östermalm och Södermalm.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Kontakt" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-12 lg:gap-16">
            {/* Formulär */}
            <div>
              <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-3">
                Begär kostnadsfri offert
              </h1>
              <p className="text-ink/60 text-lg leading-relaxed mb-8">
                Fyll i formuläret så återkommer vi {siteConfig.responseTime} med
                en detaljerad offert. Inget bindande, inga förpliktelser.
              </p>
              <ContactForm />
            </div>

            {/* Kontaktinfo */}
            <aside className="space-y-6">
              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-serif text-xl text-forest mb-4">
                  Direktkontakt
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-ink/40 uppercase tracking-wide font-sans mb-1">
                      Telefon
                    </p>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="font-semibold text-forest hover:text-copper transition-colors text-lg"
                    >
                      {siteConfig.phone}
                    </a>
                    <p className="text-xs text-ink/40 mt-1">
                      Mån–fre 07:00–17:00
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ink/40 uppercase tracking-wide font-sans mb-1">
                      E-post
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-forest hover:text-copper transition-colors break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-ink/40 uppercase tracking-wide font-sans mb-1">
                      Återkoppling
                    </p>
                    <p className="text-ink/70 text-sm">
                      Svar {siteConfig.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-serif text-xl text-forest mb-4">
                  Verksamhetsområde
                </h2>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 bg-linen text-forest text-sm px-3 py-1.5 rounded-full"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-copper" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-forest rounded-2xl p-6">
                <h2 className="font-serif text-xl text-linen mb-3">
                  ROT-avdrag
                </h2>
                <p className="text-linen/60 text-sm leading-relaxed">
                  Spara 30 % på arbetskostnaden. Vi hanterar ansökan direkt med
                  Skatteverket – du betalar bara 70 % av arbetet.
                </p>
                <a
                  href="/rot-avdrag"
                  className="inline-block mt-4 text-copper text-sm font-semibold hover:text-copper-light transition-colors"
                >
                  Beräkna din besparing →
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-serif text-xl text-forest mb-3">
                  Fabrikat vi monterar
                </h2>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.brands.map((brand) => (
                    <span
                      key={brand}
                      className="text-sm text-ink/60 bg-linen px-3 py-1.5 rounded-full"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
