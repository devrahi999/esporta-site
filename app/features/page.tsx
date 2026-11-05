import { pageMetadata } from "@/content/metadata";
import { FeatureShowcase } from "@/components/features/FeatureShowcase";
import { PageHeader } from "@/components/layout/PageHeader";
import { features } from "@/content/features";

export const metadata = pageMetadata("Features", "Profiles, teams, content, discovery, recruitment, and communities — explore the Esporta ecosystem.", "/features");

export default function FeaturesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Features"
        title="Your identity. Your connections. All in one place."
        description="Profiles, content, teams, and opportunities. Explore how the parts of Esporta come together around your esports journey."
      />

      <section className="pb-24 lg:pb-32">
        <FeatureShowcase features={features} />
      </section>
    </main>
  );
}
