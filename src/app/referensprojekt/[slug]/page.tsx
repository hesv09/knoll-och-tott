import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { projects, getProjectBySlug } from "@/content/projects";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} – Köksrenovering i ${project.location}`,
    description: project.description,
    alternates: { canonical: `/referensprojekt/${project.slug}` },
    openGraph: {
      images: [{ url: project.imageUrl, alt: project.imageAlt }],
    },
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb
            items={[
              { href: "/referensprojekt", label: "Referensprojekt" },
              { label: project.title },
            ]}
          />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-linen">
        <div className="container-wide py-12 lg:py-16">
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-copper text-white text-xs font-semibold px-3 py-1 rounded-full">
                {project.brand}
              </span>
              <span className="bg-forest text-linen text-xs font-semibold px-3 py-1 rounded-full">
                {project.year}
              </span>
              <span className="bg-white border border-linen-dark text-ink/60 text-xs font-semibold px-3 py-1 rounded-full">
                {project.location}
              </span>
            </div>
            <h1 className="font-serif text-4xl lg:text-5xl text-forest">
              {project.title}
            </h1>
          </div>

          {/* Huvudbild */}
          <div className="relative h-80 lg:h-[32rem] rounded-2xl overflow-hidden mb-8">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
            <p className="absolute bottom-3 right-3 text-xs text-white/60 bg-black/30 px-2 py-1 rounded italic">
              Demoinnehåll
            </p>
          </div>

          {/* Fakta-rad */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Plats", value: project.location },
              { label: "Yta", value: project.area },
              { label: "År", value: String(project.year) },
              { label: "Budget", value: project.budget },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-4 text-center">
                <p className="text-xs text-ink/40 uppercase tracking-wide font-sans mb-1">
                  {item.label}
                </p>
                <p className="font-serif text-forest font-semibold">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Berättelse */}
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl text-forest mb-3">Om projektet</h2>
                <p className="text-ink/70 leading-relaxed">{project.description}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl text-forest mb-3">Utmaningen</h2>
                <p className="text-ink/70 leading-relaxed">{project.challenge}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl text-forest mb-3">Vår lösning</h2>
                <p className="text-ink/70 leading-relaxed">{project.solution}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl text-forest mb-3">Resultatet</h2>
                <p className="text-ink/70 leading-relaxed">{project.result}</p>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-serif text-lg text-forest mb-4">
                  Utförda tjänster
                </h3>
                <ul className="space-y-2">
                  {project.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-ink/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-copper" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-forest rounded-2xl p-6">
                <p className="font-serif text-linen text-lg mb-3">
                  Vill du ha ett liknande resultat?
                </p>
                <Link
                  href="/kontakt"
                  className="block text-center bg-copper hover:bg-copper-dark text-white font-semibold py-3 rounded-full transition-colors"
                >
                  Begär offert
                </Link>
              </div>
            </aside>
          </div>

          {/* Galleri */}
          {project.gallery.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-forest mb-6">Bildgalleri</h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {project.gallery.map((img, i) => (
                  <div key={i} className="relative h-52 rounded-xl overflow-hidden">
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 33vw"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Andra projekt */}
      {others.length > 0 && (
        <section className="section-padding bg-linen-dark">
          <div className="container-wide">
            <h2 className="font-serif text-2xl text-forest mb-8">
              Fler projekt
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/referensprojekt/${p.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image src={p.imageUrl} alt={p.imageAlt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="50vw" loading="lazy" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg text-forest group-hover:text-copper transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-ink/50 text-sm mt-1">{p.location} · {p.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
