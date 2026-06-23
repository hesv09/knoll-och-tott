"use client";

import { useState } from "react";

const ROT_RATE = 0.3;
const MAX_PER_PERSON = 50000;

function formatSEK(value: number): string {
  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function RotCalculator() {
  const [laborCost, setLaborCost] = useState<string>("");
  const [persons, setPersons] = useState<1 | 2>(1);

  const raw = parseFloat(laborCost.replace(/\s/g, "").replace(",", ".")) || 0;
  const maxAvdrag = MAX_PER_PERSON * persons;
  const rawAvdrag = raw * ROT_RATE;
  const avdrag = Math.min(rawAvdrag, maxAvdrag);
  const youPay = Math.max(0, raw - avdrag);
  const capped = rawAvdrag > maxAvdrag;

  return (
    <div className="space-y-6">
      {/* Inmatning */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="labor-cost"
            className="block text-sm font-semibold text-forest mb-2"
          >
            Arbetskostnad (kr)
          </label>
          <input
            id="labor-cost"
            type="text"
            inputMode="numeric"
            placeholder="t.ex. 120 000"
            value={laborCost}
            onChange={(e) => {
              const val = e.target.value.replace(/[^0-9\s,]/g, "");
              setLaborCost(val);
            }}
            className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-copper bg-white"
            aria-describedby="labor-help"
          />
          <p id="labor-help" className="text-xs text-ink/40 mt-1">
            Exklusive material och vitvaror
          </p>
        </div>

        <div>
          <p className="block text-sm font-semibold text-forest mb-2">
            Antal personer i hushållet
          </p>
          <div className="flex gap-3">
            {([1, 2] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPersons(n)}
                className={`flex-1 py-3 rounded-xl border-2 font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
                  persons === n
                    ? "border-copper bg-copper text-white"
                    : "border-linen-dark text-ink/60 hover:border-copper"
                }`}
                aria-pressed={persons === n}
              >
                {n === 1 ? "1 person" : "2 personer"}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink/40 mt-1">
            Max {formatSEK(MAX_PER_PERSON * persons)} i avdrag totalt
          </p>
        </div>
      </div>

      {/* Resultat */}
      {raw > 0 && (
        <div className="bg-forest rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-linen/60 text-xs uppercase tracking-widest font-sans mb-1">
              Arbetskostnad
            </p>
            <p className="font-serif text-2xl text-linen">{formatSEK(raw)}</p>
          </div>
          <div className="text-center relative">
            <div className="hidden sm:block absolute inset-y-0 left-0 w-px bg-white/10" />
            <div className="hidden sm:block absolute inset-y-0 right-0 w-px bg-white/10" />
            <p className="text-linen/60 text-xs uppercase tracking-widest font-sans mb-1">
              ROT-avdrag (30&nbsp;%)
            </p>
            <p className="font-serif text-2xl text-copper">{formatSEK(avdrag)}</p>
            {capped && (
              <p className="text-linen/40 text-xs mt-1">
                Begränsat till max {formatSEK(maxAvdrag)}
              </p>
            )}
          </div>
          <div className="text-center">
            <p className="text-linen/60 text-xs uppercase tracking-widest font-sans mb-1">
              Du betalar
            </p>
            <p className="font-serif text-2xl text-linen">{formatSEK(youPay)}</p>
          </div>
        </div>
      )}

      {raw === 0 && (
        <div className="bg-linen rounded-xl p-4 text-center text-ink/40 text-sm">
          Ange en arbetskostnad för att se beräkningen
        </div>
      )}

      <p className="text-xs text-ink/30 text-center">
        Kalkylatorn är ett beräkningsverktyg och ger en uppskattning. Exakt
        avdrag beror på din skattesituation. Skatteverket är alltid
        yttersta källa.
      </p>
    </div>
  );
}
