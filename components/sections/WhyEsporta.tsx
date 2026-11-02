import { whyEsporta } from "@/content/home-sections";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Principle-driven positioning — no quantitative claims (PRD §25). */
export function WhyEsporta() {
  return (
    <section
      id="why-esporta"
      className="relative scroll-mt-20 overflow-hidden py-20 lg:py-28"
    >
      <div
        aria-hidden
        className="glow-accent-soft absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Principles"
              title={whyEsporta.heading}
              description={whyEsporta.statement}
            />

            {/* Subtle supporting visual — real verified profile screenshot */}
            <Reveal delay={0.15} className="mt-12 hidden max-w-xs lg:block">
              <PhoneFrame size="sm" caption="Esporta — verified profile">
                <Screenshot name="verified" />
              </PhoneFrame>
            </Reveal>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {whyEsporta.principles.map((principle, index) => (
              <li key={principle.title}>
                <Reveal delay={index * 0.07}>
                  <div className="h-full rounded-3xl bg-surface p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
                    <span
                      aria-hidden
                      className="block h-1 w-8 rounded-full bg-accent"
                    />
                    <h3 className="mt-5 text-base font-bold uppercase tracking-[0.18em] text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
