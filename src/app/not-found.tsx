import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <Header />
      <main className="flex-1 px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium text-signal">404</p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            The link may be old or mistyped. Here&apos;s where you can go instead:
          </p>
          <ul className="mt-10 space-y-3 text-lg">
            <li>
              <Link href="/" className="font-medium text-ink underline decoration-signal decoration-2 underline-offset-[6px]">
                Home
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-signal">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
