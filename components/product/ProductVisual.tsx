import Image from "next/image";
import { productVisuals, type ProductVisualName } from "@/content/product-visuals";

export type DevicePosition = "active" | "previous" | "next" | "hidden";

export function ProductScreen({ name, enlarged = false }: { name: ProductVisualName; enlarged?: boolean }) {
  const slot = productVisuals[name];

  return (
    <div className={`product-screen ${enlarged ? "product-screen--enlarged" : ""}`}>
      <Image
        src={slot.screenshot.src}
        alt={slot.screenshot.alt}
        width={slot.screenshot.width}
        height={slot.screenshot.height}
        sizes={enlarged ? "(max-width: 640px) 82vw, 420px" : "(max-width: 639px) 240px, (max-width: 1023px) 270px, 300px"}
        className={`h-full w-full ${slot.screenshot.fit === "cover" ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
}

export function ProductVisual({ name, position, onSelect, onOpen }: {
  name: ProductVisualName;
  position: DevicePosition;
  onSelect: () => void;
  onOpen: () => void;
}) {
  const slot = productVisuals[name];
  const active = position === "active";

  return (
    <figure data-product-slot={name} data-position={position} className={`showcase-device showcase-device--${position}`} aria-hidden={position === "hidden"}>
      <button
        type="button"
        className="product-phone"
        onClick={active ? onOpen : onSelect}
        tabIndex={position === "hidden" ? -1 : 0}
        aria-label={active ? `Open larger ${slot.label} preview` : `Show ${slot.label} in the center`}
      >
        <ProductScreen name={name} />
      </button>
    </figure>
  );
}
