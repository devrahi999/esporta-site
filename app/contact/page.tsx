import type { Metadata } from "next";
import { Mail, MapPin, Timer } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Esporta team — general questions, partnerships, press and support.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "Email", value: site.contactEmail },
  { icon: MapPin, label: "Where we are", value: "Esports-first, everywhere." },
  { icon: Timer, label: "Response time", value: "We read everything. We reply when it matters." },
] as const;

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Talk to Esporta."
        description="Partnerships, press, feedback or a question about the app — this reaches the team directly."
      />

      <section className="pb-28 lg:pb-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <Reveal>
              <div className="rounded-3xl bg-surface p-7 shadow-card sm:p-10">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="flex flex-col gap-4">
                {details.map((detail) => (
                  <li
                    key={detail.label}
                    className="flex items-start gap-4 rounded-3xl bg-surface p-6 shadow-card"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                      <detail.icon className="h-4.5 w-4.5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                        {detail.label}
                      </p>
                      <p className="mt-1.5 text-[15px] font-medium text-white">
                        {detail.value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 px-2 text-xs leading-relaxed text-ink-faint">
                {site.contactEmail} is our official inbox. We will never ask for
                your account credentials over email.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
