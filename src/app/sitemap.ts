import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/data/services";

/** Bump when page content meaningfully changes; Google ignores lastmod that changes on every build. */
const contentUpdated = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/opengraph-image`],
    },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: contentUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${site.url}/services/${s.slug}/opengraph-image`],
    })),
    {
      url: `${site.url}/about`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
