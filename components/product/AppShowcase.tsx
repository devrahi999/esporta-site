"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, Screenshot } from "@/components/ui/PhoneFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appShowcase } from "@/content/sections";

/**
 * Scroll-linked product showcase (PRD §20): the phone stays visually
 * prominent while the displayed real screenshot and supporting text change
 * as the visitor scrolls. Screen switching is a short fade; reduced-motion
 * users get an instant swap (handled globally in CSS).
 */
export function AppShowcase() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    for (const el of stepRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const step = appShowcase.steps[active];

  return (
    <section
      id="app"
      className="relative scroll-mt-20 overflow-hidden py-20 lg:py-28"
    >
      <div
        aria-hidden
        className="glow-accent-soft absolute left-1/2 top-1/3 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full"
      />

      <Container>
        <SectionHeading
          align="center"
          eyebrow="The app"
          title={appShowcase.heading}
          description={appShowcase.subheading}
          className="mx-auto items-center"
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          <div className="self-start lg:sticky lg:top-24">
            <PhoneFrame caption={`Esporta — ${step.title}`}>
              <Screenshot
                key={active}
                name={step.screenshot}
                className="screen-enter h-full"
              />
            </PhoneFrame>
          </div>

          <div className="flex flex-col">
            {appShowcase.steps.map((s, index) => (
              <div
                key={s.title}
                data-index={index}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className={`flex min-h-[34vh] flex-col justify-center border-l-2 py-8 pl-7 sm:pl-9 lg:min-h-[44vh] ${
                  index === active ? "border-accent/70" : "border-white/[0.06]"
                }`}
              >
                <span
                  className={`text-xs font-bold tracking-[0.3em] transition-colors ${
                    index === active ? "text-accent" : "text-white/25"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`mt-3 text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                    index === active ? "text-white" : "text-white/40"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-3 max-w-md leading-relaxed transition-colors ${
                    index === active ? "text-ink-muted" : "text-ink-faint"
                  }`}
                >
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
