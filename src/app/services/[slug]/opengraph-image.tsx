import { notFound } from "next/navigation";
import { getService } from "@/data/services";
import { site } from "@/lib/site";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `${site.name} — software development services`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return renderOgImage({
    headline: [service.headline],
    subline: `${service.title} · ${site.name}`,
    fontSize: 68,
  });
}
