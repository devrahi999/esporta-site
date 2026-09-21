import Image from "next/image";
import type { ReactNode } from "react";
import { screenshotAlt, type ScreenshotName } from "@/content/screenshots";

/* Real Esporta app screenshots: 1839×3840 (all identical) */
const SHOT_W = 1839;
const SHOT_H = 3840;

type ScreenshotProps = {
  name: ScreenshotName;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/** Real app screenshot rendered at its native aspect ratio inside a frame. */
export function Screenshot({
  name,
  priority = false,
  sizes = "(max-width: 640px) 82vw, 320px",
  className = "",
}: ScreenshotProps) {
  return (
    <Image
      src={`/screenshots/${name}.png`}
      alt={screenshotAlt[name]}
      width={SHOT_W}
      height={SHOT_H}
      priority={priority}
      sizes={sizes}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
  caption?: string;
  /** sm: offset pairs / supporting visuals. lg: hero. */
  size?: "sm" | "md" | "lg";
};

/**
 * Device frame for the product showcase. Real Esporta screenshots fill the
 * screen area at their native 1839:3840 aspect ratio — no cropping, no
 * distortion, no invented UI.
 */
export function PhoneFrame({
  children,
  className = "",
  caption,
  size = "md",
}: PhoneFrameProps) {
  const maxWidth =
    size === "lg"
      ? "max-w-[20.5rem] sm:max-w-[23rem]"
      : size === "sm"
        ? "max-w-[13rem] sm:max-w-[15rem]"
        : "max-w-[18.5rem] sm:max-w-[20.5rem]";

  return (
    <figure className={className}>
      <div className={`relative mx-auto w-full ${maxWidth}`}>
        <div className="rounded-[2.4rem] border border-white/10 bg-black p-1.5 shadow-glow ring-1 ring-white/5">
          <div
            className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0a]"
            style={{ aspectRatio: `${SHOT_W} / ${SHOT_H}` }}
          >
            {children}
          </div>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
