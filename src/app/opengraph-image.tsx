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
          background: "#060608",
          backgroundImage:
            "radial-gradient(circle at 50% -20%, rgba(251,191,36,0.35), transparent 60%)",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 600 }}>
          <div style={{ width: 16, height: 16, borderRadius: 9999, background: "#fbbf24" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            <span>A small team, shipping</span>
            <span style={{ color: "#fbbf24" }}>full-stack products.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>
            SaaS · AI/ML · Web &amp; mobile · Quality assurance
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#fbbf24" }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    size,
  );
}
