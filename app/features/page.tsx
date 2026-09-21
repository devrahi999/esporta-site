import type { Metadata } from "next";
import { FeatureShowcase } from "@/components/features/FeatureShowcase";
import { PageHeader } from "@/components/layout/PageHeader";
import { features } from "@/content/features";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Profiles, teams, content, discovery and recruitment — explore everything the Esporta ecosystem does.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Features"
        title="Everything Esporta does, in one ecosystem."
        description="From esports identity to recruitment, every part of Esporta exists because the community needed it. Here is what the app delivers."
      />

      <section className="pb-24 lg:pb-32">
        <FeatureShowcase features={features} />
      </section>
    </main>
  );
}
