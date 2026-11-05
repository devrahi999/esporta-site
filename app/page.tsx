import { Hero } from "@/components/hero/Hero";
import { EcosystemSection } from "@/components/ecosystem/EcosystemSection";
import { FeatureGrid } from "@/components/features/FeatureGrid";
import { AppShowcase } from "@/components/product/AppShowcase";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyEsporta } from "@/components/sections/WhyEsporta";
import { CommunityFeedback } from "@/components/sections/CommunityFeedback";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCTA } from "@/components/cta/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <EcosystemSection />
      <FeatureGrid />
      <AppShowcase />
      <HowItWorks />
      <WhyEsporta />
      <CommunityFeedback />
      <FaqSection />
      <FinalCTA />
    </main>
  );
}
