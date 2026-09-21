import { difference } from "@/content/home-sections";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

/** Major typography-driven brand section (PRD §26). */
export function Difference() {
  return (
    <section id="difference" className="relative scroll-mt-20 overflow-hidden py-20 lg:py-28">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col gap-8 text-center lg:gap-10">
          {difference.statements.map((statement, index) => (
            <Reveal key={statement.lead} delay={index * 0.04}>
              <p className="text-[clamp(1.75rem,5vw,3.75rem)] font-bold uppercase leading-[1.06] tracking-tight">
                <span className="text-white">{statement.lead}</span>{" "}
                <span className={index % 2 === 0 ? "text-accent" : "text-white/30"}>
                  {statement.rest}
                </span>
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
