import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Referensprojekt – Köksrenoveringar i Stockholm",
  description:
    "Se våra genomförda köksrenoveringar i Danderyd, Östermalm, Nacka och Täby. Verkliga projekt med bilder och beskrivningar.",
  alternates: { canonical: "/referensprojekt" },
};

export default function ReferensprojektPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Referensprojekt" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
              Referensprojekt
            </h1>
            <p className="text-ink/60 text-lg leading-relaxed">
              Verkliga kök vi har renoverat och monterat i Stockholmsregionen.
              Varje projekt är unikt – med sina egna utmaningar och lösningar.
            </p>
            <p className="text-xs text-ink/30 mt-3 italic">
              Demoinnehåll – ersätt med verkliga projektfoton och beskrivningar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/referensprojekt/${project.slug}`}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-copper text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {project.brand}
                    </span>
                    <span className="bg-forest text-linen text-xs font-semibold px-3 py-1 rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-ink/40 text-xs font-sans mb-2">
                    <span>{project.location}</span>
                    <span>·</span>
                    <span>{project.area}</span>
                    <span>·</span>
                    <span>{project.budget}</span>
                  </div>
                  <h2 className="font-serif text-xl text-forest mb-2 group-hover:text-copper transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-ink/60 text-sm leading-relaxed line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.services.map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-linen text-ink/60 px-2 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection heading="Vill du se fler projekt?" subtext="Ring oss eller begär offert – vi berättar gärna mer om vad vi kan göra för ditt kök." />
    </>
  );
}
