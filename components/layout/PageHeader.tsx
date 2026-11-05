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
    <header className="hero-surface pb-14 pt-32 sm:pb-20 lg:pt-44">
      <Container>
        <div
          className={`flex max-w-3xl flex-col ${
            centered ? "mx-auto items-center text-center" : "items-start"
          }`}
        >
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.045em]">
            {title}
          </h1>
          {description && (
            <p className={`mt-5 text-pretty text-base leading-relaxed text-ink-muted sm:text-lg ${centered ? "max-w-xl" : "max-w-2xl"}`}>
              {description}
            </p>
          )}
        </div>
      </Container>
    </header>
  );
}
