/**
 * Real Esporta app screenshot registry. Filenames match /public/screenshots.
 * `alt` text describes what the screenshot actually shows — nothing invented.
 */
export const screenshotAlt = {
  home: "Esporta home feed",
  post: "Esporta post view",
  post_type: "Esporta post composer — choosing a post type",
  personal_profile: "Esporta personal profile",
  profiles_sheet: "Esporta profiles sheet — switching between profiles",
  team_profile: "Esporta team profile",
  roster: "Esporta team roster",
  applications: "Esporta recruitment applications",
  dashboard: "Esporta team management dashboard",
  verified: "Esporta verified profile",
} as const;

export type ScreenshotName = keyof typeof screenshotAlt;
