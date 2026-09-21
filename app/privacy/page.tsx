import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Esporta handles information: what we collect, why we collect it and the choices you have.",
  alternates: { canonical: "/privacy" },
};

type Section = { heading: string; paragraphs: readonly string[] };

const sections: Section[] = [
  {
    heading: "1. Overview",
    paragraphs: [
      `This policy explains how Esporta ("Esporta", "we", "us") handles information in connection with the Esporta mobile app and the esporta.site website. Esporta is designed as a social ecosystem: some information you add — your esports profile, teams, posts and recruitment activity — is intended to be visible to the community. We keep the handling of everything else as limited as we reasonably can.`,
      "This policy may be updated as the product evolves. Material changes will be announced in the app or on this page.",
    ],
  },
  {
    heading: "2. Information we handle",
    paragraphs: [
      "Account and profile information: the details you choose to provide when creating your esports identity, such as display name, games, roles, experience and achievements.",
      "Content you create: posts, media, team pages, roster information and recruitment posts you publish in the app.",
      "Technical information: standard device and usage data required to operate, secure and improve the service (for example, to prevent abuse and fix errors).",
      "Contact information: if you email us, we handle your address and message only to respond.",
    ],
  },
  {
    heading: "3. How information is used",
    paragraphs: [
      "To operate the ecosystem: show your profile, content and team pages to other members; power discovery, feeds and recruitment.",
      "To keep the community safe: detect spam, impersonation and abuse, and enforce our terms.",
      "To communicate with you about your account and, where permitted, about Esporta news you have opted into.",
      "We do not sell personal information.",
    ],
  },
  {
    heading: "4. What is public by design",
    paragraphs: [
      "Esporta is a community platform. Profiles, posts, team pages and recruitment posts you publish are visible to other members according to the privacy options available in the app. Treat content you publish as public. Recruitment posts, in particular, are intended for wide visibility.",
    ],
  },
  {
    heading: "5. Third-party services",
    paragraphs: [
      "We use a small number of infrastructure providers to run the service (hosting, storage, delivery). App distribution is handled through Google Play, which applies its own terms and privacy practices.",
      "We do not share your personal information with third parties for their own marketing purposes.",
    ],
  },
  {
    heading: "6. Data retention",
    paragraphs: [
      "We retain information for as long as your account is active or as needed to provide the service. If you delete your account or content, we remove it from the live service and from backups within a reasonable operational period, except where retention is required by law.",
    ],
  },
  {
    heading: "7. Your choices and rights",
    paragraphs: [
      "You can access and edit your profile and content in the app at any time, and request deletion of your account. Depending on where you live, you may have additional rights regarding your personal information, such as access, correction, deletion and objection.",
      `To exercise any right or ask a question about your data, contact us at ${site.contactEmail}.`,
    ],
  },
  {
    heading: "8. Children",
    paragraphs: [
      "Esporta is not directed at children. Minimum age requirements follow the age rating shown on the Google Play listing and applicable law. If we learn an account belongs to someone below the required age, we will remove it.",
    ],
  },
  {
    heading: "9. Security",
    paragraphs: [
      "We apply technical and organizational measures appropriate to a consumer social service to protect information against unauthorized access, loss or misuse. No system is perfectly secure; please use a unique password and be mindful of what you share publicly.",
    ],
  },
  {
    heading: "10. Contact",
    paragraphs: [
      `Questions about this policy or about your data can be sent to ${site.contactEmail}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Privacy policy."
        description="What we handle, why, and the choices you have."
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
