import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { recruitmentSection } from "@/content/home-sections";

/** Recruitment / Opportunities (PRD §23). */
export function RecruitmentSection() {
  return (
    <section id="recruitment" className="relative scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <p className="text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold uppercase leading-snug tracking-tight text-white/30">
                {recruitmentSection.leadLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <h2 className="mt-6 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.08] tracking-tight text-white">
                {recruitmentSection.statementLines.map((line, index) => (
                  <span
                    key={line}
                    className={`block ${
                      index === recruitmentSection.statementLines.length - 1
                        ? "text-accent"
                        : ""
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-muted">
                {recruitmentSection.copy}
              </p>

              <div
                className="mt-8 flex flex-wrap items-center gap-2.5"
                aria-label="Example roles teams look for"
              >
                {recruitmentSection.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent"
                  >
                    {role}
                  </span>
                ))}
                <span className="text-xs text-ink-faint">
                  Example roles — illustrative, not live listings.
                </span>
              </div>

              <div className="mt-9">
                <ButtonLink
                  href={recruitmentSection.cta.href}
                  variant="secondary"
                  size="lg"
                >
                  {recruitmentSection.cta.label}
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal className="relative" delay={0.1}>
            <div
              aria-hidden
              className="glow-accent-soft absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
            <PhoneFrame caption="Esporta — recruitment applications">
              <Screenshot name="applications" />
            </PhoneFrame>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
