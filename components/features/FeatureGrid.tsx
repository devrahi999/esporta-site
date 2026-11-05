import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIllustration, type IllustrationKind } from "@/components/visuals/FeatureIllustration";

const cards: { id: string; title: string; copy: string; kind: IllustrationKind; href: string }[] = [
  { id: "players", title: "An identity built around your game.", copy: "Bring your games, roles, experience, and achievements together. Give people a way to know the player behind the name.", kind: "identity", href: "/features#profiles" },
  { id: "feed", title: "Your scene. A shared conversation.", copy: "Share esports content, follow players and creators, and discover the moments that matter to your community.", kind: "feed", href: "/features#feed" },
  { id: "teams", title: "Find your people. Build your team.", copy: "Establish your team’s identity, connect its members, and explore recruitment opportunities across the ecosystem.", kind: "teams", href: "/features#recruitment" },
  { id: "communities", title: "A place to belong in esports.", copy: "Take part in communities around shared esports interests. Connect through the games and conversations you care about.", kind: "community", href: "/features#communities" },
];

const labels = ["Esports identity", "Social feed", "Teams & recruitment", "Communities"];

export function FeatureGrid() {
  return (
    <section id="features" className="section-space scroll-mt-20 bg-secondary">
      <Container>
        <SectionHeading align="center" eyebrow="Made for your next move" title="Everything your esports journey needs." description="Your identity, your content, and your connections. Together in one focused ecosystem." />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {cards.map((card, index) => (
            <article id={card.id} key={card.id} className="product-card min-w-0 scroll-mt-24 p-5 sm:p-7 lg:p-8">
              <FeatureIllustration kind={card.kind} />
              <div id={card.id === "players" ? "profiles" : card.id === "teams" ? "recruitment" : undefined} className="pt-7">
                <p className="text-xs font-medium text-lime">{labels[index]}</p>
                <h3 className="mt-3 max-w-md text-xl font-medium leading-snug tracking-tight lg:text-2xl">{card.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted">{card.copy}</p>
                <Link href={card.href} className="text-link mt-4">Explore {labels[index].toLowerCase()}</Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
