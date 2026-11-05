import type { ScreenshotName } from "@/content/screenshots";
import { site } from "@/content/site";

/* ---------- Hero (PRD §11–14) ---------- */

export const hero = {
  eyebrow: "Built for the esports community",
  headingLines: ["Where", "esports", "connect."],
  support: "The social ecosystem built for esports.",
  paragraph:
    "Connect with players, discover talent, build teams, showcase your journey and grow your esports identity.",
  primaryCta: { label: "Get Esporta", href: site.googlePlayUrl },
  secondaryCta: { label: "Explore the ecosystem", href: "#ecosystem" },
} as const;

/* ---------- Brand statement (PRD §15) ---------- */

export const brandStatement = {
  leadLines: ["Not another", "social app."],
  statementLines: ["An ecosystem", "built for", "esports."],
  copy: "Esporta brings players, teams, creators and esports opportunities together in one purpose-built ecosystem.",
} as const;

/* ---------- App showcase (PRD §19–20) ---------- */

export type ShowcaseStep = {
  title: string;
  description: string;
  /** Real Esporta app screenshot for this step. */
  screenshot: ScreenshotName;
};

export const appShowcase = {
  heading: "See Esporta in action.",
  subheading: "One ecosystem. Multiple experiences.",
  steps: [
    {
      title: "Your esports home",
      description:
        "The heart of the app — content, community and everything happening in your esports world, in one place.",
      screenshot: "home",
    },
    {
      title: "Your identity",
      description:
        "Your profile is your esports identity — game, role, experience and achievements, presented your way.",
      screenshot: "personal_profile",
    },
    {
      title: "Your team",
      description:
        "Explore team identities, rosters and achievements across the ecosystem — or manage your own.",
      screenshot: "team_profile",
    },
    {
      title: "Content that talks",
      description:
        "Post, react and keep the conversation going. Esports moments deserve more than a comment section.",
      screenshot: "post",
    },
    {
      title: "Opportunities",
      description:
        "See what teams are looking for and where your skills fit — recruitment woven into the ecosystem.",
      screenshot: "applications",
    },
    {
      title: "Team management",
      description:
        "Manage your roster, recruitment and team life from one dashboard — built for the people running the team.",
      screenshot: "dashboard",
    },
  ] as ShowcaseStep[],
} as const;
