import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-linen" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Kolumn 1 – Om oss */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-serif text-2xl text-linen hover:text-copper transition-colors">
              Knoll & Tott
            </Link>
            <p className="mt-3 text-linen/70 text-sm leading-relaxed">
              Köksspecialister i Stockholm sedan 2010. Vi renoverar och monterar
              kök med hög precision och personlig service.
            </p>
            <div className="mt-4 space-y-1 text-sm text-linen/70">
              <p>Org.nr: {siteConfig.orgNumber}</p>
            </div>
          </div>

          {/* Kolumn 2 – Tjänster */}
          <div>
            <h2 className="font-serif text-lg text-linen mb-4">Tjänster</h2>
            <ul className="space-y-2">
              {[
                { href: "/koksrenovering", label: "Köksrenovering" },
                { href: "/koksmontering", label: "Köksmontering" },
                { href: "/tjanster/platsbyggt-snickeri", label: "Platsbyggt snickeri" },
                { href: "/rot-avdrag", label: "ROT-avdrag" },
                { href: "/tjanster", label: "Alla tjänster" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-linen/70 hover:text-linen transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumn 3 – Företag */}
          <div>
            <h2 className="font-serif text-lg text-linen mb-4">Företaget</h2>
            <ul className="space-y-2">
              {[
                { href: "/om-oss", label: "Om oss" },
                { href: "/referensprojekt", label: "Referensprojekt" },
                { href: "/sa-arbetar-vi", label: "Så arbetar vi" },
                { href: "/guider", label: "Guider & råd" },
                { href: "/kontakt", label: "Kontakta oss" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-linen/70 hover:text-linen transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolumn 4 – Kontakt */}
          <div>
            <h2 className="font-serif text-lg text-linen mb-4">Kontakt</h2>
            <div className="space-y-3 text-sm text-linen/70">
              <div>
                <p className="font-medium text-linen/90 mb-1">Telefon</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="hover:text-linen transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="font-medium text-linen/90 mb-1">E-post</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-linen transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="font-medium text-linen/90 mb-1">Verksamhetsområde</p>
                <p>{siteConfig.areas.join(", ")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Nedre rad */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-linen/50">
            © {currentYear} {siteConfig.name}. Alla rättigheter förbehållna.
          </p>
          <div className="flex gap-4 text-xs text-linen/50">
            <Link href="/integritet" className="hover:text-linen/80 transition-colors">
              Integritetspolicy
            </Link>
            <span>|</span>
            <span>Fabrikat: {siteConfig.brands.join(", ")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
