export type NavLink = {
  label: string;
  href: string;
};

/** Primary desktop navigation (PRD §09). */
export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
];

/** Mobile menu exposes the same links + Download (PRD §09). */
export const mobileNav: NavLink[] = [
  ...primaryNav,
  { label: "Download", href: site.googlePlayUrl },
];

export const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Download", href: site.googlePlayUrl, external: true },
      { label: "The App", href: "/#app" },
      { label: "Ecosystem", href: "/#ecosystem" },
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
      { label: "Child Safety Standards", href: "/safety-standards" },
    ],
  },
] as const;
import { site } from "@/content/site";
