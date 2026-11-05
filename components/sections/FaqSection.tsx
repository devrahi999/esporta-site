"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/faqs";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-space scroll-mt-20 border-t border-line bg-secondary">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions about Esporta?" description="Everything you need to know about the esports ecosystem." />
          </div>
          <div className="border-t border-line">
            {faqs.map((item, index) => {
              const expanded = open === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <article key={item.question} className="border-b border-line">
                  <button
                    id={buttonId}
                    type="button"
                    className="flex min-h-20 w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    <span><span className="mb-2 block text-[10px] font-medium uppercase tracking-[.16em] text-lime">{item.category}</span><span className="text-sm font-medium leading-6 sm:text-base">{item.question}</span></span>
                    <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xl text-lime">{expanded ? "−" : "+"}</span>
                  </button>
                  <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!expanded} className="faq-panel" data-open={expanded}>
                    <div><p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-ink-muted">{item.answer}</p></div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
