import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import type { Feature } from "@/content/features";

type FeatureShowcaseProps = {
  features: Feature[];
  ctaLabel?: string;
  ctaHref?: string;
};

/**
 * Premium alternating TEXT ⇄ VISUAL feature blocks (PRD §18), each backed by
 * a real Esporta app screenshot. Reused by the homepage and the /features page.
 */
export function FeatureShowcase({
  features,
  ctaLabel = "Get Esporta",
  ctaHref = "/download",
}: FeatureShowcaseProps) {
  return (
    <div className="flex flex-col gap-20 lg:gap-28">
      {features.map((feature) => (
        <article key={feature.id} id={feature.id} className="scroll-mt-24">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Text */}
              <Reveal
                className={`${
                  feature.visualFirst ? "order-2 lg:order-1" : "order-1"
                }`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                    {feature.index} — {feature.title}
                  </p>
                  <h3 className="mt-4 max-w-lg text-balance text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                    {feature.headline}
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-muted">
                    {feature.body}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {feature.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-ink sm:text-[15px]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <Check className="h-3 w-3" aria-hidden />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={ctaHref}
                    className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-85"
                  >
                    {ctaLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </Reveal>

              {/* Visual — real app screenshot */}
              <Reveal
                className={`relative ${
                  feature.visualFirst ? "order-1 lg:order-2" : "order-2"
                }`}
              >
                <div
                  aria-hidden
                  className="glow-accent-soft absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
                />
                <PhoneFrame caption={`Esporta — ${feature.title}`}>
                  <Screenshot name={feature.screenshot} />
                </PhoneFrame>
              </Reveal>
            </div>
          </Container>
        </article>
      ))}
    </div>
  );
}
