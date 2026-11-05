/* ---------- For Players (PRD §21) ---------- */

export const playersSection = {
  heading: "For players",
  statements: ["Build your identity.", "Show your skills.", "Find your next opportunity."],
  copy: "Esporta gives players a home that actually understands esports — where your profile, your content and your ambitions live together.",
  points: [
    "Create your esports profile",
    "Display your games and roles",
    "Share your journey through content",
    "Connect with players and teams",
    "Discover teams and opportunities",
  ],
  cta: { label: "Explore Esporta", href: "/features" },
} as const;

/* ---------- For Teams (PRD §22) ---------- */

export const teamsSection = {
  heading: "For teams",
  statements: ["Build your roster.", "Manage your team.", "Find the people you need."],
  copy: "From identity to recruitment, Esporta gives teams the structure to present themselves professionally — and the reach to find the right people.",
  points: [
    "Team profile and identity",
    "Roster with defined game roles",
    "Achievements and team content",
    "Recruitment posts for open roles",
    "Management access for team staff",
  ],
  cta: { label: "See the app", href: "#app" },
} as const;

/* ---------- Recruitment (PRD §23) ---------- */

export const recruitmentSection = {
  leadLines: ["More than content.", "More than followers."],
  statementLines: ["Find people.", "Find teams.", "Find opportunities."],
  copy: "Esporta connects social activity with opportunity. Teams state what they need, the community responds — players, coaches, analysts and staff, all in one ecosystem.",
  roles: ["IGL", "Support", "Sniper", "Coach"],
  cta: { label: "Explore features", href: "/features" },
} as const;

/* ---------- How Esporta works (PRD §24) ---------- */

export const howItWorks = {
  heading: "How Esporta works",
  steps: [
    { number: "01", title: "Create", description: "Create your esports identity." },
    { number: "02", title: "Connect", description: "Connect with the community." },
    {
      number: "03",
      title: "Discover",
      description: "Discover content, people and opportunities.",
    },
    { number: "04", title: "Grow", description: "Build your presence in esports." },
  ],
} as const;

/* ---------- Why Esporta (PRD §25) ---------- */

export const whyEsporta = {
  heading: "Why Esporta",
  statement: "Designed around how esports communities connect, create and grow.",
  principles: [
    {
      title: "Esports-first",
      description: "Built for esports from day one — not a generic platform adapted to it.",
    },
    {
      title: "Identity-centric",
      description: "Every experience starts with who you are in esports.",
    },
    {
      title: "Community-driven",
      description:
        "Shaped around players, teams, coaches, managers, analysts and creators.",
    },
    {
      title: "Built for opportunity",
      description: "Designed to connect talent with the teams that need it.",
    },
  ],
} as const;

/* ---------- The Esporta Difference (PRD §26) ---------- */

export const difference = {
  heading: "The Esporta difference",
  statements: [
    { lead: "Social,", rest: "but for esports." },
    { lead: "Identity,", rest: "not just a profile." },
    { lead: "Teams,", rest: "not just followers." },
    { lead: "Opportunities,", rest: "not just content." },
    { lead: "Discovery,", rest: "not just a feed." },
  ],
} as const;

/* ---------- Final CTA (PRD §27) ---------- */

export const finalCta = {
  headingLines: ["Ready to enter", "the Esporta", "ecosystem?"],
  primaryCta: { label: "Get Esporta", href: site.googlePlayUrl },
  secondaryCta: { label: "Explore features", href: "/features" },
} as const;
import { site } from "@/content/site";
