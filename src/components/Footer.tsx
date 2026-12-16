import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { Logo, navLinks } from "@/components/Header";
import { site } from "@/lib/site";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            A product and SaaS studio for AI/ML, engineering and QA.
          </p>
        </div>
        <div className="flex flex-col gap-6 sm:items-end">
          <nav aria-label="Footer" className="flex gap-6 text-sm font-medium text-ink">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-signal">
                {l.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted sm:justify-end">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="transition-colors hover:text-signal">
                {s.title}
              </Link>
            ))}
          </nav>
          <a href={`mailto:${site.email}`} className="text-sm text-muted transition-colors hover:text-signal">
            {site.email}
          </a>
          <SocialLinks />
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-line pt-6 text-xs text-muted">
        © 2026 Ontoroj. All rights reserved.
      </p>
    </footer>
  );
}
