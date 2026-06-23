import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Integritetspolicy – Knoll och Tott Bygg AB",
  description: "Hur Knoll och Tott Bygg AB hanterar dina personuppgifter i enlighet med GDPR.",
  alternates: { canonical: "/integritet" },
  robots: { index: false },
};

export default function IntegritetPage() {
  return (
    <>
      <div className="bg-linen py-8 border-b border-linen-dark">
        <div className="container-wide">
          <Breadcrumb items={[{ label: "Integritetspolicy" }]} />
        </div>
      </div>

      <section className="section-padding bg-linen">
        <div className="container-narrow">
          <h1 className="font-serif text-4xl text-forest mb-4">
            Integritetspolicy
          </h1>
          <p className="text-ink/40 text-sm mb-8">
            Senast uppdaterad: januari 2025
          </p>

          <div className="prose-kitchen space-y-8">
            <div>
              <h2>Personuppgiftsansvarig</h2>
              <p>
                {siteConfig.name}, org.nr {siteConfig.orgNumber}, är
                personuppgiftsansvarig för behandlingen av dina personuppgifter.
              </p>
              <p>
                Kontakt: <a href={`mailto:${siteConfig.email}`} className="text-copper hover:underline">{siteConfig.email}</a>
              </p>
            </div>

            <div>
              <h2>Vilka uppgifter samlar vi in?</h2>
              <p>
                Vi samlar in de uppgifter du lämnar när du:
              </p>
              <ul>
                <li>Fyller i offertformuläret på vår webbplats (namn, e-post, telefon, projektbeskrivning)</li>
                <li>Kontaktar oss via e-post eller telefon</li>
                <li>Ingår avtal med oss om tjänster</li>
              </ul>
            </div>

            <div>
              <h2>Varför behandlar vi dina uppgifter?</h2>
              <ul>
                <li><strong>Offertgivning och avtalshantering:</strong> För att kunna svara på din förfrågan och genomföra uppdraget (rättslig grund: avtal)</li>
                <li><strong>ROT-administration:</strong> För att administrera ROT-avdrag hos Skatteverket (rättslig grund: rättslig förpliktelse)</li>
                <li><strong>Fakturering:</strong> För att uppfylla bokföringsskyldighet (rättslig grund: rättslig förpliktelse)</li>
              </ul>
            </div>

            <div>
              <h2>Hur länge sparar vi uppgifterna?</h2>
              <p>
                Offertförfrågningar som inte leder till uppdrag raderas efter 12
                månader. Uppgifter kopplade till genomförda uppdrag sparas i 7 år
                enligt bokföringslagen.
              </p>
            </div>

            <div>
              <h2>Delas uppgifterna med tredje part?</h2>
              <p>
                Vi delar dina uppgifter med:
              </p>
              <ul>
                <li>Skatteverket – för ROT-administration</li>
                <li>Behöriga underleverantörer (elektriker, rörmokare) – enbart de uppgifter som behövs för uppdraget</li>
                <li>Leverantörer av IT-tjänster (e-post, webbhotell) – under avtal med krav på dataskydd</li>
              </ul>
              <p>
                Vi säljer aldrig dina personuppgifter.
              </p>
            </div>

            <div>
              <h2>Dina rättigheter</h2>
              <p>Du har rätt att:</p>
              <ul>
                <li>Begära tillgång till de uppgifter vi har om dig</li>
                <li>Begära rättelse av felaktiga uppgifter</li>
                <li>Begära radering (med förbehåll för lagstadgad lagringsskyldighet)</li>
                <li>Invända mot behandling</li>
                <li>Klaga till Integritetsskyddsmyndigheten (IMY)</li>
              </ul>
              <p>
                Kontakta oss på{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-copper hover:underline">
                  {siteConfig.email}
                </a>{" "}
                för att utöva dina rättigheter.
              </p>
            </div>

            <div>
              <h2>Cookies</h2>
              <p>
                Vår webbplats använder inga spårningscookies. Vi använder inga
                analysverktyg från tredje part som Google Analytics. Inga
                tredjepartsskript laddas vid besök på webbplatsen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
