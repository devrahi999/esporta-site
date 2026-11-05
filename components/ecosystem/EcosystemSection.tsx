import { ecosystemGroups } from "@/content/ecosystem";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConnectedNodes } from "@/components/visuals/ConnectedNodes";
import { VisualFrame } from "@/components/visuals/VisualFrame";

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-space scroll-mt-20 border-t border-line">
      <Container>
        <SectionHeading align="center" eyebrow="The ecosystem" title={<>One ecosystem.<br />Every role in esports.</>} description="Different roles. Shared ambition. A place for the people who make esports happen." />
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <VisualFrame label="Connected by esports · Conceptual illustration" className="product-card visual-surface mx-auto w-full max-w-md p-6">
            <ConnectedNodes className="mx-auto aspect-square w-full max-w-72 text-lime" />
          </VisualFrame>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {ecosystemGroups.map((group) => (
              <li key={group.title} className="border-t border-line pt-5">
                <h3 className="text-lg font-medium tracking-tight">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{group.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
