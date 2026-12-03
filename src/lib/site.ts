/** Single source of truth for SEO metadata, structured data and share images. */
export const site = {
  name: "Ontoroj",
  title: "Ontoroj — Product & SaaS Studio",
  tagline: "Product & SaaS Studio",
  description:
    "Ontoroj is a small, senior product team designing and building SaaS platforms, AI/ML systems and custom software end to end — from first prototype to production.",
  /** Override per environment with NEXT_PUBLIC_SITE_URL (no trailing slash). */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ontoroj-portfolio.vercel.app").replace(/\/$/, ""),
  email: "hello@ontoroj.com",
  locale: "en_US",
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
