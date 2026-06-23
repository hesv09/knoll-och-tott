"use client";

import { useState } from "react";
import { submitContactForm } from "./actions";

const serviceOptions = [
  "Komplett köksrenovering",
  "Köksmontering",
  "Platsbyggt snickeri",
  "El & belysning",
  "VVS & anslutning",
  "Golv, kakel & målning",
  "Annat / vet ej",
];

const budgetOptions = [
  "Under 50 000 kr",
  "50 000 – 100 000 kr",
  "100 000 – 200 000 kr",
  "200 000 – 350 000 kr",
  "Över 350 000 kr",
  "Vet ej ännu",
];

export default function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);
    if (result.success) {
      setStatus("success");
      setMessage(result.message);
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl p-8 text-center" role="alert">
        <div className="w-16 h-16 bg-forest rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">✓</span>
        </div>
        <h2 className="font-serif text-2xl text-forest mb-3">
          Förfrågan mottagen!
        </h2>
        <p className="text-ink/70 leading-relaxed">{message}</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-copper font-semibold hover:text-copper-dark transition-colors"
        >
          Skicka en ny förfrågan
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 lg:p-8 space-y-5" noValidate>
      {status === "error" && (
        <div
          className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm"
          role="alert"
        >
          {message}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-forest mb-1.5">
            Namn <span className="text-copper">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Anna Svensson"
            className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-copper"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-forest mb-1.5">
            E-post <span className="text-copper">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="anna@exempel.se"
            className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-copper"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-forest mb-1.5">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="070-000 00 00"
            className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-copper"
          />
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-forest mb-1.5">
            Stad / område
          </label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="t.ex. Danderyd"
            className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-copper"
          />
        </div>
      </div>

      <div>
        <label htmlFor="serviceType" className="block text-sm font-semibold text-forest mb-1.5">
          Tjänst
        </label>
        <select
          id="serviceType"
          name="serviceType"
          className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-copper bg-white"
        >
          <option value="">Välj tjänst...</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-semibold text-forest mb-1.5">
          Budget (ungefär)
        </label>
        <select
          id="budget"
          name="budget"
          className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-copper bg-white"
        >
          <option value="">Välj budgetintervall...</option>
          {budgetOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-forest mb-1.5">
          Beskriv ditt projekt <span className="text-copper">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Berätta om kökets storlek, vad du vill göra, om väggar ska flyttas, önskad tid för start..."
          className="w-full border border-linen-dark rounded-xl px-4 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-copper resize-none"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="rotApplicable"
          name="rotApplicable"
          type="checkbox"
          className="mt-1 h-4 w-4 border-linen-dark rounded accent-copper"
        />
        <label htmlFor="rotApplicable" className="text-sm text-ink/70 leading-relaxed cursor-pointer">
          Jag äger bostaden och vill utnyttja ROT-avdraget (30 % av
          arbetskostnaden)
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-copper hover:bg-copper-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper"
      >
        {status === "loading" ? "Skickar..." : "Skicka offertförfrågan"}
      </button>

      <p className="text-xs text-ink/40 text-center">
        Dina uppgifter används enbart för att besvara din förfrågan. Läs vår{" "}
        <a href="/integritet" className="underline hover:text-copper">
          integritetspolicy
        </a>
        .
      </p>
    </form>
  );
}
