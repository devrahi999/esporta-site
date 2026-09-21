import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { brandStatement } from "@/content/sections";

/** Typography-heavy brand statement (PRD §15). */
export function BrandStatement() {
  return (
    <section className="relative py-24 lg:py-36">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Reveal>
            <p className="text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold uppercase leading-[1.1] tracking-tight text-white/25 sm:text-4xl">
              {brandStatement.leadLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 text-[clamp(2rem,5.5vw,4rem)] font-bold uppercase leading-[1.05] tracking-tight text-white">
              {brandStatement.statementLines.map((line, index) => (
                <span
                  key={line}
                  className={`block ${
                    index === brandStatement.statementLines.length - 1
                      ? "text-accent"
                      : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
              {brandStatement.copy}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
