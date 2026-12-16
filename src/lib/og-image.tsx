import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

/** Brand share card. Each string in `headline` is its own line; long lines wrap. */
export function renderOgImage({
  headline,
  subline,
  fontSize = 76,
}: {
  headline: string[];
  subline: string;
  fontSize?: number;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#021C50",
          backgroundImage:
            "radial-gradient(rgba(232,238,248,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#E8EEF8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 600 }}>
          <div style={{ width: 16, height: 16, borderRadius: 9999, background: "#0670F8" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#A9BBDC" }}>{subline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6AAEFF" }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    ogSize,
  );
}
