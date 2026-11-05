import { pageMetadata } from "@/content/metadata";
import { WhyEsporta } from "@/components/sections/WhyEsporta";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCTA } from "@/components/cta/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EcosystemDiagram } from "@/components/visuals/EcosystemDiagram";

export const metadata = pageMetadata("About", "Why Esporta exists: a purpose-built ecosystem for players, teams, creators, and esports professionals.", "/about");

export default function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="About Esporta" title="Built for esports, from day one." description="A dedicated space for the people, teams, content, and opportunities that make esports what it is." />
      <Container>
        <EcosystemDiagram />
      </Container>
      <section className="section-space">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <p className="eyebrow lg:pt-3">Why we exist</p>
            <div>
              <h2 className="heading-section">Esports deserves<br />a place of its own.</h2>
              <div className="mt-8 max-w-2xl space-y-6 text-base leading-8 text-ink-muted">
                <p>Esports is more than competition. Players build identities. Teams bring people together. Coaches, managers, analysts, and creators shape the scene around them. The connections between all these people matter.</p>
                <p>Esporta starts with those connections. We bring esports profiles, teams, content, discovery, and opportunity into one focused ecosystem, built around the community from the beginning.</p>
                <p>Our ambition is a long-term home for esports: somewhere to share your journey, find people who understand your game, and take part in what comes next.</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/features">Explore features</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <WhyEsporta />
      <FinalCTA />
    </main>
  );
}
