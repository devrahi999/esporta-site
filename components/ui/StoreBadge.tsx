import Image from "next/image";
import { site } from "@/content/site";

/* Official store badge assets (public/store/). */
const badges = {
  googlePlay: {
    src: "/store/google-play.png",
    width: 815,
    height: 245,
    label: "Get it on Google Play",
  },
  appStore: {
    src: "/store/app-store.svg",
    width: 119.66407,
    height: 40,
    label: "Download on the App Store",
  },
} as const;

type Store = keyof typeof badges;

type StoreBadgeProps = {
  store: Store;
  className?: string;
};

/**
 * Official store badge. Links to the store listing when the URL is set in
 * `content/site.ts`; otherwise renders a dimmed badge with an honest
 * "Coming soon" label — never a dead link.
 */
export function StoreBadge({ store, className = "" }: StoreBadgeProps) {
  const badge = badges[store];
  const href = store === "googlePlay" ? site.googlePlayUrl : site.appStoreUrl;
  /* Local SVG bypasses the image optimizer (which disallows SVG). */
  const unoptimized = store === "appStore";

  if (!href) {
    return (
      <span className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
        <span
          aria-hidden
          className="inline-flex h-10 items-center opacity-40 grayscale"
        >
          <Image
            src={badge.src}
            alt=""
            width={badge.width}
            height={badge.height}
            unoptimized={unoptimized}
            className="h-10 w-auto"
          />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
          {store === "appStore" ? "iOS" : "Android"} coming soon
        </span>
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={badge.label}
       className={`inline-flex min-h-11 items-center transition-opacity hover:opacity-85 ${className}`}
    >
      <Image
        src={badge.src}
        alt={badge.label}
        width={badge.width}
        height={badge.height}
        unoptimized={unoptimized}
        sizes="140px"
        className="h-10 w-auto"
      />
    </a>
  );
}
