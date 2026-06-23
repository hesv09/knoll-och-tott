import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CtaSection from "@/components/sections/CtaSection";
import { services, getServiceBySlug } from "@/content/services";
import { siteConfig } from "@/lib/siteConfig";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: `${service.title} i Stockholm`,
    description: service.shortDescription,
    alternates: { canonical: `/tjanster/${service.slug}` },
    openGraph: {
      title: `${service.title} – ${siteConfig.name}`,
      description: service.shortDescription,
      images: [{ url: service.imageUrl, alt: service.imageAlt }],
    },
  };
}

export default function ServicePage({ params }: Props) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: siteConfig.areas.map((a) => ({ "@type": "City", name: a })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb
            items={[
              { href: "/tjanster", label: "Tjänster" },
              { label: service.title },
            ]}
          />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-linen">
        <div className="container-wide py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-4xl lg:text-5xl text-forest mb-4">
                {service.title}
              </h1>
              <p className="text-ink/60 text-lg leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div>
                  <p className="text-xs text-ink/40 uppercase tracking-wide font-sans">
                    Typisk kostnad
                  </p>
                  <p className="font-serif text-xl text-forest">
                    {service.priceRange} kr
                  </p>
                </div>
              </div>
              <a
                href="/kontakt"
                className="inline-flex items-center justify-center bg-copper hover:bg-copper-dark text-white font-semibold px-7 py-4 rounded-full transition-colors"
              >
                {siteConfig.cta}
              </a>
            </div>
            <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden">
              <Image
                src={service.imageUrl}
                alt={service.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vad ingår */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl text-forest mb-6">
                Vad ingår i {service.title.toLowerCase()}?
              </h2>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className="mt-1 shrink-0 w-5 h-5 rounded-full bg-copper/20 flex items-center justify-center text-copper text-xs"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-ink/70">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl lg:text-3xl text-forest mb-6">
                Så går det till
              </h2>
              <ol className="space-y-4">
                {service.process.map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-forest flex items-center justify-center text-copper text-sm font-bold">
                      {i + 1}
                    </span>
                    <span className="text-ink/70 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ för tjänsten */}
      {service.faq.length > 0 && (
        <ServiceFaq faq={service.faq} />
      )}

      <CtaSection />
    </>
  );
}

function ServiceFaq({
  faq,
}: {
  faq: { question: string; answer: string }[];
}) {
  return (
    <section className="section-padding bg-linen" aria-labelledby="service-faq">
      <div className="container-narrow">
        <h2
          id="service-faq"
          className="font-serif text-2xl lg:text-3xl text-forest mb-8 text-center"
        >
          Vanliga frågor
        </h2>
        <div className="space-y-4">
          {faq.map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-6">
              <h3 className="font-serif text-lg text-forest mb-2">
                {item.question}
              </h3>
              <p className="text-ink/60 text-sm leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
