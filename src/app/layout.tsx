import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { socials } from "@/data/socials";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ontoroj — Product & SaaS Studio",
  description:
    "Ontoroj is a small, senior product team designing and building SaaS and software products end to end.",
  metadataBase: new URL("https://ontoroj-portfolio.vercel.app"),
  openGraph: {
    title: "Ontoroj — Product & SaaS Studio",
    description:
      "Ontoroj is a small, senior product team designing and building SaaS and software products end to end.",
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ontoroj",
  url: "https://ontoroj-portfolio.vercel.app",
  email: "hello@ontoroj.com",
  sameAs: socials.map((s) => s.href),
};

const themeInitScript = `
try {
  if (localStorage.getItem("ontoroj-theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
