# Knoll och Tott Bygg AB – Webbplats

Next.js 14-webbplats för Knoll och Tott Bygg AB, köksspecialister i Stockholm.

## Lokal installation

```bash
# Installera beroenden
npm install

# Starta utvecklingsservern
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) i webbläsaren.

## Bygga för produktion

```bash
npm run build
npm start
```

## Miljövariabler

Skapa en `.env.local`-fil i projektets rot:

```env
# E-postleverantör (Resend rekommenderas)
# Utan denna nyckel loggas formulärdata till konsolen
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
```

Se `src/app/kontakt/actions.ts` för hur du aktiverar Resend-utskick.

## Deploy till Vercel via GitHub

1. Skapa ett nytt GitHub-repo och pusha koden:
   ```bash
   git remote add origin https://github.com/DITT-KONTO/knoll-och-tott.git
   git push -u origin main
   ```
2. Gå till [vercel.com](https://vercel.com) → **New Project** → välj ditt repo
3. Lägg till `RESEND_API_KEY` under **Environment Variables**
4. Klicka **Deploy**

Vercel detekterar automatiskt Next.js.

## Lägga till ett nytt referensprojekt

Öppna `src/content/projects/index.ts` och lägg till ett objekt i `projects`-arrayen:

```typescript
{
  slug: "unikt-slug",           // används i URL:en /referensprojekt/unikt-slug
  title: "Köksrenovering i Lidingö",
  location: "Lidingö",
  area: "15 kvm",
  year: 2025,
  budget: "150 000–180 000 kr",
  description: "Kort beskrivning...",
  challenge: "Vad var utmaningen...",
  solution: "Vad vi gjorde...",
  result: "Vad kunden fick...",
  services: ["Köksrenovering", "El & belysning"],
  brand: "Marbodal",
  imageUrl: "https://images.unsplash.com/photo-XXXXXXX?w=1200&q=80",
  imageAlt: "Alt-text för bilden",
  gallery: [{ url: "https://...", alt: "Bildtext" }],
  featured: true,  // true = visas på startsidan
},
```

## Lägga till en ny guide

Öppna `src/content/guides/index.ts` och lägg till ett objekt i `guides`-arrayen:

```typescript
{
  slug: "guide-slug",
  title: "Guidens titel",
  description: "Kort beskrivning",
  category: "Planering",
  readingTime: "6 min",
  publishedAt: "2025-03-01",
  updatedAt: "2025-03-01",
  imageUrl: "https://images.unsplash.com/photo-XXXXXXX?w=1200&q=80",
  imageAlt: "Alt-text",
  content: `
## Rubrik

Brödtext (Markdown-syntax stöds för rubriker, listor och fetstil).
  `,
},
```

## Byta Unsplash-bilder mot riktiga bilder

1. Ladda upp bilden till `/public/images/` eller ett CDN (Cloudinary, etc.)
2. Byt URL i respektive innehållsfil
3. Riktmärke: max ~200 kB för listbilder, ~400 kB för hero

## Projektstruktur

```
src/
├── app/             # Next.js App Router – en mapp per sida
├── components/
│   ├── layout/      # Header, Footer
│   ├── sections/    # Hero, Faq, ProcessSteps, etc.
│   └── ui/          # CtaButton, Breadcrumb, StickyCtaBanner
├── content/         # TypeScript-baserade innehållsfiler
│   ├── projects/    # Referensprojekt
│   ├── services/    # Tjänster
│   ├── guides/      # Guideartiklar
│   ├── testimonials/
│   └── team/
├── lib/             # siteConfig.ts, helpers
└── types/           # Delade TypeScript-typer
```
