"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";

export function CommunityFeedback() {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (testimonials.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let previous = performance.now();
    const move = (time: number) => {
      const element = rail.current;
      if (element) {
        element.scrollLeft += (time - previous) * 0.018;
        if (element.scrollLeft >= element.scrollWidth / 2) element.scrollLeft -= element.scrollWidth / 2;
      }
      previous = time;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  if (testimonials.length === 0) return null;
  const cards = [...testimonials, ...testimonials];

  return (
    <section className="section-space overflow-hidden" aria-label="Community feedback">
      <Container>
        <SectionHeading align="center" eyebrow="Community feedback" title="Voices from the esports community." description="Discover what people value about being part of an ecosystem built for esports." />
        <div className="mt-10 flex justify-end gap-2">
          <button type="button" className="feedback-control" onClick={() => rail.current?.scrollBy({ left: -340, behavior: "smooth" })} aria-label="Previous feedback">←</button>
          <button type="button" className="feedback-control" onClick={() => rail.current?.scrollBy({ left: 340, behavior: "smooth" })} aria-label="Next feedback">→</button>
        </div>
      </Container>
      <div
        ref={rail}
        className="feedback-rail"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        aria-label="Community feedback"
      >
        {cards.map((item, index) => (
          <blockquote key={`${item.author}-${index}`} className="feedback-card" aria-hidden={index >= testimonials.length}>
            <p className="text-base leading-7 text-ink">“{item.quote}”</p>
            <footer className="mt-8 text-sm"><cite className="not-italic font-medium">{item.author}</cite>{item.role && <span className="mt-1 block text-xs text-ink-muted">{item.role}</span>}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
