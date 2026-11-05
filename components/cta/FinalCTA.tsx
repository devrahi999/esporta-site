import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="pb-20 sm:pb-24 lg:pb-32">
      <Container>
        <div className="product-card visual-surface px-6 py-16 text-center sm:px-12 lg:py-20">
          <p className="eyebrow text-lime">Make your next move</p>
          <h2 className="heading-section mx-auto mt-6 max-w-2xl">Take your place in the<br />esports ecosystem.</h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-ink-muted">Connect with players, teams, and communities through a platform built for esports.</p>
          <ButtonLink href={site.googlePlayUrl} external size="lg" className="mt-8">Get Esporta</ButtonLink>
          <p className="mt-4 text-xs text-ink-muted">Available on Google Play · iOS coming soon</p>
        </div>
      </Container>
    </section>
  );
}
