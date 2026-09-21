import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { screenshotAlt, type ScreenshotName } from "@/content/screenshots";

type AudienceSectionProps = {
  id: string;
  eyebrow: string;
  statements: readonly string[];
  copy: string;
  points: readonly string[];
  cta: { readonly label: string; readonly href: string };
  /** Real app screenshot(s) — optional offset pair on desktop. */
  screenshots: readonly ScreenshotName[];
  visualFirst: boolean;
};

/** Caption for a screenshot, e.g. "Esporta — personal profile". */
function captionFor(name: ScreenshotName) {
  const label = screenshotAlt[name]
    .replace(/^Esporta /, "")
    .replace(/Esporta /, "— ");
  return `Esporta — ${label.charAt(0).toLowerCase()}${label.slice(1)}`;
}


/**
 * Shared layout for the FOR PLAYERS / FOR TEAMS sections (PRD §21–22).
 * With two screenshots they render as an offset composition on desktop;
 * a single screenshot renders like the rest of the showcase.
 */
export function AudienceSection({
  id,
  eyebrow,
  statements,
  copy,
  points,
  cta,
  screenshots,
  visualFirst,
}: AudienceSectionProps) {
  const [primary, secondary] = screenshots;

  return (
    <section id={id} className="relative scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className={visualFirst ? "order-2 lg:order-1" : "order-1"}>
            <div>
              <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                <span aria-hidden className="h-px w-6 bg-accent/60" />
                {eyebrow}
              </p>
              <h2 className="mt-5 text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-white">
                {statements.map((statement, index) => (
                  <span
                    key={statement}
                    className={`block ${
                      index === statements.length - 1 ? "text-accent" : ""
                    }`}
                  >
                    {statement}
                  </span>
                ))}
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-muted">
                {copy}
              </p>
              <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-ink sm:text-[15px]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <ButtonLink href={cta.href} variant="secondary" size="lg">
                  {cta.label}
                  <span aria-hidden>→</span>
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal
            className={`relative ${
              visualFirst ? "order-1 lg:order-2" : "order-2"
            }`}
          >
            <div
              aria-hidden
              className="glow-accent-soft absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
            {secondary ? (
              /* Offset pair composition */
              <div className="mx-auto flex max-w-[34rem] items-end justify-center">
                <div className="relative z-10 -rotate-2">
                  <PhoneFrame size="sm" caption={`Esporta — ${captionFor(primary)}`}>
                    <Screenshot name={primary} />
                  </PhoneFrame>
                </div>
                <div className="relative -ml-8 mb-[-1.5rem] rotate-2 sm:-ml-10">
                  <PhoneFrame size="sm" caption={`Esporta — ${captionFor(secondary)}`}>
                    <Screenshot name={secondary} />
                  </PhoneFrame>
                </div>
              </div>
            ) : (
              <PhoneFrame caption={`Esporta — ${captionFor(primary)}`}>
                <Screenshot name={primary} />
              </PhoneFrame>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
