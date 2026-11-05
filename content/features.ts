import type { IllustrationKind } from "@/components/visuals/FeatureIllustration";

export type Feature = {
  /** Anchor id — also used on the /features page. */
  id: string;
  index: string;
  title: string;
  /** Short product message. */
  headline: string;
  body: string;
  bullets: string[];
  visual?: IllustrationKind;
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
    visual: "identity",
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
    visual: "feed",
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
      "Share your own esports moments",
    ],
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
    visual: "teams",
  },
  {
    id: "recruitment",
    index: "05",
    title: "Recruitment",
    headline: "Where opportunity becomes visible.",
    body: "Teams can share who they are looking for. Players, coaches, and staff can discover recruitment posts and explore their next opportunity in esports.",
    bullets: [
      "Teams publish what they are looking for",
      "Discover roles relevant to you",
      "Apply and manage opportunities in one place",
    ],
  },
  {
    id: "discovery",
    index: "06",
    title: "Discovery",
    headline: "Find the people and content relevant to you.",
    body: "There is a wider esports scene beyond the people you already know. Explore players, teams, creators, and their content to find new connections around the games you care about.",
    bullets: [
      "Explore esports profiles",
      "Discover content from the community",
      "Find teams and recruitment posts",
    ],
  },
  {
    id: "communities",
    index: "07",
    title: "Communities",
    headline: "A place to belong in esports.",
    body: "Connect through communities around shared esports interests. Share posts, join conversations, and get to know the people who make your scene what it is.",
    bullets: ["Connect around shared esports interests", "Take part in community conversations", "Discover players, teams, and creators"],
    visual: "community",
  },
];
