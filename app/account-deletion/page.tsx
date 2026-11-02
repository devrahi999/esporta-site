import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Account Deletion Policy",
  description:
    "Learn how to request deletion of an Esporta Personal Account, what is deleted, the 30-day recovery period, and the limited records Esporta may retain.",
  alternates: { canonical: "/account-deletion" },
};

type Section = { heading: string; paragraphs: readonly string[] };

const sections: Section[] = [
  {
    heading: "1. Overview",
    paragraphs: [
      "This Account Deletion Policy explains how you can request deletion of your Esporta Personal Account and the profiles and data associated with that account.",
      "Account deletion is different from signing out, temporarily losing access, or having an account suspended. A completed deletion permanently removes the account and the account-owned data described below, subject only to the limited retention described in this policy.",
    ],
  },
  {
    heading: "2. How to request account deletion",
    paragraphs: [
      "In the Esporta app, open your Personal Profile, then go to Settings, Security, and Delete Account. The Delete Account option is available for the main Personal Account and is not shown as a secondary-profile setting.",
      "If you no longer have the app installed, you can use Esporta's external account deletion request page. The external process verifies control of the email address associated with the account before accepting a request.",
      "You can start the external deletion process at https://app.esporta.site/delete-account.",
    ],
  },
  {
    heading: "3. Identity verification",
    paragraphs: [
      "Before a deletion request is accepted, Esporta requires verification that the request is being made by the account owner. Depending on the security methods configured for the account, verification may use the current password, an authenticator code, or a short-lived email verification code.",
      "Verification codes are single-use and expire. Esporta applies request limits and other safeguards to reduce abuse and does not accept a client-side verification flag as proof of ownership.",
    ],
  },
  {
    heading: "4. Community ownership must be transferred",
    paragraphs: [
      "A Personal Account cannot be deleted while the main Personal Profile or any secondary profile created under that account still owns a Community.",
      "Before submitting a request, ownership of every such Community must be transferred to another eligible owner. Esporta checks the complete account profile hierarchy, not only the currently active profile.",
      "Transferred Communities remain available under their new owner. Esporta does not delete a Community merely because the deleted account previously owned or participated in it.",
    ],
  },
  {
    heading: "5. Review and pending status",
    paragraphs: [
      "After a valid request is submitted, it enters a pending-review state. The account remains usable while the request is pending and submission alone does not immediately deactivate the account.",
      "Authorized account-management administrators can review the request, confirm that Community ownership requirements are satisfied, and begin deactivation. Pending review is not intended to become an indefinite barrier to deletion.",
    ],
  },
  {
    heading: "6. Deactivation and the 30-day recovery period",
    paragraphs: [
      "When the request is approved, the Personal Account and its account-owned secondary profiles are deactivated. Existing sessions are revoked and normal access, posting, uploads, and profile interactions are blocked.",
      "The account's data and media are preserved during a 30-day recovery period. During this period, an authorized administrator may restore the original account and its associated profiles and cancel the scheduled deletion.",
      "The 30-day period begins on the date of deactivation, not on the date the request was submitted. Temporary deactivation is not represented as completed account deletion.",
    ],
  },
  {
    heading: "7. Data permanently deleted",
    paragraphs: [
      "When permanent deletion is completed, Esporta deletes the root Personal Account, the main Personal Profile, and secondary profiles owned by that account.",
      "Account-owned data deleted where applicable includes posts, Shorts, Community posts authored by the account's profiles, comments, replies, reactions, likes, saved posts, follows, memberships, notifications, settings, device tokens, sessions, authentication credentials, MFA information, avatars, cover images, uploaded photos, videos, and related profile metadata.",
      "Esporta also removes eligible account-owned media from its storage and video providers, including Cloudflare R2 objects, Cloudflare Stream videos, and other account-owned storage objects recorded by the Service.",
    ],
  },
  {
    heading: "8. Data belonging to other users",
    paragraphs: [
      "Esporta limits deletion to data owned by the account being deleted. The deletion process is not intended to remove another user's account, profile, content, or media merely because that user interacted with the deleted account.",
      "Communities transferred to another owner remain intact. Content and relationships belonging to unrelated users are preserved. Shared resources that remain validly referenced by another account or Community are not removed as exclusive account-owned media.",
    ],
  },
  {
    heading: "9. Processing and temporary failures",
    paragraphs: [
      "Permanent deletion is processed as a controlled background operation. External storage, video, database, and authentication cleanup may occur in stages.",
      "If a required provider operation temporarily fails, Esporta records the failure and retries the cleanup. The account is not reported as permanently deleted while required cleanup remains incomplete.",
      "Permanent deletion cannot be undone after the required cleanup stages have completed.",
    ],
  },
  {
    heading: "10. Limited retention",
    paragraphs: [
      "Esporta may retain a minimal deletion and security record when reasonably necessary to evidence that a request was processed, protect the Service, prevent fraud or abuse, resolve disputes, or comply with applicable legal obligations.",
      "A retained deletion record may include an internal request or job identifier, relevant timestamps, processing status, and an administrative action audit. Esporta does not retain deleted profile content or account-owned media as part of this minimal deletion record.",
      "Information may also remain temporarily in backups or provider systems where immediate removal is not technically practical, subject to applicable retention and deletion processes.",
    ],
  },
  {
    heading: "11. Questions and support",
    paragraphs: [
      `If you have questions about account deletion, cannot access the email associated with your account, or need help with an existing deletion request, contact Esporta at ${site.contactEmail}.`,
      "We may need to verify your identity or account ownership before discussing account-specific information or taking action on a request.",
    ],
  },
];

export default function AccountDeletionPolicyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Account deletion policy."
        description="How to request deletion, what happens during the recovery period, and what data is permanently removed."
      />

      <section className="pb-28">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-ink-faint">Last updated: November 2, 2026</p>
              <p className="text-[15px] leading-relaxed text-ink-muted">
                Ready to submit a request? Use the{" "}
                <Link
                  href="https://app.esporta.site/delete-account"
                  className="font-semibold text-brand transition-colors hover:text-brand-dim"
                >
                  external account deletion page
                </Link>
                .
              </p>
            </div>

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
