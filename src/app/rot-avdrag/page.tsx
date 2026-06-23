import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import RotCalculator from "./RotCalculator";

export const metadata: Metadata = {
  title: "ROT-avdrag vid köksrenovering – kalkylator och regler 2025",
  description:
    "Beräkna ditt ROT-avdrag vid köksrenovering. 30% skattereduktion på arbetskostnaden, max 50 000 kr per person. Vi hanterar allt mot Skatteverket.",
  alternates: { canonical: "/rot-avdrag" },
};

const faqItems = [
  {
    q: "Vad är ROT-avdraget?",
    a: "ROT (Reparation, Ombyggnad, Tillbyggnad) är en skattereduktion på 30 % av arbetskostnaden för renoveringsarbete i din bostad. Du behöver inte ansöka själv – vi hanterar det direkt med Skatteverket.",
  },
  {
    q: "Vad räknas som ROT-berättigat arbete?",
    a: "Montering av kökssk, el- och VVS-arbeten, kakel, golvläggning, målning och rivning räknas. Material, vitvaror och resor ingår inte i avdragsunderlaget.",
  },
  {
    q: "Hur mycket kan jag dra av?",
    a: "30 % av arbetskostnaden, max 50 000 kr per person och år. Bor ni två i hushållet kan ni utnyttja upp till 100 000 kr i ROT-avdrag om ni delar köpet.",
  },
  {
    q: "Måste jag äga bostaden?",
    a: "Ja. ROT-avdraget gäller för dig som äger och bor i bostaden – villa, bostadsrätt eller fritidshus. Hyresgäster och andrahandshyresgäster kan inte utnyttja avdraget.",
  },
  {
    q: "Hur vet jag att det fungerar i praktiken?",
    a: "Vi fakturerar dig nettot (efter avdrag) och ansöker om utbetalning direkt hos Skatteverket. Du ser avdraget i din skattedeklaration och får bekräftelse därifrån.",
  },
];

export default function RotAvdragPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "ROT-avdrag" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
              ROT-avdrag vid köksrenovering
            </h1>
            <p className="text-ink/60 text-lg leading-relaxed">
              Spara 30 % på arbetskostnaden – vi hanterar allt mot Skatteverket
              åt dig.
            </p>
          </div>

          {/* Kalkylator */}
          <div className="bg-white rounded-2xl p-8 mb-12 shadow-sm">
            <h2 className="font-serif text-2xl text-forest mb-2 text-center">
              Beräkna ditt ROT-avdrag
            </h2>
            <p className="text-center text-ink/50 text-sm mb-8">
              Ange den totala arbetskostnaden (exkl. material) så räknar vi ut
              vad du sparar.
            </p>
            <RotCalculator />
          </div>

          {/* Förklaring */}
          <div className="prose-kitchen mb-12">
            <h2>Hur fungerar ROT-avdraget?</h2>
            <p>
              ROT-avdraget innebär att du som husägare eller bostadsrättsinnehavare
              kan dra av 30 % av den totala <strong>arbetskostnaden</strong> för
              renoverings- och ombyggnadsarbeten i din bostad. Materialkostnader,
              vitvaror och resor ingår <em>inte</em> i underlaget.
            </p>
            <p>
              I praktiken fungerar det så att vi fakturerar dig för hela
              arbetskostnaden minus avdraget. Du betalar alltså direkt till oss
              med 70 % av arbetet, och vi ansöker om resterande 30 % direkt från
              Skatteverket.
            </p>

            <h2>Vad räknas som ROT-arbete i köket?</h2>
            <ul>
              <li>Montering av köksskåp, bänkskivor och vitvaror</li>
              <li>El-arbeten (dras av behörig elektriker)</li>
              <li>VVS-arbeten (dras av behörig rörmokare)</li>
              <li>Kakel och klinkerläggning</li>
              <li>Golvläggning</li>
              <li>Målning av väggar och tak</li>
              <li>Rivning av befintligt kök</li>
            </ul>

            <h2>Villkor för att utnyttja avdraget</h2>
            <ul>
              <li>Du måste äga bostaden (villa, bostadsrätt, fritidshus)</li>
              <li>Du måste ha tillräcklig skatt att kvitta mot</li>
              <li>
                Arbetet måste utföras av ett företag med F-skattsedel (vi har det)
              </li>
              <li>
                Fakturan måste betalas under innevarande kalenderår för att räknas
              </li>
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-serif text-2xl text-forest mb-6">
              Vanliga frågor om ROT
            </h2>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6">
                  <h3 className="font-serif text-lg text-forest mb-2">
                    {item.q}
                  </h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        heading="Utnyttja ROT-avdraget på ditt nya kök"
        subtext="Vi hanterar avdraget direkt med Skatteverket. Du betalar bara 70 % av arbetskostnaden."
        variant="copper"
      />
    </>
  );
}
