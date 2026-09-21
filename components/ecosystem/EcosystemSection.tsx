import { ecosystemGroups } from "@/content/ecosystem";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The six community groups Esporta serves (PRD §16). */
export function EcosystemSection() {
  return (
    <section id="ecosystem" className="relative scroll-mt-20 py-24 lg:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="The ecosystem"
          title="One ecosystem. Every role in esports."
          description="Esporta is designed for the whole community — not just one type of member."
          className="mx-auto items-center"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {ecosystemGroups.map((group, index) => (
            <li key={group.title}>
              <Reveal delay={index * 0.06}>
                <div className="group h-full rounded-3xl bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:bg-surface-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/12 text-accent transition-colors group-hover:bg-accent/20">
                    <group.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold uppercase tracking-wider text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {group.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
