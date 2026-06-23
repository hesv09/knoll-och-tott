const steps = [
  {
    number: "01",
    title: "Kostnadsfritt offertbesök",
    description:
      "Vi besöker dig hemma, mäter och diskuterar dina önskemål. Inom 48 timmar får du en detaljerad offert utan dolda kostnader.",
  },
  {
    number: "02",
    title: "Planering & materialval",
    description:
      "Vi hjälper dig välja fabrikat, luckor, bänkskiva och detaljer som passar din stil och budget. Vi samordnar beställningar och leveranser.",
  },
  {
    number: "03",
    title: "Rivning & förberedelse",
    description:
      "Vi river det gamla köket, täcker golv och möbler och förbereder för el och VVS. Allt bortforslat – du behöver inte tänka på sophämtning.",
  },
  {
    number: "04",
    title: "Installation & montering",
    description:
      "Behörig elektriker och rörmokare via våra partners sköter sina delar. Vi monterar skåp, bänkskivor och vitvaror med millimeterprecision.",
  },
  {
    number: "05",
    title: "Slutbesiktning & inflyttning",
    description:
      "Vi gör en gemensam slutbesiktning, justerar luckor och lådor och städar innan vi lämnar. Du godkänner – vi är klara.",
  },
];

export default function ProcessSteps() {
  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="process-heading"
    >
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p className="text-copper font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Hur vi jobbar
          </p>
          <h2
            id="process-heading"
            className="font-serif text-3xl lg:text-4xl text-forest mb-4"
          >
            Fem steg från idé till klart kök
          </h2>
          <p className="text-ink/60 leading-relaxed">
            Vi har finslipat vår process under 15 år. Du vet alltid var vi
            befinner oss och vad som händer härnäst.
          </p>
        </div>

        <div className="relative">
          {/* Vertikal linje (desktop) */}
          <div
            className="hidden lg:block absolute left-[2.5rem] top-8 bottom-8 w-0.5 bg-linen-dark"
            aria-hidden="true"
          />

          <div className="space-y-6 lg:space-y-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-6 lg:gap-8 items-start"
              >
                {/* Nummer */}
                <div className="shrink-0 relative">
                  <div className="w-20 h-20 rounded-full bg-forest flex items-center justify-center">
                    <span className="font-serif text-copper text-xl font-semibold">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Innehåll */}
                <div className="flex-1 pb-8 lg:pb-10 border-b border-linen-dark last:border-0 last:pb-0">
                  <h3 className="font-serif text-xl text-forest mb-2">
                    {step.title}
                  </h3>
                  <p className="text-ink/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
