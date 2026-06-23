// DEMO – ersätt med verkligt innehåll
import type { TeamMember } from "@/types";

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Erik Knoll",
    role: "Grundare & projektledare",
    description:
      "Erik har 18 års erfarenhet inom köksrenovering och byggledning i Stockholmsregionen. Han grundade Knoll och Tott Bygg för att erbjuda privatpersoner den typ av noggrannhet och transparens han saknade på marknaden. Erik leder varje projekt och är personligen ansvarig för att leveransen håller vad offerten lovar.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    imageAlt: "Erik Knoll, grundare av Knoll och Tott Bygg AB",
  },
  {
    id: "2",
    name: "Sara Tott",
    role: "Inredningsrådgivare & offertansvarig",
    description:
      "Sara har en bakgrund inom inredningsdesign och har specialiserat sig på köksplanering och materialval. Hon hjälper kunderna att hitta rätt fabrikat, finish och layout för just deras hem och budget. Sara gör varje offertbesök och ser till att ingenting missas i kalkyleringen.",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    imageAlt: "Sara Tott, inredningsrådgivare på Knoll och Tott Bygg AB",
  },
];
