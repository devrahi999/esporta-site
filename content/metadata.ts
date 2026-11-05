import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} — Esporta`,
      description,
      url: `${site.domain}${path}`,
      images: [{ url: `${site.domain}/opengraph-image`, width: 1200, height: 630, alt: "Esporta — Your esports world. Connected." }],
    },
    twitter: { card: "summary_large_image", title: `${title} — Esporta`, description, images: [`${site.domain}/opengraph-image`] },
  };
}
