import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            <span>Five engineers taking your SaaS</span>
            <span>from prototype to production.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#A9BBDC" }}>
            SaaS · AI/ML · Web &amp; mobile · Quality assurance
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6AAEFF" }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    size,
  );
}
