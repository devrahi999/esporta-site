import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use the Esporta app and website.",
  alternates: { canonical: "/terms" },
};

type Section = { heading: string; paragraphs: readonly string[] };

const sections: Section[] = [
  {
    heading: "1. Acceptance",
    paragraphs: [
      `These terms ("Terms") apply to the Esporta mobile app and the esporta.site website. By creating an account or using the service, you agree to these Terms. If you do not agree, please do not use Esporta.`,
    ],
  },
  {
    heading: "2. Accounts",
    paragraphs: [
      "You are responsible for your account, the accuracy of the information you provide and everything done through it. Provide truthful information, keep your credentials private and notify us of unauthorized access. You must meet the minimum age shown on the app store listing.",
    ],
  },
  {
    heading: "3. Community content",
    paragraphs: [
      "You keep ownership of the content you create in Esporta. By publishing it, you grant other members and us the non-exclusive rights needed to display and distribute it within the ecosystem (for example, in feeds and profiles).",
      "You are responsible for the content you post. Do not post anything you do not have the right to share, anything illegal, or anything that infringes someone else's rights — including copyrighted game or broadcast footage you do not have permission to use.",
    ],
  },
  {
    heading: "4. Conduct",
    paragraphs: [
      "Esporta is a community. Do not harass, threaten, impersonate or deliberately mislead other members. Do not attempt to break, scrape, overload or gain unauthorized access to the service, and do not use it for spam or scams.",
      "Recruitment posts must be genuine opportunities. Misleading recruitment, unpaid 'exposure' schemes presented as roles, or collecting other members' information under false pretenses is prohibited.",
    ],
  },
  {
    heading: "5. Teams and recruitment",
    paragraphs: [
      "Team pages, rosters and recruitment posts must accurately represent the team or opportunity. We may remove listings or accounts that misrepresent teams, roles or people. Esporta is a venue for connection; agreements you reach with other members are your own responsibility.",
    ],
  },
  {
    heading: "6. Intellectual property",
    paragraphs: [
      "The Esporta name, logo, design and code are owned by Esporta and protected by applicable law. Game titles, team names and trademarks of third parties that appear in the ecosystem belong to their respective owners; their appearance does not imply endorsement unless stated.",
    ],
  },
  {
    heading: "7. Moderation and enforcement",
    paragraphs: [
      "We may review reported content, remove content that breaks these Terms, restrict features or suspend accounts — with proportionate action and, where sensible, an explanation. Severe violations may result in immediate termination.",
    ],
  },
  {
    heading: "8. Availability and changes",
    paragraphs: [
      "We work to keep Esporta available and improving, but the service is provided 'as is' — features change, and we may modify or discontinue parts of the service. We may update these Terms as the product evolves; significant changes will be communicated in the app or on this page. Continued use after changes take effect means you accept the updated Terms.",
    ],
  },
  {
    heading: "9. Disclaimers and liability",
    paragraphs: [
      "To the fullest extent permitted by law, Esporta is not liable for indirect or consequential damages, or for content created by members or agreements made between members. Nothing in these Terms limits liability that cannot be limited under applicable law.",
    ],
  },
  {
    heading: "10. Contact",
    paragraphs: [
      `Questions about these Terms: ${site.contactEmail}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Terms of use."
        description="The ground rules for being part of the Esporta ecosystem."
      />

      <section className="pb-28">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col gap-12">
            <p className="text-sm text-ink-faint">Last updated: 2026</p>
            {sections.map((section) => (
              <article key={section.heading}>
                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15px] leading-relaxed text-ink-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
