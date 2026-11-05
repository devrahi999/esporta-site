"use client";

import Image from "next/image";
import { useState } from "react";
import { ecosystemGroups } from "@/content/ecosystem";
import { ProgressRing } from "@/components/visuals/ProgressRing";
import { VisualFrame } from "@/components/visuals/VisualFrame";

export function EcosystemDiagram() {
  const [active, setActive] = useState(0);
  const group = ecosystemGroups[active];

  return (
    <VisualFrame label="Explore a role · Conceptual ecosystem illustration" className="mx-auto max-w-5xl">
      <div className="product-card visual-surface relative overflow-hidden p-5 sm:p-8 lg:px-12 lg:py-10">
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/5 pb-4 text-xs text-ink-muted">
          <span className="text-ink">The Esporta ecosystem</span>
          <span className="hidden sm:block">Different roles. One connection.</span>
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1.5fr_1fr] sm:grid-rows-3 sm:gap-x-10 sm:gap-y-5">
          <svg viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full text-accent/50 sm:block" fill="none">
            <path d="M100 40H235V260H100 M100 150H235 M235 98H565 M565 40V260H700 M565 40H700 M565 150H700" stroke="#283128" strokeWidth="4" strokeLinejoin="round" />
            <path d="M235 98H565" pathLength="1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="draw-line" />
          </svg>
          <div className="relative col-span-2 mb-2 flex min-h-60 flex-col items-center justify-center sm:col-span-1 sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:mb-0">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <ProgressRing segmented className="absolute inset-0 h-full w-full text-accent/70" />
              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-surface-2">
                <Image src="/esporta_color.png" alt="Esporta" width={48} height={48} sizes="48px" loading="eager" />
              </div>
            </div>
            <div aria-live="polite" aria-atomic="true" className="min-h-24 max-w-64 text-center">
              <p className="font-display text-lg font-medium">{group.title}</p>
              <p className="mt-2 text-xs leading-5 text-ink-muted">{group.description}</p>
            </div>
          </div>
          {ecosystemGroups.map((role, index) => (
            <button
              type="button"
              key={role.title}
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className={`relative z-10 flex min-h-14 items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors sm:min-h-16 ${index < 3 ? "sm:col-start-1" : "sm:col-start-3"} ${["sm:row-start-1", "sm:row-start-2", "sm:row-start-3"][index % 3]} ${index === active ? "bg-accent text-canvas" : "bg-surface-2 text-ink-muted hover:bg-surface-3 hover:text-ink"}`}
            >
              {role.title}
              <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${index === active ? "bg-canvas" : "bg-ink-muted/40"}`} />
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 border-t border-white/5 pt-4 text-[11px] text-ink-muted">
          <span>Identity</span><span>Community</span><span>Opportunity</span>
        </div>
      </div>
    </VisualFrame>
  );
}
