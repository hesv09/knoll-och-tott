import { testimonials } from "@/content/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Betyg: ${rating} av 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-copper" : "text-ink/20"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: testimonials.map((t, i) => ({
      "@type": "Review",
      position: i + 1,
      author: { "@type": "Person", name: t.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: t.rating,
        bestRating: 5,
      },
      reviewBody: t.text,
    })),
  };

  return (
    <section
      className="section-padding bg-linen"
      aria-labelledby="testimonials-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Vad kunderna säger
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl lg:text-4xl text-forest mb-4"
          >
            Omdömen från nöjda kunder
          </h2>
          <p className="text-xs text-ink/40 italic">
            Dessa omdömen är demoinnehåll – ersätt med verkliga omdömen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 flex flex-col"
            >
              <StarRating rating={testimonial.rating} />
              <blockquote className="mt-4 flex-1">
                <p className="text-ink/70 leading-relaxed text-sm italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-linen-dark">
                <p className="font-semibold text-forest text-sm">
                  {testimonial.name}
                </p>
                <p className="text-ink/40 text-xs mt-0.5">
                  {testimonial.location} · {testimonial.project} ·{" "}
                  {testimonial.date}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
