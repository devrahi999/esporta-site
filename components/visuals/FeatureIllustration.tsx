import { ProgressRing } from "@/components/visuals/ProgressRing";
import { ConnectedNodes } from "@/components/visuals/ConnectedNodes";
import { ActivityChart } from "@/components/visuals/ActivityChart";
import { VisualFrame } from "@/components/visuals/VisualFrame";

export type IllustrationKind = "identity" | "feed" | "teams" | "community";

export function FeatureIllustration({ kind }: { kind: IllustrationKind }) {
  return (
    <VisualFrame label="Conceptual illustration" className="w-full">
      <div aria-hidden="true" className="relative flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-secondary px-5 sm:h-64">
        {kind === "identity" && (
          <div className="flex min-w-0 w-full max-w-sm items-center justify-center gap-3 sm:gap-5">
            <div className="relative aspect-square w-[48%] max-w-44 shrink-0">
              <ProgressRing className="h-full w-full text-lime" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl text-ink">You</span>
              </div>
            </div>
            <div className="min-w-0 space-y-3 text-xs text-ink-muted">
              {["Your game", "Your role", "Your journey"].map((label) => <div key={label} className="rounded-md bg-surface-2 px-3 py-2">{label}</div>)}
            </div>
          </div>
        )}
        {kind === "feed" && (
          <div className="w-full max-w-xs py-3">
            {["Share your journey", "Follow your scene", "Start a conversation"].map((label, index) => (
              <div key={label} className={`relative flex items-center gap-3 rounded-xl p-4 ${index === 1 ? "z-10 -my-2 bg-surface-3 shadow-[0_12px_24px_-12px_#000]" : "mx-3 bg-surface-2"}`}>
                <span className={`h-10 w-10 shrink-0 rounded-xl ${index === 1 ? "bg-accent" : "bg-ink-muted/20"}`} />
                <div className="min-w-0 flex-1"><p className="text-xs text-ink">{label}</p><div className="mt-2 h-1 w-2/3 rounded-full bg-ink-muted/15" /></div>
              </div>
            ))}
          </div>
        )}
        {kind === "teams" && (
          <div className="w-full max-w-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-surface-3 text-xs font-medium sm:h-22 sm:w-22">Player</span>
              <svg viewBox="0 0 140 30" fill="none" className="h-10 min-w-4 flex-1 text-accent"><path d="M0 15H140" pathLength="1" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="draw-line" /><circle cx="70" cy="15" r="10" fill="#a5f45a" /></svg>
              <span className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-accent text-xs font-medium text-canvas sm:h-22 sm:w-22">Team</span>
            </div>
            <p className="mt-7 text-center text-xs text-ink-muted">Discover · Connect · Find your fit</p>
            <svg viewBox="0 0 300 55" fill="none" className="mt-5 h-10 w-full text-accent"><path d="M0 45C40 45 40 15 75 24S115 45 150 20S200 38 235 13S275 20 300 5V55H0Z" fill="currentColor" fillOpacity="0.1" /><path d="M0 45C40 45 40 15 75 24S115 45 150 20S200 38 235 13S275 20 300 5" pathLength="1" stroke="currentColor" strokeWidth="4" className="draw-line" /></svg>
          </div>
        )}
        {kind === "community" && (
          <div className="flex w-full max-w-sm items-center justify-center gap-4">
            <ConnectedNodes className="aspect-square w-[52%] max-w-44 shrink-0 text-accent" />
            <div className="min-w-0 flex-1"><p className="mb-3 text-xs leading-5 text-ink-muted">A shared<br />esports culture</p><ActivityChart /></div>
          </div>
        )}
      </div>
    </VisualFrame>
  );
}
