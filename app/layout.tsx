import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Esporta — The Esports Social Ecosystem",
    template: "%s — Esporta",
  },
  description: site.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/esporta_color.png", type: "image/png" }],
    apple: [{ url: "/esporta_color.png" }],
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.domain,
    title: "Esporta — The Esports Social Ecosystem",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Esporta — The Esports Social Ecosystem",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080A08",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${sora.variable} min-h-dvh bg-canvas font-sans text-ink antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-md bg-accent px-5 py-3 font-medium text-canvas focus:not-sr-only"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
