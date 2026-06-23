const reasons = [
  {
    icon: "📋",
    title: "Transparent offert",
    description:
      "Du vet exakt vad du betalar för. Inga tillkomster utan din godkännande.",
  },
  {
    icon: "🤝",
    title: "En kontaktpunkt",
    description:
      "En projektledare koordinerar el, VVS och snickeri. Du slipper jonglera med flera hantverkare.",
  },
  {
    icon: "📅",
    title: "Vi håller tidsplanen",
    description:
      "Vi sätter realistiska datum och håller dem. Om vi är sena berättar vi varför – i förväg.",
  },
  {
    icon: "🔑",
    title: "F-skattsedel & ROT",
    description:
      "Vi hanterar ROT-avdraget direkt mot Skatteverket. Du betalar bara 70 % av arbetskostnaden.",
  },
  {
    icon: "🏆",
    title: "Erfarenhet av alla fabrikat",
    description:
      "IKEA, Marbodal, Ballingslöv, Epoq och Nordiska Kök – vi vet exakt hur varje system fungerar.",
  },
  {
    icon: "🏠",
    title: "Lokala i Stockholm",
    description:
      "Vi verkar i Danderyd, Täby, Lidingö, Nacka, Östermalm och Södermalm – vi känner era hem.",
  },
];

export default function WhyUs() {
  return (
    <section
      className="section-padding bg-forest"
      aria-labelledby="whyus-heading"
    >
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Varför Knoll & Tott
          </p>
          <h2
            id="whyus-heading"
            className="font-serif text-3xl lg:text-4xl text-linen mb-4"
          >
            Det vi faktiskt lovar
          </h2>
          <p className="text-linen/60 leading-relaxed">
            Vi har byggt vår verksamhet på rekommendationer från nöjda kunder.
            Det kräver att vi håller vad vi lovar, varje gång.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-forest-light rounded-2xl p-6 hover:bg-forest-dark transition-colors duration-200"
            >
              <div className="text-3xl mb-4">{reason.icon}</div>
              <h3 className="font-serif text-lg text-linen mb-2">
                {reason.title}
              </h3>
              <p className="text-linen/60 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
