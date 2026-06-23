import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { guides, getGuideBySlug } from "@/content/guides";
import { siteConfig } from "@/lib/siteConfig";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guider/${guide.slug}` },
    openGraph: {
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      images: [{ url: guide.imageUrl, alt: guide.imageAlt }],
    },
  };
}

export default function GuidePage({ params }: Props) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: guide.imageUrl,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  // Enkelt Markdown-till-HTML för guideinnehållet
  const htmlContent = guide.content
    .trim()
    .split("\n")
    .map((line) => {
      if (line.startsWith("## "))
        return `<h2>${line.slice(3)}</h2>`;
      if (line.startsWith("### "))
        return `<h3>${line.slice(4)}</h3>`;
      if (line.startsWith("- "))
        return `<li>${line.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>")}</li>`;
      if (line.startsWith("1. ") || /^\d+\. /.test(line))
        return `<li>${line.replace(/^\d+\. /, "").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</li>`;
      if (line === "")
        return "";
      return `<p>${line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>")}</p>`;
    })
    .join("\n");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb
            items={[
              { href: "/guider", label: "Guider" },
              { label: guide.title },
            ]}
          />
        </div>
      </div>

      <article className="section-padding bg-linen">
        <div className="container-narrow">
          {/* Meta */}
          <div className="flex flex-wrap gap-3 items-center mb-6">
            <span className="bg-forest text-linen text-xs font-semibold px-3 py-1 rounded-full">
              {guide.category}
            </span>
            <span className="text-ink/40 text-sm">{guide.readingTime} läsning</span>
            <time
              dateTime={guide.publishedAt}
              className="text-ink/40 text-sm"
            >
              {new Date(guide.publishedAt).toLocaleDateString("sv-SE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>

          <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4 leading-tight">
            {guide.title}
          </h1>
          <p className="text-ink/60 text-xl leading-relaxed mb-8">
            {guide.description}
          </p>

          {/* Bild */}
          <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden mb-10">
            <Image
              src={guide.imageUrl}
              alt={guide.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>

          {/* Innehåll */}
          <div
            className="prose-kitchen"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Uppdaterad */}
          {guide.updatedAt !== guide.publishedAt && (
            <p className="mt-8 text-xs text-ink/30 border-t border-linen-dark pt-4">
              Senast uppdaterad:{" "}
              <time dateTime={guide.updatedAt}>
                {new Date(guide.updatedAt).toLocaleDateString("sv-SE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </p>
          )}

          {/* Inforuta */}
          <div className="mt-10 bg-forest rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div>
              <p className="font-serif text-linen text-lg">
                Har du frågor om din köksrenovering?
              </p>
              <p className="text-linen/60 text-sm mt-1">
                Ring oss eller begär offert – svar {siteConfig.responseTime}.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="shrink-0 bg-copper hover:bg-copper-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Begär offert
            </Link>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
