import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualFrame } from "@/components/visuals/VisualFrame";
import { ActivityChart } from "@/components/visuals/ActivityChart";

const advantages = [
  ["Identity with context", "Your games, roles, and experience tell a story the esports community understands."],
  ["Connections with purpose", "Discover people, teams, and opportunities in the same space as your content."],
  ["A shared esports culture", "Participate in communities built around the interests that bring you together."],
];

export function WhyEsporta() {
  return (
    <section id="why-esporta" className="section-space scroll-mt-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading eyebrow="The ecosystem advantage" title="Built around what brings you together." description="An esports-first space gives your identity, your connections, and your ambitions a common home." />
            <dl className="mt-8 space-y-6">
              {advantages.map(([title, copy]) => (
                <div key={title} className="border-t border-line pt-5">
                  <dt className="text-sm font-medium">{title}</dt>
                  <dd className="mt-2 text-sm leading-7 text-ink-muted">{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <VisualFrame label="A connected journey · Conceptual illustration, not platform data" className="product-card visual-surface p-6 sm:p-9">
            <p className="text-sm font-medium">Room for your next chapter.</p>
            <div aria-hidden="true" className="my-8">
              <svg viewBox="0 0 420 180" fill="none" className="w-full text-accent">
                <path d="M0 150C40 150 40 115 80 120S130 145 170 90S230 100 270 70S340 85 420 20V180H0Z" fill="currentColor" fillOpacity="0.12" />
                <path d="M0 150C40 150 40 115 80 120S130 145 170 90S230 100 270 70S340 85 420 20" pathLength="1" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="draw-line" />
                <circle cx="270" cy="70" r="8" fill="#a5f45a" stroke="#141914" strokeWidth="3" />
              </svg>
              <div className="mt-4 flex justify-between gap-2 text-[11px] text-ink-muted"><span>Identity</span><span>Connection</span><span>Opportunity</span></div>
            </div>
            <div className="border-t border-line pt-6">
              <p className="text-xs text-ink-muted">Different paths. A shared community.</p>
              <ActivityChart className="mt-4" />
            </div>
          </VisualFrame>
        </div>
      </Container>
    </section>
  );
}
