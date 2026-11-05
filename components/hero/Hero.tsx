import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EcosystemDiagram } from "@/components/visuals/EcosystemDiagram";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero-surface pb-16 pt-32 sm:pt-40 lg:pb-24 lg:pt-44">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <p className="eyebrow text-lime">Built for the esports community</p>
          <h1 id="hero-heading" className="mt-6 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            Your esports world.<br /><span className="text-lime">Connected.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
            Discover players, build teams, share your journey, and grow through a social ecosystem made for esports.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/#ecosystem" size="lg">Explore Esporta</ButtonLink>
            <ButtonLink href={site.googlePlayUrl} external variant="secondary" size="lg">Get Esporta</ButtonLink>
          </div>
        </div>
        <div className="mt-12 lg:mt-16"><EcosystemDiagram /></div>
      </Container>
    </section>
  );
}
