import { Mail } from "lucide-react";
import Link from "next/link";
import { pageMetadata } from "@/content/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata = pageMetadata("Contact & Support", "Contact Esporta for account, profile, team, community, technical, and general support at info@esporta.site.", "/contact");

const supportTopics = [
  { title: "Account & Profile Support", copy: "Get help with account access, profile setup, and identity-related questions." },
  { title: "Teams & Communities", copy: "Need assistance with team profiles, community ownership, or connections? Contact our support team." },
  { title: "Technical Assistance", copy: "Experiencing an issue while using Esporta? Send us an email with a description of the problem." },
  { title: "Feedback & Suggestions", copy: "Have an idea that could make Esporta better? We’d love to hear from you." },
];

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Contact & support" title="Here to help. Let’s connect." description="Have a question, need assistance, or want to connect with the Esporta team? We’re here to help." />
      <section className="pb-24 lg:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <section aria-labelledby="email-support-heading" className="product-card visual-surface flex flex-col justify-between p-6 sm:p-10 lg:min-h-[32rem]">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-canvas"><Mail size={22} aria-hidden /></span>
                <p className="eyebrow mt-8">Direct support</p>
                <h2 id="email-support-heading" className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl">Email Support</h2>
                <p className="mt-5 max-w-lg text-base leading-8 text-ink-muted">Need help with your account, profile, teams, communities, or anything related to Esporta? Email us with the details.</p>
              </div>
              <address className="mt-10 not-italic">
                <a href={`mailto:${site.contactEmail}`} className="inline-flex min-h-12 max-w-full items-center rounded-full bg-accent px-6 py-3 font-medium text-canvas transition-colors hover:bg-brand-dim">
                  <span className="truncate">{site.contactEmail}</span>
                </a>
                <p className="mt-4 text-xs leading-6 text-ink-muted">Opens your email application. No message is sent through this website.</p>
              </address>
            </section>

            <section aria-labelledby="support-topics-heading">
              <p className="eyebrow">How we can help</p>
              <h2 id="support-topics-heading" className="mt-4 font-display text-2xl font-medium tracking-tight">Support topics</h2>
              <div className="mt-7 border-t border-line">
                {supportTopics.map((topic, index) => (
                  <article key={topic.title} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-6">
                    <span className="pt-1 text-xs text-lime">0{index + 1}</span>
                    <div><h3 className="text-sm font-medium sm:text-base">{topic.title}</h3><p className="mt-2 text-sm leading-7 text-ink-muted">{topic.copy}</p></div>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
                <Link href="/account-deletion" className="text-link">Account deletion</Link>
                <Link href="/safety-standards" className="text-link">Child Safety Standards</Link>
              </div>
            </section>
          </div>
        </Container>
      </section>
    </main>
  );
}
