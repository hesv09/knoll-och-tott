// DEMO – ersätt med verkligt innehåll
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { team } from "@/content/team";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Om oss – Knoll och Tott Bygg AB",
  description:
    "Lär känna teamet bakom Knoll och Tott Bygg AB – köksspecialister i Stockholm sedan 2010. Vi kombinerar hantverksskicklighet med personlig service.",
  alternates: { canonical: "/om-oss" },
};

export default function OmOssPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Om oss" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-wide">
          {/* Rubrik */}
          <div className="max-w-3xl mb-16">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-6">
              Vi har renoverat kök i Stockholm sedan 2010
            </h1>
            <p className="text-ink/70 text-lg leading-relaxed mb-4">
              Knoll och Tott Bygg AB grundades av Erik Knoll och Sara Tott med
              en gemensam frustration: det var för svårt att hitta en
              köksrenovatör som verkligen höll sina löften, kommunicerade tydligt
              och levererade arbete du kunde vara stolt över.
            </p>
            <p className="text-ink/70 leading-relaxed mb-4">
              Vi byggde företaget på ett enkelt löfte: transparens och noggrannhet
              i varje led. Du vet vad du betalar för. Du vet när vi är klara. Och
              du vet att vi finns kvar om något behöver justeras.
            </p>
            <p className="text-ink/70 leading-relaxed">
              I dag har vi över 350 renoverade och monterade kök bakom oss – i
              villor, lägenheter och bostadsrätter i Danderyd, Täby, Lidingö,
              Nacka, Östermalm och Södermalm.
            </p>
          </div>

          {/* Teamet */}
          <div className="mb-16">
            <h2 className="font-serif text-3xl text-forest mb-3">
              Teamet
            </h2>
            <p className="text-xs text-ink/30 italic mb-8">
              Demoinnehåll – ersätt med riktiga teammedlemmar
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl overflow-hidden flex flex-col sm:flex-row gap-0"
                >
                  <div className="relative h-48 sm:h-auto sm:w-40 shrink-0">
                    <Image
                      src={member.imageUrl}
                      alt={member.imageAlt}
                      fill
                      className="object-cover"
                      sizes="160px"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-forest mb-1">
                      {member.name}
                    </h3>
                    <p className="text-copper text-sm font-semibold mb-3">
                      {member.role}
                    </p>
                    <p className="text-ink/60 text-sm leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Värderingar */}
          <div className="bg-white rounded-2xl p-8 lg:p-12">
            <h2 className="font-serif text-3xl text-forest mb-8">
              Det vi tror på
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Hantverket är det viktigaste",
                  text: "Inget projekt är mer värt än kvaliteten på utförandet. Vi väljer hellre att ta lite längre tid än att skynda igenom ett moment som syns i tio år.",
                },
                {
                  title: "Ärlighet lönar sig",
                  text: "Om vi ser att ett projekt kommer att bli dyrare berättar vi det i förväg, inte i efterhand. Överraskningar på fakturan är oacceptabla.",
                },
                {
                  title: "En kontakt – en ansvarig",
                  text: "Du ska inte behöva hålla reda på tre hantverkare. Din projektledare koordinerar allt och är den du ringer om något behöver lösas.",
                },
                {
                  title: "Stockholm är vårt hem",
                  text: "Vi jobbar lokalt och känner de olika bostadstyperna väl – sekelskiftesbostäder på Östermalm, 60-talsvillor i Täby, nyproduktion i Nacka.",
                },
                {
                  title: "ROT är en rättighet",
                  text: "Vi hanterar alltid ROT-ansökan åt dig och fakturerar netto. Det är din rättighet och vi ser till att du utnyttjar den.",
                },
                {
                  title: "Städat är klart",
                  text: "Vi lämnar aldrig ett projekt med byggdamm på bänkskivan. Slutstädning ingår alltid.",
                },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-copper pl-4">
                  <h3 className="font-serif text-lg text-forest mb-2">
                    {item.title}
                  </h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kontaktinfo */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/kontakt"
              className="flex-1 text-center bg-copper hover:bg-copper-dark text-white font-semibold py-4 rounded-full transition-colors"
            >
              {siteConfig.cta}
            </Link>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex-1 text-center border-2 border-forest text-forest hover:bg-forest hover:text-linen font-semibold py-4 rounded-full transition-colors"
            >
              Ring {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
