// DEMO – ersätt med verkligt innehåll
import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "koksrenovering",
    title: "Komplett köksrenovering",
    shortDescription:
      "Vi tar hand om allt – från rivning till inflyttning. En kontaktpunkt för hela projektet.",
    description:
      "En köksrenovering är ett av de bästa investeringarna du kan göra i ditt hem. Vi hanterar hela processen: rivning av befintligt kök, eventuell ombyggnad av väggar, ny el och belysning, rördragning, köksmontering, kakel, golv och slutmålning. Du har en projektledare att ringa under hela projektet.",
    features: [
      "Rivning och bortforsling av gammalt kök",
      "Ombyggnad av väggar och öppningar",
      "Ny el och belysning via behörig elektriker",
      "VVS – rör, diskho och anslutningar via behörig rörmokare",
      "Montering av skåp, luckor och bänkskivor",
      "Kakel, klinker och golvläggning",
      "Slutmålning och finish",
      "Städning och slutbesiktning",
    ],
    process: [
      "Offertbesök och kostnadsfri mätning",
      "Ritning och materialval",
      "Beställning och leveranskoordinering",
      "Rivning och förberedelse",
      "Installation – el, VVS, snickeri",
      "Slutbehandling och besiktning",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    imageAlt: "Komplett köksrenovering utförd av Knoll och Tott Bygg",
    icon: "kitchen",
    priceRange: "80 000 – 400 000+ kr",
    faq: [
      {
        question: "Hur lång tid tar en köksrenovering?",
        answer:
          "En typisk totalrenovering tar 3–6 veckor beroende på kökets storlek, om väggar ska flyttas och om el och VVS behöver bytas. Vid en enklare montering (befintliga installationer kvar) kan det gå på 1–2 veckor.",
      },
      {
        question: "Kan jag bo kvar hemma under renoveringen?",
        answer:
          "Ja, i de flesta fall. De mest störande momenten (rivning, borrning) är kortvariga. Kök brukar vara ur funktion 2–4 veckor, men vi ser till att du har tillgång till vatten på annat ställe i lägenheten.",
      },
      {
        question: "Vad ingår inte i er offert?",
        answer:
          "Vi specificerar alltid tydligt vad som ingår. Det som typiskt beställs separat är köksluckor/skåp, vitvaror och bänkskivor (vi hjälper gärna till med materialvalet och kontakt med leverantör).",
      },
      {
        question: "Vilka fabrikat jobbar ni med?",
        answer:
          "Vi monterar kök från IKEA, Marbodal, Ballingslöv, Epoq och Nordiska Kök. Vi kan även jobba med andra fabrikat – hör av dig om du har något specifikt i åtanke.",
      },
    ],
  },
  {
    slug: "koksmontering",
    title: "Köksmontering",
    shortDescription:
      "Professionell montering av ditt nya kök – precist, snyggt och på utsatt tid.",
    description:
      "Du har köpt ditt kök – vi monterar det. Professionell köksmontering handlar om mer än att skruva fast skåp: vi ser till att väggarna är raka, att skåpen sitter i lod, att luckorna justeras perfekt och att bänkskivan fogas tätt. Vi hanterar leveransmottagning, demontering av gamla skåp vid behov och kan samordna el- och VVS-anslutning via våra partners.",
    features: [
      "Montering av bas- och överskåp",
      "Justering av luckor och lådor",
      "Montering av bänkskivor och socklar",
      "Anslutning av diskho och blandare",
      "Anslutning av spis och fläkt",
      "Koordinering med elektriker och rörmokare",
      "Slutstädning",
    ],
    process: [
      "Kostnadsfri besiktning och mätning",
      "Offert och tidsbokning",
      "Leveransmottagning och granskning",
      "Demontering av gammalt (om aktuellt)",
      "Montering och anslutning",
      "Justering och slutbesiktning",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=80",
    imageAlt: "Köksmontering av IKEA-kök utförd av Knoll och Tott Bygg",
    icon: "build",
    priceRange: "15 000 – 60 000 kr",
    faq: [
      {
        question: "Kan ni ta hand om leveransen av mitt kök?",
        answer:
          "Vi kan ta emot och granska leveransen mot följesedeln. Vi rapporterar skador direkt till dig så du kan reklamera hos leverantören i tid.",
      },
      {
        question: "Monterar ni kök från alla fabrikat?",
        answer:
          "Ja. Vi är vana vid IKEA, Marbodal, Ballingslöv, Epoq och Nordiska Kök, men monterar gärna andra fabrikat också.",
      },
      {
        question: "Ingår VVS och el i montaget?",
        answer:
          "Enkel anslutning (diskho, blandare, fläkt) ingår i montaget. För om- eller nydragning av rör och el samarbetar vi med behöriga partners – detta offerteras separat.",
      },
    ],
  },
  {
    slug: "platsbyggt-snickeri",
    title: "Platsbyggt snickeri",
    shortDescription:
      "Skräddarsydda kökslösningar byggda på plats för rum som standarder inte passar.",
    description:
      "Ibland räcker inte fabrikatens standardmått. Snedtak, pelare, oregelbundna väggar eller en alldeles speciell vision kräver platsbyggt snickeri. Vi ritar, tillverkar och monterar allt på plats – från enskilda kolumner och hyllor till helplatsbyggda kök i massivt trä eller lackerat MDF.",
    features: [
      "Kostnadsfri mätning och ritning",
      "Material i massivt trä, MDF eller kombination",
      "Platsanpassade mått – inga standardkompromisser",
      "Integrering av vitvaror och teknik",
      "Ytbehandling: lack, oljning, betsning",
      "Matchande snickerier i hall och vardagsrum vid behov",
    ],
    process: [
      "Möte och design",
      "Ritning och materialval",
      "Tillverkning (oftast 3–6 veckor)",
      "Montering på plats",
      "Ytbehandling och finish",
      "Slutbesiktning",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    imageAlt: "Platsbyggt kök i massiv ek byggt av Knoll och Tott Bygg",
    icon: "carpenter",
    priceRange: "200 000 – 600 000+ kr",
    faq: [
      {
        question: "Hur lång tid tar ett platsbyggt kök?",
        answer:
          "Räkna med 2–4 veckor för design och materialval, 4–8 veckor för tillverkning och 1–3 veckor för montering. Ledtid varierar med projektets komplexitet.",
      },
      {
        question: "Vilket material rekommenderar ni?",
        answer:
          "Det beror på stilen. Massiv ek och ask ger ett varmt, tidlöst resultat. Lackerat MDF ger en slät, modern yta till lägre kostnad. Vi blandar ofta materialen för bästa resultat.",
      },
      {
        question: "Kan ni matcha snickerier i andra delar av hemmet?",
        answer:
          "Ja, det är en fördel med platsbyggt. Vi kan bygga matchande garderober, bokhyllor eller hallmöbel i exakt samma material och utförande.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
