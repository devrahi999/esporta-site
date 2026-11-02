export type NavLink = {
  label: string;
  href: string;
};

/** Primary desktop navigation (PRD §09). */
export const primaryNav: NavLink[] = [
  { label: "Features", href: "/features" },
  { label: "Players", href: "/#players" },
  { label: "Teams", href: "/#teams" },
  { label: "About", href: "/about" },
];

/** Mobile menu exposes the same links + Download (PRD §09). */
export const mobileNav: NavLink[] = [
  ...primaryNav,
  { label: "Download", href: "/download" },
];

export const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Download", href: "/download" },
      { label: "The App", href: "/#app" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Account Deletion Policy", href: "/account-deletion" },
    ],
  },
] as const;
