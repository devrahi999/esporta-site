import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { hero } from "@/content/sections";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="glow-accent absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="flex max-w-2xl flex-col items-start">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                {hero.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[1.02] tracking-tight text-white">
                {hero.headingLines.map((line, index) => (
                  <span
                    key={line}
                    className={`block ${
                      index === hero.headingLines.length - 1 ? "text-accent" : ""
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 text-lg font-medium text-white sm:text-xl">
                {hero.support}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
                {hero.paragraph}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ButtonLink href={hero.primaryCta.href} size="lg">
                  {hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
                <ButtonLink
                  href={hero.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                >
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="relative">
            <div
              aria-hidden
              className="glow-accent absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
            <PhoneFrame size="lg" caption="The Esporta app — home">
              <Screenshot name="home" priority sizes="(max-width: 1024px) 70vw, 380px" />
            </PhoneFrame>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
