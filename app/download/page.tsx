import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download Esporta for Android on Google Play. The iOS app is coming soon.",
  alternates: { canonical: "/download" },
};

const assurances = [
  "Official Google Play listing — package com.esports.esporta.",
  "No beta keys, no third-party mirrors, no early-access fees.",
  "The iOS app is in preparation and arriving soon.",
] as const;

export default function DownloadPage() {
  const isLive = site.googlePlayUrl !== "";

  return (
    <main>
      <PageHeader
        align="center"
        eyebrow="Download"
        title="Get Esporta."
        description="Esporta is available for Android on Google Play. The iOS app is coming soon."
      />

      <section className="pb-28 lg:pb-36">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-2 lg:order-1">
              <div
                aria-hidden
                className="glow-accent-soft absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full"
              />
              <PhoneFrame caption="The Esporta app — home">
                <Screenshot name="home" />
              </PhoneFrame>
            </Reveal>

            <Reveal className="order-1 lg:order-2">
              <div className="rounded-3xl bg-surface p-8 shadow-card sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
                  Official downloads
                </p>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {isLive
                    ? "Esporta is on Google Play."
                    : "Esporta is coming to Google Play."}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {isLive
                    ? "Download the app for Android from the official listing. The iOS version is in final preparation."
                    : "The official download link isn\u2019t live yet — when the Play Store listing goes live, this page becomes the direct download point. The iOS version is also on the way."}
                </p>

                <div className="mt-8 flex flex-wrap items-start gap-x-6 gap-y-5">
                  <StoreBadge store="googlePlay" />
                  <StoreBadge store="appStore" />
                </div>

                <ul className="mt-9 space-y-3 border-t border-white/5 pt-7">
                  {assurances.map((assurance) => (
                    <li
                      key={assurance}
                      className="flex items-start gap-3 text-sm text-ink-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {assurance}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-sm text-ink-muted">
                Questions about availability?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-accent transition-opacity hover:opacity-80"
                >
                  Contact us
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
