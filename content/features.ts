import type { ScreenshotName } from "@/content/screenshots";

export type Feature = {
  /** Anchor id — also used on the /features page. */
  id: string;
  index: string;
  title: string;
  /** Short product message. */
  headline: string;
  body: string;
  bullets: string[];
  /** Real Esporta app screenshot shown with this feature. */
  screenshot: ScreenshotName;
  /** Alternating editorial rhythm: text first or visual first. */
  visualFirst: boolean;
};

/** Core feature set in PRD order (§17). */
export const features: Feature[] = [
  {
    id: "profiles",
    index: "01",
    title: "Esports Profiles",
    headline: "Build an identity around your game.",
    body: "An Esporta profile is more than a page — it is your esports identity. Represent your game, your role, your experience and your achievements in one place, built specifically for the esports community.",
    bullets: [
      "Represent your game and your role",
      "Show your experience and achievements",
      "Establish your presence in the community",
    ],
    screenshot: "personal_profile",
    visualFirst: false,
  },
  {
    id: "feed",
    index: "02",
    title: "Feed",
    headline: "Share what matters. Discover what moves the community.",
    body: "The Esporta feed is social, but esports-native. Post your progress, follow teams and creators, react to highlights and keep up with the people shaping your scene.",
    bullets: [
      "Posts built around esports content",
      "Follow players, teams and creators",
      "Reactions and community engagement",
    ],
    screenshot: "post",
    visualFirst: true,
  },
  {
    id: "shorts",
    index: "03",
    title: "Shorts",
    headline: "Watch. Create. Discover.",
    body: "Short-form content is where esports moments live. Publish vertical clips, discover plays from the community and put your best moments in front of the people who care.",
    bullets: [
      "Vertical, short-form esports video",
      "Discover clips across the community",
      "Create and publish in seconds",
    ],
    screenshot: "post_type",
    visualFirst: false,
  },
  {
    id: "teams",
    index: "04",
    title: "Teams",
    headline: "Give your team a real identity.",
    body: "Teams in Esporta are first-class members of the ecosystem — with their own identity, roster, game roles and achievements. Public for the community to see, manageable by the people you trust.",
    bullets: [
      "Team identity, crest and presence",
      "Rosters with defined game roles",
      "Team content and achievements",
      "Management access for team staff",
    ],
    screenshot: "team_profile",
    visualFirst: true,
  },
  {
    id: "recruitment",
    index: "05",
    title: "Recruitment",
    headline: "Where opportunity becomes visible.",
    body: "Teams can state exactly who they are looking for. Players, coaches and staff can discover relevant roles and apply directly. No noise — just the right people meeting the right teams.",
    bullets: [
      "Teams publish what they are looking for",
      "Discover roles relevant to you",
      "Apply and manage opportunities in one place",
    ],
    screenshot: "applications",
    visualFirst: false,
  },
  {
    id: "discovery",
    index: "06",
    title: "Discovery",
    headline: "Find the people and content relevant to you.",
    body: "Discovery connects your esports journey with the ecosystem around it — surfacing relevant people, content and opportunities based on your game, your role and what you care about.",
    bullets: [
      "Relevant people, not random accounts",
      "Content matched to your interests",
      "Opportunities aligned with your journey",
    ],
    screenshot: "home",
    visualFirst: true,
  },
];
