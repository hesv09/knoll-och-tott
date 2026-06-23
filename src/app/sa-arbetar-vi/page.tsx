import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Så arbetar vi – Vår process för köksrenovering",
  description:
    "Lär dig hur vi hanterar hela din köksrenovering steg för steg – från offertbesök till slutbesiktning. Transparens och tydlighet i varje fas.",
  alternates: { canonical: "/sa-arbetar-vi" },
};

const phases = [
  {
    phase: "Fas 1",
    title: "Offertbesök",
    duration: "1–2 timmar",
    description:
      "Vi besöker dig hemma, mäter köket och diskuterar dina önskemål. Vi lyssnar mer än vi pratar – vad är viktigast för er, vad är budgeten, och vad händer egentligen med köket om tio år?",
    deliverables: [
      "Kostnadsfri besiktning",
      "Preliminär tidsplan",
      "Detaljerad offert inom 48 timmar",
    ],
    icon: "📋",
  },
  {
    phase: "Fas 2",
    title: "Planering & materialval",
    duration: "1–4 veckor",
    description:
      "Vi hjälper dig välja fabrikat, luckor, bänkskivor, kakel och detaljer. Vill du ha hjälp att rita köket använder vi 3D-planering. Vi samordnar beställningar och koordinerar leveranstider med montagestart.",
    deliverables: [
      "Materialspecifikation",
      "3D-skiss (tillval)",
      "Detaljerad montageplan",
      "Beställning och orderbekräftelse",
    ],
    icon: "📐",
  },
  {
    phase: "Fas 3",
    title: "Förberedelse",
    duration: "1–3 dagar",
    description:
      "Vi skyddar golv och möbler, river det gamla köket och bortforslar allt material. Väggar och tak lagas inför nästa fas. Du har en ren, förberedd yta när vi är klara.",
    deliverables: [
      "Rivning av gammalt kök",
      "Lagning av väggar och tak",
      "Bortforsling av rivningsmaterial",
    ],
    icon: "🔨",
  },
  {
    phase: "Fas 4",
    title: "Installation",
    duration: "1–3 veckor",
    description:
      "El och VVS utförs av behöriga partners under vår projektledning. Sedan monterar vi skåp, bänkskivor, kakel och golvmaterial. Luckor och lådor justeras millimeterprecist.",
    deliverables: [
      "El och belysning (behörig elektriker)",
      "VVS och anslutningar (behörig rörmokare)",
      "Montering av köksskåp och bänkskivor",
      "Kakel, klinker och golvläggning",
    ],
    icon: "⚙️",
  },
  {
    phase: "Fas 5",
    title: "Slutbesiktning",
    duration: "1–2 timmar",
    description:
      "Vi gör en gemensam genomgång. Du kontrollerar allt – luckor, lådor, anslutningar, täthet. Vi noterar eventuella justeringspunkter och åtgärdar dem innan vi avslutar projektet.",
    deliverables: [
      "Gemensam slutbesiktning",
      "Justeringar utan extra kostnad",
      "Dokumentation av utfört arbete",
      "ROT-underlag till Skatteverket",
    ],
    icon: "✅",
  },
];

export default function SaArberarViPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Så arbetar vi" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
              Så arbetar vi
            </h1>
            <p className="text-ink/60 text-lg leading-relaxed">
              Vår process är byggd på 15 års erfarenhet och hundratals genomförda
              köksrenoveringar. Du vet alltid vad som händer härnäst.
            </p>
          </div>

          <div className="space-y-6">
            {phases.map((phase) => (
              <div
                key={phase.phase}
                className="bg-white rounded-2xl p-6 lg:p-8 grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-10"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{phase.icon}</span>
                    <div>
                      <p className="text-copper text-xs font-semibold uppercase tracking-widest">
                        {phase.phase}
                      </p>
                      <h2 className="font-serif text-xl text-forest">
                        {phase.title}
                      </h2>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-linen rounded-full px-3 py-1">
                    <span className="text-ink/40 text-xs">Tidsåtgång:</span>
                    <span className="text-ink/70 text-xs font-semibold">
                      {phase.duration}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-ink/70 leading-relaxed mb-4">
                    {phase.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {phase.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-sm text-ink/70"
                      >
                        <span className="mt-0.5 text-copper">✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-forest rounded-2xl p-8 text-center">
            <h2 className="font-serif text-2xl text-linen mb-3">
              Redo att börja?
            </h2>
            <p className="text-linen/60 mb-6">
              Steg 1 kostar ingenting. Vi besöker dig, mäter och ger dig en
              offert utan förpliktelser.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center bg-copper hover:bg-copper-dark text-white font-semibold px-7 py-4 rounded-full transition-colors"
            >
              {siteConfig.cta}
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
