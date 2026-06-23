import { siteConfig } from "@/lib/siteConfig";

const trustPoints = [
  { label: "År i branschen", value: "15+" },
  { label: "Genomförda kök", value: "350+" },
  { label: "Nöjda kunder", value: "98%" },
  { label: "Fabrikat vi monterar", value: "5" },
];

export default function TrustBar() {
  return (
    <section
      className="bg-forest py-8 lg:py-10"
      aria-label="Förtroendepunkter"
    >
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustPoints.map((point) => (
            <div key={point.label} className="text-center">
              <p className="font-serif text-3xl lg:text-4xl text-copper font-semibold">
                {point.value}
              </p>
              <p className="font-sans text-sm text-linen/70 mt-1">
                {point.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-4 lg:gap-8">
          <p className="text-linen/50 text-xs font-sans uppercase tracking-widest">
            Fabrikat:
          </p>
          {siteConfig.brands.map((brand) => (
            <span
              key={brand}
              className="text-linen/70 text-sm font-sans font-medium"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
