import { howItWorks } from "@/content/home-sections";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Four-stage journey — horizontal on desktop, vertical on mobile (PRD §24). */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="The journey"
          title={howItWorks.heading}
          className="mx-auto items-center"
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {howItWorks.steps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 0.08}>
                <div className="relative h-full rounded-3xl bg-surface p-7 shadow-card">
                  <span
                    aria-hidden
                    className="absolute right-6 top-5 text-5xl font-bold leading-none text-white/[0.06]"
                  >
                    {step.number}
                  </span>
                  <p className="text-xs font-bold tracking-[0.3em] text-accent">
                    {step.number}
                  </p>
                  <h3 className="mt-4 text-lg font-bold uppercase tracking-wide text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
