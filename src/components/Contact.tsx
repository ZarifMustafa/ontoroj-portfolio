import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-6xl rounded-3xl bg-band px-8 py-14 text-band-ink sm:px-14 sm:py-20">
        <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] [font-stretch:92%] sm:text-5xl">
          Have a product in mind?
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-band-muted">
          Tell us what you&apos;re building and where it&apos;s stuck. We reply
          within two business days.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-12 inline-block font-display text-3xl font-semibold tracking-[-0.02em] break-all text-band-ink underline decoration-band-signal decoration-2 underline-offset-[10px] transition-colors hover:text-band-signal sm:text-5xl"
        >
          {site.email}
        </a>
        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-band-line pt-8">
          <p className="text-sm text-band-muted">Follow our work</p>
          <SocialLinks tone="band" />
        </div>
      </div>
    </section>
  );
}
