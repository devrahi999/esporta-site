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
           alignItems: "flex-start",
          justifyContent: "center",
           backgroundColor: "#080A08",
           padding: 80,
        }}
      >
        <img
          src={`data:image/png;base64,${wordmark}`}
          width={300}
          height={73}
          alt="Esporta"
        />

        <div
          style={{
            display: "flex",
            fontSize: 52,
            color: "#F5F5F5",
            marginTop: 56,
          }}
        >
          Your esports world. Connected.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            color: "#24d51a",
            marginTop: 44,
          }}
        >
          {new URL(site.domain).hostname}
        </div>
      </div>
    ),
    size
  );
}
