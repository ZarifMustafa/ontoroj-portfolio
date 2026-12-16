import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

export const navLinks = [
  { href: "/#work", label: "Services" },
  { href: "/#team", label: "Team" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <>
      <Image
        src="/ontoroj-logo.svg"
        alt="Ontoroj"
        width={106}
        height={44}
        priority={priority}
        unoptimized
        className="h-10 w-auto dark:hidden"
      />
      <Image
        src="/ontoroj-logo-dark.svg"
        alt="Ontoroj"
        width={106}
        height={44}
        priority={priority}
        unoptimized
        className="hidden h-10 w-auto dark:block"
      />
    </>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-10">
        <Link href="/" aria-label="Ontoroj home" className="flex items-center">
          <Logo priority />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-signal"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-white sm:inline-flex"
          >
            Start a project
          </Link>
          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}
