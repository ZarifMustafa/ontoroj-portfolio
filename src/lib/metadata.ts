import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Metadata for a subpage. Child `openGraph`/`twitter` objects replace the root
 * ones wholesale, so title, description and URL are all set here together.
 * Share images come from each segment's opengraph-image/twitter-image file.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
