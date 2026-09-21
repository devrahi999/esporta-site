import type { Metadata } from "next";
import { Difference } from "@/components/sections/Difference";
import { WhyEsporta } from "@/components/sections/WhyEsporta";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Esporta exists: one purpose-built ecosystem for the players, teams, creators and staff who live in esports.",
  alternates: { canonical: "/about" },
};

const story = [
  "Esports communities were never short of places to post — they were short of places built for them. Esporta exists to change that: a single ecosystem where players, teams, creators, coaches, managers and analysts all belong.",
  "Instead of stretching a generic social platform around esports, Esporta starts from esports itself: identity, teams, content, discovery and opportunity — designed as one connected experience.",
] as const;

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        align="center"
        eyebrow="About"
        title="Built for esports, from day one."
        description="One purpose-built ecosystem for everyone who lives in esports."
      />

      <section className="pb-8 pt-8 lg:pt-12">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col gap-6 text-center">
            {story.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.08}>
                <p className="text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <WhyEsporta />
      <Difference />

      <section className="pb-28">
        <Container>
          <Reveal>
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <p className="text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                Want to know more?
              </p>
              <p className="mt-3 text-ink-muted">
                Explore what the app does or get in touch with the team.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="/features">Explore features</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Contact us
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
