import { Container } from "@/components/ui/Container";
import { FeatureIllustration } from "@/components/visuals/FeatureIllustration";
import type { Feature } from "@/content/features";
import { site } from "@/content/site";

export function FeatureShowcase({ features }: { features: Feature[] }) {
  return (
    <Container>
      <nav aria-label="Feature sections" className="mb-16 flex flex-wrap gap-x-7 gap-y-2 border-y border-line py-4">
        {features.map((feature) => (
          <a key={feature.id} href={`#${feature.id}`} className="text-link">{feature.title}</a>
        ))}
      </nav>
      <div className="space-y-16 lg:space-y-24">
        {features.map((feature) => (
          <article key={feature.id} id={feature.id} className="scroll-mt-24 border-t border-line pt-8 lg:pt-12">
            <div className={`grid grid-cols-1 gap-10 lg:gap-20 ${feature.visual ? "lg:grid-cols-2" : "lg:grid-cols-[1.6fr_1fr]"}`}>
              <div>
                <p className="eyebrow">{feature.index} / {feature.title}</p>
                <h2 className="mt-5 max-w-xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                  {feature.headline}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted">{feature.body}</p>
                {feature.visual && <ul className="mt-6 space-y-3">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm leading-7">
                      <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-ink-muted" />{bullet}
                    </li>
                  ))}
                </ul>}
                <a href={site.googlePlayUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-5">Get Esporta</a>
              </div>
              {feature.visual ? <div className="product-card self-center p-5 sm:p-7"><FeatureIllustration kind={feature.visual} /></div> : (
                <ul className="space-y-4 lg:pt-9">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="border-t border-line pt-4 text-sm leading-7 text-ink-muted">{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
