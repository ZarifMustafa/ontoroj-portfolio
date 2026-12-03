import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 px-6 py-8 sm:px-10 dark:border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-zinc-600 sm:flex-row dark:text-zinc-500">
        <span>© 2026 Ontoroj. All rights reserved.</span>
        <SocialLinks />
        <span>Product & SaaS Studio</span>
      </div>
    </footer>
  );
}
