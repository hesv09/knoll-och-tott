// DEMO – ersätt med verkligt innehåll (dessa omdömen är fiktiva exempelomdömen)
import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Anna L.",
    location: "Danderyd",
    project: "Totalrenovering 18 kvm",
    rating: 5,
    text: "Vi var nervösa inför en så stor renovering men Knoll och Tott hanterade allt professionellt. Projektledaren höll oss uppdaterade varje dag och köket blev exakt som vi hoppades. Rekommenderar varmt.",
    date: "2024-10",
  },
  {
    id: "2",
    name: "Marcus P.",
    location: "Östermalm",
    project: "Köksmontering + kakel",
    rating: 5,
    text: "Snabbt, snyggt och till rätt pris. De kom på utsatt dag, jobbade effektivt och lämnade en perfekt städad lägenhet efter sig. Luckorna sitter i exakt lod och bänkskivan fogades felfritt.",
    date: "2024-08",
  },
  {
    id: "3",
    name: "Karin & Bo N.",
    location: "Täby",
    project: "Platsbyggt kök i ek",
    rating: 5,
    text: "Det platsbyggda köket blev en dröm. Snickaren tog sig tid att förstå vad vi ville ha och resultatet är unikt – ett kök som verkligen är skräddarsytt för vårt hem. Vi fick mer än vi betalade för.",
    date: "2024-05",
  },
];
