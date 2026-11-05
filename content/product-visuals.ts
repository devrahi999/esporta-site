type ApprovedScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit: "contain" | "cover";
};

type ProductSlot = {
  number: string;
  label: string;
  description: string;
  screenshot: ApprovedScreenshot;
};

/** User-supplied, approved Esporta screenshots in `public/`. */
export const productVisuals: Record<"profiles" | "feed" | "communities" | "post", ProductSlot> = {
  profiles: {
    number: "01",
    label: "Player Profile",
    description: "Your esports identity.",
    screenshot: { src: "/profile.png", alt: "Esporta player profile screen", width: 853, height: 1844, fit: "contain" },
  },
  feed: {
    number: "02",
    label: "Home Feed",
    description: "Discover and share your esports journey.",
    screenshot: { src: "/feed.png", alt: "Esporta home feed screen", width: 858, height: 1833, fit: "contain" },
  },
  communities: {
    number: "03",
    label: "Communities",
    description: "Connect with people who share your interests.",
    screenshot: { src: "/communities.png", alt: "Esporta communities discovery screen", width: 866, height: 1815, fit: "contain" },
  },
  post: {
    number: "04",
    label: "Create & Share",
    description: "Share your moments with the esports community.",
    screenshot: { src: "/post.png", alt: "Esporta create post screen", width: 859, height: 1831, fit: "contain" },
  },
};

export const productSlotOrder = ["profiles", "feed", "communities", "post"] as const;
export type ProductVisualName = keyof typeof productVisuals;
