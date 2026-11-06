import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/content/site";
import {
  DiscordIcon,
  FacebookIcon,
  GooglePlayIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
} from "@/components/socials/SocialIcons";

export const metadata: Metadata = {
  title: { absolute: "Esporta Socials | Official Links" },
  description: "Official Esporta links: Google Play app, Discord community, Facebook, Instagram, TikTok, and X.",
  alternates: { canonical: "/socials" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Esporta Socials | Official Links",
    description: "Official Esporta links: Google Play app, Discord community, Facebook, Instagram, TikTok, and X.",
    url: `${site.domain}/socials`,
    images: [{ url: `${site.domain}/opengraph-image`, width: 1200, height: 630, alt: "Esporta — Official links" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Esporta Socials | Official Links",
    description: "Official Esporta links: Google Play app, Discord community, Facebook, Instagram, TikTok, and X.",
    images: [`${site.domain}/opengraph-image`],
  },
};

const socialProfiles = [
  { name: "Facebook", href: "https://www.facebook.com/esporta.esp", Icon: FacebookIcon },
  { name: "Instagram", href: "https://www.instagram.com/_esporta", Icon: InstagramIcon },
  { name: "X", href: "https://x.com/esporta_", Icon: XIcon },
  { name: "TikTok", href: "https://www.tiktok.com/@_esporta", Icon: TikTokIcon },
  { name: "Discord", href: "https://discord.gg/MBq7vfvkqh", Icon: DiscordIcon },
] as const;

type LinkCard = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  primary?: boolean;
};

const linkCards: LinkCard[] = [
  {
    title: "Explore Esporta",
    description: "Discover the esports ecosystem.",
    href: "https://esporta.site",
    icon: <Image src="/esporta_color.png" alt="" width={48} height={48} sizes="48px" className="h-6 w-6 shrink-0" loading="lazy" />,
  },
  {
    title: "Get Esporta — Google Play",
    description: "Join the esports community on Android.",
    href: "https://play.google.com/store/apps/details?id=com.esporta.esporta",
    icon: <GooglePlayIcon className="h-6 w-6 shrink-0" />,
    primary: true,
  },
  {
    title: "Join Esporta on Discord",
    description: "Connect with the Esporta community.",
    href: "https://discord.gg/MBq7vfvkqh",
    icon: <DiscordIcon className="h-6 w-6 shrink-0" />,
  },
  {
    title: "Esporta on Facebook",
    description: "Follow the official page.",
    href: "https://www.facebook.com/esporta.esp",
    icon: <FacebookIcon className="h-6 w-6 shrink-0" />,
  },
  {
    title: "Esporta on Instagram",
    description: "See Esporta moments.",
    href: "https://www.instagram.com/_esporta",
    icon: <InstagramIcon className="h-6 w-6 shrink-0" />,
  },
  {
    title: "Esporta on TikTok",
    description: "Watch the latest clips.",
    href: "https://www.tiktok.com/@_esporta",
    icon: <TikTokIcon className="h-6 w-6 shrink-0" />,
  },
  {
    title: "Esporta on X",
    description: "Latest updates from the team.",
    href: "https://x.com/esporta_",
    icon: <XIcon className="h-6 w-6 shrink-0" />,
  },
] satisfies LinkCard[];

export default function SocialsPage() {
  return (
    <main id="main-content" className="socials-surface min-h-dvh">
      <div aria-hidden className="socials-hairline" />
      <div className="mx-auto flex w-full max-w-[26.5rem] flex-col items-center px-5 pb-16 pt-16 sm:pt-20">
        <Image
          src="/esporta_color.png"
          alt="Esporta"
          width={3264}
          height={3264}
          priority
          sizes="96px"
          className="socials-logo-glow h-24 w-24 rounded-3xl"
        />

        <div className="mt-6 flex items-center gap-1.5">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Esporta</h1>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-lime">
            Official
          </span>
        </div>
        <p className="mt-2 text-sm font-medium text-ink-muted">@esporta</p>
        <p className="mt-4 max-w-[21rem] text-center text-sm leading-7 text-ink-muted">
          The social ecosystem built for esports. Connect with players, discover talent, build teams, and grow your esports identity.
        </p>

        <ul aria-label="Esporta social profiles" className="mt-7 flex items-center gap-3">
          {socialProfiles.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Esporta on ${name}`}
                className="social-icon-link"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>

        <nav aria-label="Esporta official links" className="mt-10 w-full space-y-3">
          {linkCards.map((card) => (
            <a
              key={card.href}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-link-card ${card.primary ? "social-link-card--primary" : ""}`}
            >
              <span aria-hidden className="social-link-card__icon">{card.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-snug text-ink">{card.title}</span>
                <span className="mt-1 block text-xs leading-5 text-ink-muted">{card.description}</span>
              </span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4 shrink-0 text-ink-muted">
                <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
        </nav>

        <div className="mt-14 flex items-center gap-2 text-xs text-ink-muted">
          <Image src="/esporta_color.png" alt="" width={48} height={48} sizes="20px" className="h-5 w-5" loading="lazy" />
          <span>Powered by Esporta</span>
        </div>
      </div>
    </main>
  );
}
