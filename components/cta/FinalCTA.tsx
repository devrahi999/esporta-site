import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { finalCta } from "@/content/home-sections";

/** Closing section — visually closes the story (PRD §27). */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="glow-accent absolute bottom-0 left-1/2 h-[480px] w-[820px] -translate-x-1/2 translate-y-1/3 rounded-full" />
      </div>

      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-bold uppercase leading-[1.04] tracking-tight text-white">
              {finalCta.headingLines.map((line, index) => (
                <span
                  key={line}
                  className={`block ${
                    index === finalCta.headingLines.length - 1 ? "text-accent" : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href={finalCta.primaryCta.href} size="lg">
                {finalCta.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink
                href={finalCta.secondaryCta.href}
                variant="secondary"
                size="lg"
              >
                {finalCta.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
