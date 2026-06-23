import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import ProjectCards from "@/components/sections/ProjectCards";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import GeographicArea from "@/components/sections/GeographicArea";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.name} – Köksrenovering i Stockholm`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <ProjectCards />
      <ProcessSteps />
      <WhyUs />
      <Testimonials />
      <Faq />
      <GeographicArea />
      <CtaSection />
    </>
  );
}
