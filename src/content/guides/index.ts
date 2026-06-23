// DEMO – ersätt med verkligt innehåll
import type { Guide } from "@/types";

export const guides: Guide[] = [
  {
    slug: "planera-koksrenovering",
    title: "Så planerar du din köksrenovering – steg för steg",
    description:
      "En komplett guide till vad du behöver tänka på innan du renoverar köket: budget, tidsplan, materialval och hur du undviker de vanligaste misstagen.",
    category: "Planering",
    readingTime: "8 min",
    publishedAt: "2024-09-10",
    updatedAt: "2025-02-15",
    imageUrl:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    imageAlt: "Köksplanering med ritningar och materialprover",
    content: `
## Steg 1 – Sätt en realistisk budget

Det vanligaste misstaget vid köksrenovering är att underskatta kostnaden. En köksrenovering i Stockholmsregionen kostar typiskt:

- **Enkel montering (IKEA, befintliga installationer kvar):** 40 000–80 000 kr
- **Totalrenovering med nytt el och VVS:** 150 000–300 000 kr
- **Platsbyggt premiumkök:** 300 000–600 000+ kr

Glöm inte att räkna med ROT-avdrag, som ger 30 % skattereduktion på arbetskostnaden (max 50 000 kr per person och år).

## Steg 2 – Välj rätt fabrikat för ditt behov

Fabrikaten skiljer sig i kvalitet, pris och leveranstid:

- **IKEA:** Prisvänligt, brett urval, lång leveranstid men god tillgänglighet på reservdelar.
- **Marbodal / Ballingslöv:** Mellanklass med hög kvalitet, tillverkat i Sverige.
- **Nordiska Kök:** Premiumsegmentet, kortare leveranstid men högre pris.

## Steg 3 – Planera tidslinjen

En typisk totalrenovering tar 4–8 veckor inklusive leveranstider:

1. **Offertbesök och planering:** 1–2 veckor
2. **Beställning och leverans:** 4–12 veckor (beroende på fabrikat)
3. **Rivning och förberedelse:** 3–5 dagar
4. **El och VVS:** 2–4 dagar
5. **Montering och finish:** 1–2 veckor

## Steg 4 – Ta reda på vad du behöver ha tillstånd för

Flyttar du väggar eller ändrar ventilationen kan du behöva en bygganmälan hos kommunen. Rör du el eller vatten måste det utföras av behöriga hantverkare. Vi hjälper dig reda ut vad som gäller för ditt projekt.

## Steg 5 – Anlita rätt hantverkare

Be alltid om minst tre offerter. Kontrollera att hantverkaren:

- Har F-skattsedel
- Utfärdar skriftlig offert med tydlig betalningsplan
- Har relevant erfarenhet och kan visa referensprojekt

Välj inte alltid den billigaste – se till att du förstår vad som ingår i offerten.
    `,
  },
  {
    slug: "rot-avdrag-kok",
    title: "ROT-avdrag vid köksrenovering – vad gäller 2025?",
    description:
      "Allt du behöver veta om ROT-avdraget: hur det fungerar, vad som räknas som arbete, hur du ansöker och hur mycket du faktiskt kan spara.",
    category: "Ekonomi",
    readingTime: "5 min",
    publishedAt: "2024-11-20",
    updatedAt: "2025-01-10",
    imageUrl:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=80",
    imageAlt: "Räknemaskin och byggritning – ROT-avdrag vid köksrenovering",
    content: `
## Vad är ROT-avdraget?

ROT-avdraget (Reparation, Ombyggnad, Tillbyggnad) är en skattereduktion som ger dig tillbaka 30 % av arbetskostnaden vid renovering av din bostad. Materialkostnader och resor ingår inte.

## Hur mycket kan du spara?

- **Avdraget:** 30 % av arbetskostnaden
- **Tak per person och år:** 50 000 kr i skattereduktion
- **Maximal arbetskostnad för fullt avdrag:** ~167 000 kr

Bor du med en partner räknas ni var för sig – ett hushåll kan alltså utnyttja upp till 100 000 kr i ROT-avdrag under ett kalenderår.

## Vad räknas som ROT-arbete i köket?

**ROT-berättigat:**
- Montering av köksskåp och bänkskivor
- El- och VVS-arbeten i anslutning till renoveringen
- Golvläggning och kakelarbeten
- Målning av väggar och tak
- Rivning av befintligt kök

**Ingår INTE:**
- Material (köksskåp, bänkskivor, kakel, vitvaror)
- Projektering och ritningar
- Transporter

## Hur fungerar det i praktiken?

Du behöver inte göra något i förväg. Hantverkaren fakturerar dig för hela summan minus ROT-avdraget. Hantverkaren ansöker sedan hos Skatteverket om utbetalning av avdraget direkt.

**Exempel:**
- Total arbetskostnad: 100 000 kr
- ROT-avdrag (30 %): 30 000 kr
- Du betalar: 70 000 kr

## Viktiga villkor

1. Du måste äga bostaden (villa, bostadsrätt, fritidshus)
2. Du måste ha tillräcklig skatt att kvitta mot
3. Arbetet måste utföras av ett företag med F-skattsedel
4. Fakturan måste betalas under innevarande år för att räknas
    `,
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
