import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualFrame } from "@/components/visuals/VisualFrame";

const steps = [
  { title: "Build your esports identity.", copy: "Start with your game, your role, and your story." },
  { title: "Discover your people.", copy: "Explore players, teams, and creators who share your interests." },
  { title: "Connect, share, and grow.", copy: "Take part in the community and find your next opportunity." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-space scroll-mt-20 border-y border-line bg-secondary">
      <Container>
        <SectionHeading align="center" eyebrow="How Esporta works" title="From identity to opportunity." description="Start with who you are. See where the connections take you." />
        <VisualFrame label="Your journey through the ecosystem" className="mt-12 lg:mt-16">
          <div className="relative">
            <svg viewBox="0 0 900 6" preserveAspectRatio="none" aria-hidden="true" className="absolute left-[16.66%] top-6 hidden h-1 w-2/3 text-accent md:block"><path d="M0 3H900" stroke="#283128" strokeWidth="6" /><path d="M0 3H900" pathLength="1" stroke="currentColor" strokeWidth="6" className="draw-line" /></svg>
            <ol className="grid gap-8 md:grid-cols-3 lg:gap-14">
              {steps.map((step, index) => (
                <li key={step.title} className="relative flex gap-5 md:block md:text-center">
                  <span className="relative z-10 mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent font-sans text-sm font-semibold text-canvas ring-8 ring-secondary">0{index + 1}</span>
                  {index < 2 && <span aria-hidden className="absolute bottom-[-2rem] left-[22px] top-12 w-1 rounded-full bg-surface-3 md:hidden" />}
                  <div>
                    <h3 className="text-base font-medium leading-7 tracking-tight md:mt-7 lg:text-lg">{step.title}</h3>
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-ink-muted">{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </VisualFrame>
      </Container>
    </section>
  );
}
