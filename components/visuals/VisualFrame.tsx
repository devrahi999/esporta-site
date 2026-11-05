"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Finite CSS entrances only; illustrations remain visible without JavaScript. */
export function VisualFrame({ children, label, className = "" }: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const figure = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = figure.current;
    if (!element || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.visible = "true";
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className={`visual-enter ${className}`}>
      {children}
      <figcaption className="mt-4 text-center text-xs leading-5 text-ink-muted">{label}</figcaption>
    </figure>
  );
}
