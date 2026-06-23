# Platshållare – Byt ut innan lansering

Alla poster nedan måste ersättas med verkliga uppgifter innan webbplatsen publiceras.

## Kritiska – ersätt omedelbart

| Platshållare | Var | Vad som behövs |
|---|---|---|
| `[[ORGANISATIONSNUMMER]]` | `src/lib/siteConfig.ts` | Faktiskt org.nr, t.ex. `556123-4567` |
| `08-[[TELEFON]]` | `src/lib/siteConfig.ts` | Faktiskt telefonnummer |
| `[[GATUADRESS]], [[POSTNUMMER]] Stockholm` | `src/lib/siteConfig.ts` | Faktisk adress |
| `[[INSTAGRAM_URL]]` | `src/lib/siteConfig.ts` | Instagram-profil-URL eller ta bort |
| `[[FACEBOOK_URL]]` | `src/lib/siteConfig.ts` | Facebook-sid-URL eller ta bort |

## Innehåll – ersätt med verkliga data

| Vad | Var | Kommentar |
|---|---|---|
| Demofoton (Unsplash) | Alla innehållsfiler | Byt mot riktiga projektfoton |
| 4 fiktiva referensprojekt | `src/content/projects/index.ts` | Ersätt med verkliga projekt |
| 3 demoomdömen | `src/content/testimonials/index.ts` | Ersätt med riktiga omdömen (med kundens godkännande) |
| 2 fiktiva teammedlemmar | `src/content/team/index.ts` | Ersätt med faktiska medarbetare |
| Teamfoton (Unsplash-porträtt) | `src/content/team/index.ts` | Byt mot riktiga profilfoton |
| Statistik (15+ år, 350+ kök, 98%) | `src/components/sections/TrustBar.tsx` | Byt mot faktisk statistik |
| Grundarhistoria | `src/app/om-oss/page.tsx` | Byt mot faktisk bakgrundstext |

## SEO – verifiera innan lansering

| Vad | Var | Kommentar |
|---|---|---|
| `https://www.knollochtott.se` | `src/lib/siteConfig.ts` | Bekräfta domännamnet |
| `og-image.jpg` | `public/` | Skapa en 1200×630 px OG-bild |
| GeoCoordinates (lat/lng) | `src/app/layout.tsx` | Justera till faktisk adress |

## Juridik – granska innan lansering

| Vad | Var | Kommentar |
|---|---|---|
| Integritetspolicy | `src/app/integritet/page.tsx` | Låt en jurist granska GDPR-texten |
| Org.nr i integritetspolicyn | `src/app/integritet/page.tsx` | Fylls i automatiskt från siteConfig |

## Tekniskt – konfigurera innan lansering

| Vad | Var | Kommentar |
|---|---|---|
| `RESEND_API_KEY` | `.env.local` | Aktivera e-postutskick från kontaktformulär |
| Google Search Console | Extern | Verifiera domänen och skicka in sitemap |
| Vercel Analytics (tillval) | Vercel-dashboard | Slå på om du vill ha trafikkoll |
