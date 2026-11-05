/**
 * Global site constants.
 * Official store URLs are centralized here so every download CTA stays aligned.
 */
export const site = {
  name: "Esporta",
  domain: "https://esporta.site",
  tagline: "The social ecosystem built for esports.",
  description:
    "Connect, create, discover and grow with Esporta, the social ecosystem built for esports.",
  contactEmail: "info@esporta.site",
  /* Typed as string so availability checks (`!== ""`) stay valid. */
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.esporta.esporta" as string,
  appStoreUrl: "" as string,
  copyright: "© 2026 Esporta. All rights reserved.",
} as const;
