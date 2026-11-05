import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  href?: string;
  className?: string;
  /** Render the compact brand mark instead of the full wordmark. */
  markOnly?: boolean;
};

/**
 * Real Esporta brand assets:
 * - `/esporta_text_logo.png` — the official wordmark (3264×790)
 * - `/esporta_color.png` — the official brand mark (3264×3264)
 * The logo asset itself is never recolored — it stays visually authentic.
 */
export function Logo({ href = "/", className = "", markOnly = false }: LogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center transition-opacity hover:opacity-90 ${className}`}
      aria-label="Esporta — home"
    >
      {markOnly ? (
        <Image
          src="/esporta_color.png"
          alt="Esporta"
          width={3264}
          height={3264}
          className="h-8 w-auto"
          sizes="32px"
          loading="eager"
        />
      ) : (
        <Image
          src="/esporta_text_logo.png"
          alt="Esporta"
          width={3264}
          height={790}
          className="h-7 w-auto sm:h-8"
          sizes="(max-width: 640px) 116px, 132px"
          loading="eager"
        />
      )}
    </Link>
  );
}
