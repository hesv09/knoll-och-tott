import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-linen">
      <div className="text-center px-4 max-w-lg">
        <p className="font-serif text-8xl text-forest/20 mb-4">404</p>
        <h1 className="font-serif text-3xl text-forest mb-3">
          Sidan hittades inte
        </h1>
        <p className="text-ink/60 mb-8 leading-relaxed">
          Sidan du letar efter finns inte eller har flyttats. Gå till startsidan
          eller kontakta oss direkt.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-copper hover:bg-copper-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Till startsidan
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center justify-center border-2 border-forest text-forest hover:bg-forest hover:text-linen font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Ring {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
