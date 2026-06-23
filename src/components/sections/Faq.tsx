"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Vad kostar en köksrenovering i Stockholm?",
    answer:
      "Det varierar kraftigt beroende på storlek, fabrikat och om el och VVS behöver bytas. En enkel montering av ett IKEA-kök med befintliga installationer kvar kostar typiskt 40 000–80 000 kr. En komplett totalrenovering landar på 150 000–300 000 kr. Platsbyggda lösningar börjar på 200 000 kr och uppåt. Begär en kostnadsfri offert så ger vi dig ett exakt pris för ditt specifika projekt.",
  },
  {
    question: "Hur lång tid tar en köksrenovering?",
    answer:
      "En enkel köksmontering tar 3–5 dagar. En totalrenovering med nytt el, VVS och kakel tar 3–6 veckor. Till detta kommer leveranstid för köksluckorna – räkna med 4–12 veckor beroende på fabrikat. Vi går igenom en realistisk tidsplan vid offertbesöket.",
  },
  {
    question: "Kan jag bo kvar hemma under renoveringen?",
    answer:
      "Ja, i de flesta fall. De mest störande momenten (rivning, borrning) är kortvariga. Köket är ur funktion 2–4 veckor, men vi ser till att du har tillgång till vatten i badrum eller tvättstuga. Vi diskuterar en lösning som fungerar för er familj.",
  },
  {
    question: "Hur fungerar ROT-avdraget?",
    answer:
      "ROT-avdraget ger dig 30 % skattereduktion på arbetskostnaden vid renovering av din bostad, upp till 50 000 kr per person och år. Vi hanterar ROT-ansökan direkt med Skatteverket – du betalar bara 70 % av fakturerat arbete. Material, vitvaror och liknande ingår inte i avdraget.",
  },
  {
    question: "Vilka fabrikat jobbar ni med?",
    answer:
      "Vi monterar kök från IKEA, Marbodal, Ballingslöv, Epoq och Nordiska Kök. Vi är vana vid alla systemens monteringsprinciper och vet var fallgroparna finns. Vi kan även montera kök från andra fabrikat – hör av dig.",
  },
  {
    question: "Tar ni hand om rivningen och bortforslingen?",
    answer:
      "Ja. Rivning av det gamla köket och bortforsling av allt material ingår alltid i vår offert för totalrenovering. Du slipper tänka på sopcontainer eller körning till återvinning.",
  },
  {
    question: "Vad händer om något går fel under projektet?",
    answer:
      "Vi är fullt försäkrade och har gedigen erfarenhet av att lösa oväntade problem – gamla rör, gömda kablar, snediga väggar. Om något tillkommer informerar vi dig omedelbart och agerar ingenting utan din godkännande. Slutpriset avviker aldrig från offerten utan din vetskap.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Vanliga frågor
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl lg:text-4xl text-forest"
          >
            Frågor & svar
          </h2>
        </div>

        <dl className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-linen-dark rounded-xl overflow-hidden"
            >
              <dt>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-linen transition-colors focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-copper"
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="font-serif text-base text-forest pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full border border-copper text-copper flex items-center justify-center text-sm transition-transform duration-200 ${
                      open === i ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    ↓
                  </span>
                </button>
              </dt>
              <dd
                id={`faq-answer-${i}`}
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-5 pb-5 text-ink/60 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
