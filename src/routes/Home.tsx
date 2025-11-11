// src/routes/Home.tsx
import { SEO } from "@/lib/seo";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import FeatureGrid from "@/components/FeatureGrid";
import Stepper from "@/components/Stepper";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        desc="Markopsengine — AI voice agents, assistants, CRM workflows, and integrations that erase busywork."
      />
      <Hero />
      <LogoMarquee />
      <FeatureGrid />
      <Stepper />
      <FAQ />
      <CTA />
    </>
  );
}
