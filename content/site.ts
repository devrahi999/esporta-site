/**
 * Global site constants.
 * NOTE: `contactEmail` is a placeholder inbox — replace with the official
 * Esporta address before launch. `googlePlayUrl` points at the official
 * Play Store listing (package `com.esports.esporta`); `appStoreUrl` stays
 * empty until the iOS listing is live — the UI renders an honest
 * "coming soon" state instead of a dead link.
 */
export const site = {
  name: "Esporta",
  domain: "https://esporta.site",
  tagline: "The social ecosystem built for esports.",
  description:
    "Connect, create, discover and grow with Esporta, the social ecosystem built for esports.",
  contactEmail: "hello@esporta.site",
  /* Typed as string so availability checks (`!== ""`) stay valid. */
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.esports.esporta" as string,
  appStoreUrl: "" as string,
  copyright: "© 2026 Esporta. All rights reserved.",
} as const;
