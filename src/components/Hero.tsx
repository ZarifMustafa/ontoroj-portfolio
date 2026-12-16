import ReleaseTrack from "@/components/ReleaseTrack";

export default function Hero() {
  return (
    <section id="top" className="px-6 pt-16 pb-24 sm:px-10 sm:pt-24 sm:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h1 className="font-display text-[2.75rem] leading-[1.02] font-bold tracking-[-0.025em] text-ink [font-stretch:95%] sm:text-[4.25rem]">
            Senior engineers taking your SaaS from prototype to production.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
            Ontoroj is a small studio spanning AI/ML, software engineering and
            quality assurance. We design, build, test and ship SaaS platforms
            and custom software for startups and product teams worldwide, with
            no hand-offs in between.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-signal-strong dark:text-paper"
            >
              Start a project
            </a>
            <a
              href="#team"
              className="text-sm font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal"
            >
              How our team works
            </a>
          </div>
        </div>
        <ReleaseTrack />
      </div>
    </section>
  );
}
