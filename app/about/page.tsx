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
    "Learn why Esporta exists, what we are building, and how we are creating a purpose-built ecosystem for players, teams, creators and esports professionals.",
  alternates: { canonical: "/about" },
};

const story = [
  "Esports has grown far beyond competitive matches. It is a culture, a community, a career path and a constantly evolving ecosystem built around the people who participate in it. Players build identities, teams build organizations, creators build audiences, and coaches, managers and analysts help turn talent into something bigger. Yet the digital spaces connecting all of these people are often designed for everyone rather than specifically for esports.",
  "Esporta was created around a simple idea: esports deserves a platform of its own. Instead of adapting a general-purpose social network to fit gaming communities, Esporta starts with the needs of esports and builds outward from there. The goal is to bring identity, content, teams, discovery and opportunity together in one focused ecosystem.",
  "At the center of Esporta are the people who make esports what it is. Players can build their presence, share their journey and connect with opportunities. Teams can establish their identity, represent their roster and grow their community. Coaches, managers, analysts, creators and other esports professionals can build meaningful profiles and become easier to discover within a platform designed around the industry they are part of.",
  "We believe an esports profile should be more than a name and a profile picture. It should help represent who someone is, what they do, what games they are involved in, the roles they take on and the communities or teams they are connected to. That is why Esporta is designed around esports identity from the beginning, giving people a more relevant space to present themselves and discover others.",
  "Esporta also brings social interaction and opportunity closer together. Content should not exist separately from identity, and discovery should not be disconnected from the people behind the profiles. By connecting profiles, teams, content and professional interactions within one ecosystem, Esporta aims to make it easier for people to find one another, build connections and participate in the broader esports community.",
  "Our vision is to build Esporta into a long-term digital home for esports—a place where communities can grow, talent can be discovered, teams can build their presence and people can create meaningful connections around the games they care about. We are building with the understanding that esports will continue to evolve, and Esporta should evolve with it.",
] as const;

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        align="center"
        eyebrow="About"
        title="Built for esports, from day one."
        description="A purpose-built ecosystem connecting the people, teams, content and opportunities that make esports what it is."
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
                Discover Esporta
              </p>
              <p className="mt-3 text-ink-muted">
                Explore the platform, see what we are building for esports, or
                get in touch with the team.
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
