import { AppShowcase } from "@/components/product/AppShowcase";
import { BrandStatement } from "@/components/ecosystem/BrandStatement";
import { EcosystemSection } from "@/components/ecosystem/EcosystemSection";
import { AudienceSection } from "@/components/audience/AudienceSection";
import { RecruitmentSection } from "@/components/audience/RecruitmentSection";
import { FeatureShowcase } from "@/components/features/FeatureShowcase";
import { Hero } from "@/components/hero/Hero";
import { FinalCTA } from "@/components/cta/FinalCTA";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyEsporta } from "@/components/sections/WhyEsporta";
import { Difference } from "@/components/sections/Difference";
import { features } from "@/content/features";
import { playersSection, teamsSection } from "@/content/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <EcosystemSection />

      {/* Homepage feature preview — the full walk-through lives on /features */}
      <section id="features" className="scroll-mt-20 py-20 lg:py-28">
        <FeatureShowcase features={features.slice(0, 3)} />
      </section>

      <AppShowcase />
      <AudienceSection
        id="players"
        eyebrow={playersSection.heading}
        statements={playersSection.statements}
        copy={playersSection.copy}
        points={playersSection.points}
        cta={playersSection.cta}
        screenshots={["personal_profile", "profiles_sheet"]}
        visualFirst={false}
      />
      <AudienceSection
        id="teams"
        eyebrow={teamsSection.heading}
        statements={teamsSection.statements}
        copy={teamsSection.copy}
        points={teamsSection.points}
        cta={teamsSection.cta}
        screenshots={["team_profile", "roster"]}
        visualFirst={true}
      />
      <RecruitmentSection />
      <HowItWorks />
      <WhyEsporta />
      <Difference />
      <FinalCTA />
    </>
  );
}
