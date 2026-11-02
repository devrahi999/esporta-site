import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { site } from "@/content/site";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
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
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${notoSans.variable} min-h-dvh bg-black font-sans text-white antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
