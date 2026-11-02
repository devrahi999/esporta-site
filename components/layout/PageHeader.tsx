import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

/** Compact hero used by secondary pages (features, download, about, legal). */
export function PageHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: PageHeaderProps) {
  const centered = align === "center";

  return (
    <section className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="glow-accent absolute -top-44 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full" />
      </div>
      <Container>
        <div
          className={`flex max-w-3xl flex-col ${
            centered ? "mx-auto items-center text-center" : "items-start"
          }`}
        >
          <Reveal y={16}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold uppercase leading-[1.04] tracking-tight text-white">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.16}>
              <p
                className={`mt-5 text-pretty text-base leading-relaxed text-ink-muted sm:text-lg ${
                  centered ? "max-w-xl" : "max-w-2xl"
                }`}
              >
                {description}
              </p>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
