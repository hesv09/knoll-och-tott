import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { guides } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guider & råd – Köksrenovering i Stockholm",
  description:
    "Praktiska guider om köksrenovering, ROT-avdrag, materialval och planering. Skrivet av erfarna köksmontörer i Stockholm.",
  alternates: { canonical: "/guider" },
};

export default function GuiderPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Guider" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
              Guider & råd
            </h1>
            <p className="text-ink/60 text-lg leading-relaxed">
              Praktiska råd baserade på 15 år av köksrenoveringar i
              Stockholmsregionen. Läs innan du beställer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guider/${guide.slug}`}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-forest text-linen text-xs font-semibold px-3 py-1 rounded-full">
                      {guide.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-ink/40 text-xs font-sans mb-2">
                    <span>{guide.readingTime} läsning</span>
                    <span>·</span>
                    <time dateTime={guide.publishedAt}>
                      {new Date(guide.publishedAt).toLocaleDateString("sv-SE", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h2 className="font-serif text-xl text-forest mb-2 group-hover:text-copper transition-colors">
                    {guide.title}
                  </h2>
                  <p className="text-ink/60 text-sm leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
