import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/content/projects";

export default function ProjectCards() {
  const featured = getFeaturedProjects().slice(0, 3);

  return (
    <section
      className="section-padding bg-linen-dark"
      aria-labelledby="projects-heading"
    >
      <div className="container-wide">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
              Våra projekt
            </p>
            <h2
              id="projects-heading"
              className="font-serif text-3xl lg:text-4xl text-forest"
            >
              Utvalda referensprojekt
            </h2>
          </div>
          <Link
            href="/referensprojekt"
            className="text-copper font-semibold hover:text-copper-dark transition-colors text-sm shrink-0"
          >
            Alla projekt →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/referensprojekt/${project.slug}`}
              className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              aria-label={`Läs mer om ${project.title}`}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-copper text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {project.brand}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-ink/40 text-xs font-sans mb-2">
                  <span>{project.location}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.area}</span>
                </div>
                <h3 className="font-serif text-xl text-forest mb-2 group-hover:text-copper transition-colors">
                  {project.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1">
                  {project.services.slice(0, 2).map((s) => (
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
  );
}
