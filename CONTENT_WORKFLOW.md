# Innehållsarbetsflöde – Knoll och Tott Bygg AB

Guide för att skapa nytt innehåll till webbplatsen.

---

## Nytt referensprojekt

### Steg-för-steg

1. **Samla material:** bilder från projektet (minst en huvudbild + 2–3 galleribilder), noteringar om köksstorlek, fabrikat, budget, tjänster och år.
2. **Öppna** `src/content/projects/index.ts`
3. **Lägg till projektet** i `projects`-arrayen (se mallen nedan)
4. **Ladda upp bilder** till `/public/images/projekt/[slug]/` och uppdatera URL:erna
5. **Bygg och testa:** `npm run dev` och besök `/referensprojekt/[slug]`

### Projektmall

```typescript
{
  slug: "kok-i-lidingo-2025",
  title: "Köksrenovering i Lidingö",
  location: "Lidingö",
  area: "16 kvm",
  year: 2025,
  budget: "180 000–210 000 kr",
  description:
    "En mening som sammanfattar projektet och lockar läsaren att vilja veta mer.",
  challenge:
    "Beskriv den konkreta utmaningen – snedtak, dålig belysning, gamla rör, etc.",
  solution:
    "Hur löste ni det? Specifikt och konkret, inga generiska fraser.",
  result:
    "Vad fick kunden? Mätbara förbättringar om möjligt (mer förvaringsutrymme, etc.).",
  services: ["Köksrenovering", "Platsbyggt snickeri"],
  brand: "Marbodal",
  imageUrl: "/images/projekt/kok-i-lidingo-2025/main.webp",
  imageAlt: "Renoverat kök i Lidingö med Marbodal-skåp och marmorerat kakel",
  gallery: [
    { url: "/images/projekt/kok-i-lidingo-2025/1.webp", alt: "Köksö med bänkbelysning" },
    { url: "/images/projekt/kok-i-lidingo-2025/2.webp", alt: "Överskåp till taket" },
  ],
  featured: true,
},
```

### AI-prompt för projektbeskrivning

Använd denna prompt för att snabbt skapa en utkastsbeskrivning baserat på dina anteckningar:

```
Du är copywriter för Knoll och Tott Bygg AB, ett köksrenoveringsföretag i Stockholm.
Skriv fyra stycken på naturlig, konkret svenska (inga generiska fraser) för ett referensprojekt:
1. description (1 mening, 20–30 ord) – vad var projektet?
2. challenge (2–3 meningar) – vad var utmaningen?
3. solution (2–3 meningar) – vad gjorde ni?
4. result (2–3 meningar) – vad fick kunden?

Projektet: [beskriv kort: plats, typ, fabrikat, storlek, vad som gjordes]
```

---

## Ny guide/artikel

### Steg-för-steg

1. **Välj ämne:** välj ett ämne som potentiella kunder faktiskt söker på
2. **Öppna** `src/content/guides/index.ts`
3. **Lägg till guiden** i `guides`-arrayen
4. **Skriv innehållet** i `content`-fältet (Markdown-syntax)

### Guidemall

```typescript
{
  slug: "valja-bänkskiva-till-koket",
  title: "Så väljer du rätt bänkskiva – material, pris och hållbarhet",
  description:
    "Kvarts, granit, laminat eller massivt trä? Vi går igenom för- och nackdelarna med de vanligaste bänkskivematerialen och vad de kostar.",
  category: "Materialval",
  readingTime: "6 min",
  publishedAt: "2025-04-01",
  updatedAt: "2025-04-01",
  imageUrl: "/images/guider/bänkskiva.webp",
  imageAlt: "Köksbänkskiva i kvartsit med integrerad diskho",
  content: `
## Rubrik 1

Brödtext...

## Rubrik 2

- Punkt
- Punkt

**Fetstil** och *kursiv* stöds.
  `,
},
```

### AI-prompt för guideinnehåll

```
Du är en erfaren köksrenovatör i Stockholm som skriver för husägare.
Skriv en guide på naturlig svenska med rubriker (## och ###), listor och konkreta råd.
Undvik generiska fraser och AI-klichéer.
Ämne: [guidens ämne]
Nyckelord att inkludera: [relevanta sökord]
Målgrupp: husägare i Stockholm som planerar köksrenovering
Längd: 400–600 ord
```

---

## Bildoptimering

Alla bilder ska konverteras till WebP innan uppladdning:

```bash
# Med cwebp (installeras med brew install webp)
cwebp -q 82 input.jpg -o output.webp

# Riktmärken
# Listbilder:  max 200 kB, 800×600 px
# Hero/main:   max 400 kB, 1200×800 px
# Profilbilder: max 100 kB, 400×400 px
```

---

## Uppdatera omdömen

Öppna `src/content/testimonials/index.ts` och lägg till:

```typescript
{
  id: "4",
  name: "Förnamn E.",            // använd aldrig fullt namn
  location: "Täby",
  project: "Köksrenovering 14 kvm",
  rating: 5,
  text: "Kundens exakta ord...",
  date: "2025-03",              // YYYY-MM
},
```

Se alltid till att ha skriftligt godkännande från kunden innan omdömet publiceras.
