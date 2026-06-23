// DEMO – ersätt med verkligt innehåll
import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "kok-i-danderyd",
    title: "Kök i Danderyd",
    location: "Danderyd",
    area: "18 kvm",
    year: 2024,
    budget: "220 000–250 000 kr",
    description:
      "Totalrenovering av ett villaköket i Danderyd. Kunden ville ha ett ljust, tidlöst kök med rikligt med förvaring och en stor köksö som fungerar som samlingspunkt för familjen.",
    challenge:
      "Det befintliga köket var från 90-talet med låga skåp och dålig belysning. Planlösningen delade köket från matsalen med en bärande vägg som begränsade öppenheten.",
    solution:
      "Vi samarbetade med en konstruktör för att säkra den bärande väggen med en stålbalk, vilket möjliggjorde en öppen planlösning. Marbodal-skåpen i Soft White kombinerades med bänkskiva i Carrara-inspirerad kvartsit.",
    result:
      "Kunden fick ett modernt, öppet kök med köksö och 40% mer förvaringsyta. Platsbyggda hyllor vid fönstret ger karaktär och praktisk förvaring av kryddor och kokböcker.",
    services: [
      "Köksrenovering",
      "Platsbyggt snickeri",
      "El & belysning",
      "VVS & anslutning",
    ],
    brand: "Marbodal",
    imageUrl:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    imageAlt: "Renoverat kök i Danderyd med köksö och Marbodal-skåp",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        alt: "Köksö med bänkbelysning",
      },
      {
        url: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
        alt: "Platsbyggda hyllor vid köksfönstret",
      },
      {
        url: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
        alt: "Bänkskiva i Carrara-kvartsit",
      },
    ],
    featured: true,
  },
  {
    slug: "koksrenovering-pa-ostermalm",
    title: "Köksrenovering på Östermalm",
    location: "Östermalm",
    area: "14 kvm",
    year: 2024,
    budget: "280 000–310 000 kr",
    description:
      "Lyxig renovering av ett sekelskifteskök på Östermalm. Kunden ville bevara fastighetens karaktär men samtidigt modernisera funktionen fullt ut.",
    challenge:
      "Köket hade bevarandevärda detaljer – original fiskbensparkett och höga fönster – som vi var tvungna att arbeta runt. Stammar för vatten och avlopp löpte i omoderna rör från 1960-talet.",
    solution:
      "Ballingslöv Classic i Antique White valdes för att harmoniera med fastighetens stil. Vi bytte samtliga rör, installerade diskmaskin och spis med gemensam avluftning och lade nytt kakel i handgjord mönsterläggning.",
    result:
      "Ett kök som respekterar fastighetens historia men fungerar som ett modernt hem. Kunden har fått en fläkthuv i mässing, marmorerad bänkskiva och diskret integrerade vitvaror.",
    services: ["Köksrenovering", "El & belysning", "VVS & anslutning", "Kakel"],
    brand: "Ballingslöv",
    imageUrl:
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1200&q=80",
    imageAlt: "Sekelskifteskök på Östermalm med Ballingslöv Classic-skåp",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
        alt: "Fläkthuv i mässing ovanför spis",
      },
      {
        url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        alt: "Marmorerad bänkskiva",
      },
      {
        url: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
        alt: "Handgjord kakelläggning",
      },
    ],
    featured: true,
  },
  {
    slug: "ikea-kok-i-nacka",
    title: "IKEA-kök i Nacka",
    location: "Nacka",
    area: "12 kvm",
    year: 2023,
    budget: "95 000–115 000 kr",
    description:
      "Smart IKEA-montering med platsbyggda tillägg som lyfter standardköket till nästa nivå. Familjen ville ha ett funktionellt kök med hög kapacitet utan att spräcka budgeten.",
    challenge:
      "Köket hade en L-form med en besvärlig kolonn som tog upp utrymme. IKEA:s standardsortiment räckte inte hela vägen till taket, vilket lämnade 40 cm outnyttjat.",
    solution:
      "Vi monterade IKEA Axstad-kök och byggde platsanpassade skåp ovanpå till taket för maximalt förvaringsutrymme. Kolonnen kläddes in med matchande luckor och fick funktion som skafferi.",
    result:
      "Kunden fick ett välorganiserat kök med skafferi, heltäckande överskåp och en bänkskiva i laminat med ekdekorfog som ger en dyrare känsla till lägre pris.",
    services: ["Köksmontering", "Platsbyggt snickeri", "El & belysning"],
    brand: "IKEA",
    imageUrl:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=80",
    imageAlt: "IKEA-kök i Nacka med platsbyggt skafferi",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
        alt: "L-format kök med skafferikolumn",
      },
      {
        url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        alt: "Överskåp till taket",
      },
    ],
    featured: true,
  },
  {
    slug: "platsbyggt-kok-i-taby",
    title: "Platsbyggt kök i Täby",
    location: "Täby",
    area: "22 kvm",
    year: 2023,
    budget: "350 000–400 000 kr",
    description:
      "Helt platsbyggt kök i en nybyggd villa i Täby. Kunden ville ha ett unikt kök som inte gick att köpa i en butik – skräddarsytt till varje centimeter.",
    challenge:
      "Köket hade ett oregelbundet rum med snedtak på en sida och ett centralt placerat pelare. Standardlösningar fungerade inte alls.",
    solution:
      "Vår snickare ritade och byggde samtliga skåp på plats i massiv ek och lackat MDF. Pelaren integrerades i en snygg vinbar med glasdörrar och intern belysning.",
    result:
      "Ett genuint platsbyggt kök som är fullständigt anpassat till rummet. Kunden fick köksö med integrerad diskho, dold dragkammare och matchande garderob i angränsande hall.",
    services: ["Platsbyggt snickeri", "El & belysning", "VVS & anslutning"],
    brand: "Platsbyggt",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    imageAlt: "Platsbyggt kök i ek och lackat MDF i Täby",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        alt: "Platsbyggd köksö i massiv ek",
      },
      {
        url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        alt: "Integrerad vinbar med glasdörrar",
      },
      {
        url: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
        alt: "Heltäckande skåpluckor i lackat MDF",
      },
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
