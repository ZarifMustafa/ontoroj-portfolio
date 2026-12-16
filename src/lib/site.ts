/** Single source of truth for SEO metadata, structured data and share images. */
export const site = {
  name: "Ontoroj",
  title: "Ontoroj | SaaS, AI/ML & Software Development Studio",
  tagline: "Product & SaaS Studio",
  description:
    "Ontoroj is a software studio that designs, builds, tests and ships SaaS platforms, AI/ML features and web & mobile apps for teams worldwide.",
  /** Override per environment with NEXT_PUBLIC_SITE_URL (no trailing slash). */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ontoroj-portfolio.vercel.app").replace(/\/$/, ""),
  email: "ontoroj.bd.official@gmail.com",
  whatsapp: {
    /** Shown to visitors. */
    display: "+880 1930-835175",
    /** Digits only, country code included, for wa.me links. */
    number: "8801930835175",
  },
  /** Search Console HTML-tag token; set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION. */
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  locale: "en_US",
  /** Where the team is based (country level; no street address published). */
  country: "Bangladesh",
  /** Year founded, e.g. "2025". Omitted from structured data while empty. */
  // TODO(team): set the founding year.
  foundingDate: "" as string,
  keywords: [
    "SaaS development",
    "product studio",
    "software development agency",
    "AI/ML engineering",
    "LLM integration",
    "web development",
    "mobile app development",
    "software quality assurance",
    "full-stack development",
    "MVP development",
  ],
} as const;
