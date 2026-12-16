import { site } from "@/lib/site";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `${site.name} — ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    headline: ["Senior engineers taking your SaaS", "from prototype to production."],
    subline: "SaaS · AI/ML · Web & mobile · Quality assurance",
  });
}
