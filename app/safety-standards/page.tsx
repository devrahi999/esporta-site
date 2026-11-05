import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

const title = "Child Safety Standards | Esporta";
const description =
  "Read Esporta's child safety standards, including our prohibition of CSAE and CSAM, reporting channels, enforcement approach, and safety contact.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/safety-standards" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: `${site.domain}/safety-standards`,
  },
  twitter: { card: "summary_large_image", title, description },
};

function PolicySection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2
        id={`${id}-heading`}
        className="text-xl font-bold tracking-tight text-white sm:text-2xl"
      >
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-7 text-ink-muted">
        {children}
      </div>
    </section>
  );
}

function SafetyEmail() {
  return (
    <a
      href={`mailto:${site.contactEmail}`}
      className="break-words font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-white focus-visible:text-white"
    >
      {site.contactEmail}
    </a>
  );
}

const contents = [
  { id: "zero-tolerance", label: "Zero Tolerance for CSAE" },
  { id: "csam", label: "CSAM Is Strictly Prohibited" },
  { id: "reporting", label: "Reporting Child Safety Concerns" },
  { id: "response", label: "How Esporta Responds to Reports" },
  { id: "compliance", label: "Compliance with Child Safety Laws" },
  { id: "contact", label: "Child Safety Point of Contact" },
  { id: "updates", label: "Policy Updates" },
] as const;

export default function SafetyStandardsPage() {
  return (
    <main className="pb-24 pt-28 sm:pb-28 sm:pt-32">
      <Container>
        <article className="mx-auto max-w-3xl">
          <header className="border-b border-white/10 pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Legal &amp; Safety
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Esporta Child Safety Standards
            </h1>
            <p className="mt-5 text-sm text-ink-muted">
              Last updated: <time dateTime="2026-11-05">November 5, 2026</time>
            </p>
            <div className="mt-6 space-y-4 text-base leading-7 text-ink-muted">
              <p>
                Esporta is committed to maintaining a safe environment for
                everyone in the esports and gaming community. We have zero
                tolerance for child sexual abuse and exploitation (CSAE),
                including child sexual abuse material (CSAM). These standards
                explain prohibited conduct, how safety concerns can be reported,
                how Esporta responds to violations, and how to contact our child
                safety team.
              </p>
              <p>
                Esporta connects gamers, esports players, teams, communities,
                coaches, analysts, managers, and other esports participants.
                These standards apply to all users and all relevant
                user-generated content and interactions on Esporta. For these
                standards, a child or minor is anyone under 18 years of age.
              </p>
            </div>
          </header>

          <nav
            aria-label="On this page"
            className="my-10 rounded-2xl border border-white/10 bg-surface p-5 sm:p-6"
          >
            <p className="text-sm font-semibold text-white">On this page</p>
            <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {contents.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-2 text-sm leading-6 text-ink-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent focus-visible:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-12">
            <PolicySection id="zero-tolerance" heading="Zero Tolerance for CSAE">
              <p>
                Esporta strictly prohibits all forms of child sexual abuse and
                exploitation. Prohibited conduct includes, but is not limited to:
              </p>
              <ol className="list-decimal space-y-3 pl-6 marker:text-accent">
                <li>
                  Creating, uploading, sharing, requesting, possessing,
                  distributing, or linking to child sexual abuse material (CSAM).
                </li>
                <li>
                  Grooming or attempting to establish contact with a child for
                  sexual purposes.
                </li>
                <li>
                  Sexualization of minors through text, profiles, images, videos,
                  audio, illustrations, or other content.
                </li>
                <li>
                  Sextortion, blackmail, threats, or coercion involving a
                  child&apos;s intimate images or sexual material.
                </li>
                <li>
                  Child trafficking or advertising, soliciting, arranging, or
                  facilitating the sexual exploitation of children.
                </li>
                <li>
                  Encouraging, promoting, facilitating, or attempting to
                  facilitate child sexual abuse or exploitation.
                </li>
                <li>
                  Using Esporta&apos;s profiles, posts, media, communities,
                  comments, or other available communication features to
                  facilitate any such conduct.
                </li>
              </ol>
              <p>
                These rules apply to every user and to all relevant content and
                interactions, regardless of where on Esporta the conduct occurs.
              </p>
            </PolicySection>

            <PolicySection id="csam" heading="CSAM Is Strictly Prohibited">
              <p>
                Esporta does not allow child sexual abuse material in any form.
                This includes real-world and computer-generated visual depictions
                involving the sexual abuse or exploitation of minors.
              </p>
              <p>
                Users must never create, request, upload, share, distribute,
                link to, or otherwise facilitate access to such material.
              </p>
            </PolicySection>

            <PolicySection
              id="reporting"
              heading="Reporting Child Safety Concerns"
            >
              <p>
                If you encounter suspected CSAE, CSAM, grooming, exploitation, or
                other child safety concerns on Esporta, please report them using
                either of the following channels.
              </p>
              <h3 className="pt-2 text-lg font-semibold text-white">
                In-App Reporting
              </h3>
              <p>
                Use the reporting mechanism available within the Esporta
                application to report concerning accounts or content. Report
                suspicious profiles, posts, media, or other interactions through
                the app&apos;s reporting functionality.
              </p>
              <h3 className="pt-2 text-lg font-semibold text-white">
                Email Reporting
              </h3>
              <p>
                Contact <SafetyEmail /> to report suspected CSAE, CSAM, grooming,
                exploitation, or any other child safety concern. You can email
                us without signing in to Esporta.
              </p>
              <p>
                Include the relevant username or content identifier, if known,
                and a brief description of your concern. Do not download,
                attach, or forward suspected CSAM when making a report.
              </p>
            </PolicySection>

            <PolicySection
              id="response"
              heading="How Esporta Responds to Reports"
            >
              <p>
                Esporta reviews and assesses child safety reports appropriately,
                taking into account the available information, the severity of
                the concern, and applicable legal obligations.
              </p>
              <ul className="list-disc space-y-3 pl-6 marker:text-accent">
                <li>
                  Content found to violate these standards may be removed or
                  restricted.
                </li>
                <li>
                  Accounts involved in violations may be suspended, restricted,
                  or permanently terminated depending on the severity of the
                  violation.
                </li>
                <li>
                  Esporta may take additional action against attempts to evade
                  enforcement.
                </li>
                <li>
                  Relevant information and records may be preserved securely
                  where legally appropriate and necessary.
                </li>
                <li>
                  Confirmed CSAM will be handled in accordance with applicable
                  laws and reporting obligations, including reporting to the
                  National Center for Missing &amp; Exploited Children (NCMEC)
                  or the appropriate regional authority where required.
                </li>
                <li>
                  Esporta will cooperate with relevant law enforcement and child
                  protection authorities as required by applicable laws.
                </li>
              </ul>
            </PolicySection>

            <PolicySection
              id="compliance"
              heading="Compliance with Child Safety Laws"
            >
              <p>
                Esporta is committed to complying with applicable child safety
                laws and regulations. When Esporta obtains knowledge of suspected
                or confirmed child sexual abuse or exploitation, it will take
                appropriate action consistent with these published standards and
                its applicable legal obligations.
              </p>
              <p>
                This includes meeting applicable reporting requirements and
                cooperating with relevant law enforcement and child protection
                authorities as required by law.
              </p>
            </PolicySection>

            <div className="rounded-2xl border border-accent/25 bg-surface p-5 sm:p-8">
              <PolicySection id="contact" heading="Child Safety Point of Contact">
                <p>
                  Contact Esporta about child safety concerns and matters
                  relating to our CSAE/CSAM prevention standards and enforcement
                  practices.
                </p>
                <p>
                  <SafetyEmail />
                </p>
              </PolicySection>
            </div>

            <PolicySection id="updates" heading="Policy Updates">
              <p>
                Esporta may update these standards as its safety practices,
                platform features, and applicable legal requirements evolve.
                The latest version will be published on this page, with the
                last-updated date shown above.
              </p>
            </PolicySection>
          </div>
        </article>
      </Container>
    </main>
  );
}
