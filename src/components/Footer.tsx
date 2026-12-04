import SocialLinks from "@/components/SocialLinks";
import { Logo, navLinks } from "@/components/Header";
import { site } from "@/lib/site";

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
              <a key={l.href} href={l.href} className="transition-colors hover:text-signal">
                {l.label}
              </a>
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
