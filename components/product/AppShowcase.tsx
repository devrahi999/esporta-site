"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductScreen, ProductVisual, type DevicePosition } from "@/components/product/ProductVisual";
import { productSlotOrder, productVisuals, type ProductVisualName } from "@/content/product-visuals";

function positionFor(index: number, active: number): DevicePosition {
  const count = productSlotOrder.length;
  if (index === active) return "active";
  if (index === (active - 1 + count) % count) return "previous";
  if (index === (active + 1) % count) return "next";
  return "hidden";
}

export function AppShowcase() {
  const [active, setActive] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const activeName = productSlotOrder[active];
  const activeSlot = productVisuals[activeName];

  function openPreview() {
    setPreviewOpen(true);
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    dialog.current?.close();
  }

  useEffect(() => () => { document.body.style.overflow = ""; }, []);

  function select(name: ProductVisualName) {
    setActive(productSlotOrder.indexOf(name));
  }

  return (
    <section id="app" className="section-space scroll-mt-20 overflow-hidden">
      <Container>
        <SectionHeading align="center" eyebrow="Meet the app" title="Your Esporta ecosystem. In your hands." description="Explore the spaces where esports identities, teams, conversations, and communities come together." />

        <div className="showcase-stage" role="group" aria-label="Interactive app preview">
          {productSlotOrder.map((name, index) => (
            <ProductVisual
              key={name}
              name={name}
              position={positionFor(index, active)}
              onSelect={() => select(name)}
              onOpen={openPreview}
            />
          ))}
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="showcase-selectors" aria-label="Choose an app screen">
            {productSlotOrder.map((name, index) => {
              const slot = productVisuals[name];
              return (
                <button key={name} type="button" onClick={() => select(name)} aria-pressed={index === active} className="showcase-selector">
                  <span>{slot.number}</span><span>{slot.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-7 min-h-16 text-center" aria-live="polite" aria-atomic="true">
            <p className="text-base font-medium"><span className="mr-3 text-lime">{activeSlot.number}</span>{activeSlot.label}</p>
            <p className="mt-2 text-sm text-ink-muted">{activeSlot.description}</p>
          </div>
        </div>
      </Container>

      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-labelledby="preview-dialog-title"
        onClose={() => { document.body.style.overflow = ""; setPreviewOpen(false); }}
        onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
      >
        <div className="preview-dialog__panel">
          <div className="mb-4 flex items-center justify-between gap-5">
            <div><p className="text-xs text-lime">{activeSlot.number}</p><h3 id="preview-dialog-title" className="mt-1 text-base font-medium">{activeSlot.label}</h3></div>
            <button type="button" onClick={closePreview} className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-xl text-ink" aria-label="Close preview">×</button>
          </div>
          <div className="preview-dialog__phone">{previewOpen && <ProductScreen name={activeName} enlarged />}</div>
        </div>
      </dialog>
    </section>
  );
}
