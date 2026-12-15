import BriefComposer from "@/components/BriefComposer";
import CopyButton from "@/components/CopyButton";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, copy: site.email },
  {
    label: "WhatsApp",
    value: site.whatsapp.display,
    href: `https://wa.me/${site.whatsapp.number}`,
    copy: `+${site.whatsapp.number}`,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 rounded-3xl bg-band px-6 py-12 text-band-ink sm:px-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-14 lg:py-20">
        <div className="flex flex-col">
          <h2 className="max-w-md font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] [font-stretch:92%] sm:text-5xl">
            Have a product in mind?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-band-muted">
            Pick what fits and we&apos;ll draft the first message for you. We
            reply within two business days.
          </p>

          <dl className="mt-10 space-y-6">
            {channels.map((c) => (
              <div key={c.label}>
                <dt className="text-sm text-band-muted">{c.label}</dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="font-display text-xl font-semibold tracking-[-0.01em] break-all text-band-ink underline decoration-band-signal decoration-2 underline-offset-[6px] transition-colors hover:text-band-signal sm:text-2xl"
                  >
                    {c.value}
                  </a>
                  <CopyButton value={c.copy} label={c.label === "Email" ? "email address" : "WhatsApp number"} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-band-line pt-8 lg:mt-auto">
            <p className="text-sm text-band-muted">Follow our work</p>
            <SocialLinks tone="band" />
          </div>
        </div>

        <BriefComposer />
      </div>
    </section>
  );
}
