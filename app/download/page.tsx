import { pageMetadata } from "@/content/metadata";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { Container } from "@/components/ui/Container";
import { FeatureIllustration } from "@/components/visuals/FeatureIllustration";
import { site } from "@/content/site";

export const metadata = pageMetadata("Download", "Download Esporta for Android from the official Google Play listing. The iOS app is coming soon.", "/download");

export default function DownloadPage() {
  const isLive = site.googlePlayUrl !== "";
  return (
    <main>
      <PageHeader eyebrow="Download" title="Your community. Closer." description="Take your esports identity, connections, and next opportunity with you." />
      <section className="pb-24 lg:pb-32">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="product-card p-6 sm:p-10">
              <p className="eyebrow">The Esporta app</p>
              <h2 className="mt-5 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                {isLive ? "Get Esporta for Android." : "Esporta is coming to Google Play."}
              </h2>
              <p className="mt-5 text-base leading-7 text-ink-muted">
                {isLive ? "Download from our official Google Play listing and find your place in the esports ecosystem." : "Our official download link will appear here when available."}
              </p>
              <div className="mt-8 flex flex-wrap items-start gap-x-7 gap-y-6">
                <StoreBadge store="googlePlay" />
                <StoreBadge store="appStore" />
              </div>
              <p className="mt-8 border-t border-line pt-6 text-sm leading-7 text-ink-muted">
                The iOS app is coming soon.<br />
                Questions about availability? <Link href="/contact" className="text-ink underline underline-offset-4 hover:text-accent">Contact us</Link>.
              </p>
            </div>
            <div className="product-card p-5 sm:p-8"><FeatureIllustration kind="identity" /></div>
          </div>
        </Container>
      </section>
    </main>
  );
}
