import { Hero } from "@/components/sections/Hero";
import { LiveTicker } from "@/components/sections/LiveTicker";
import { Stats } from "@/components/sections/Stats";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Features } from "@/components/sections/Features";
import { Reports } from "@/components/sections/Reports";
import { AISection } from "@/components/sections/AISection";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { SectionDock } from "@/components/layout/SectionDock";
import { site } from "@/lib/content";

export const metadata = {
  title: { absolute: site.title },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LiveTicker />
      <Stats />
      <HowItWorks />
      <Features />
      <Reports />
      <AISection />
      <Pricing />
      <Testimonials />
      <FinalCTA />
      <SectionDock />
    </>
  );
}
