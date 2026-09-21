import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Esporta — The Esports Social Ecosystem";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Real Esporta wordmark, embedded as a data URL for the OG image. */
const wordmark = readFileSync(
  path.join(process.cwd(), "public", "esporta_text_logo.png")
).toString("base64");

/** Brand OG image generated at build time using the real Esporta wordmark. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          backgroundImage:
            "linear-gradient(rgba(37,223,1,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(37,223,1,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <img
          src={`data:image/png;base64,${wordmark}`}
          width={560}
          height={136}
          alt="Esporta"
        />

        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "rgba(255,255,255,0.65)",
            marginTop: 36,
          }}
        >
          {site.tagline}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            color: "#25df01",
            marginTop: 44,
            padding: "12px 34px",
            borderRadius: 999,
            border: "1.5px solid rgba(37,223,1,0.4)",
          }}
        >
          esporta.site
        </div>
      </div>
    ),
    size
  );
}
