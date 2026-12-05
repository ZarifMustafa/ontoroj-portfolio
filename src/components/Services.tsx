export const services = [
  {
    title: "Product & SaaS builds",
    description:
      "End-to-end design and development of SaaS platforms — from idea and architecture to a product customers pay for.",
  },
  {
    title: "AI/ML systems",
    description:
      "Applied machine learning, LLM-powered features, and data pipelines built to work reliably in production, not just in notebooks.",
  },
  {
    title: "Web & mobile engineering",
    description:
      "Robust, well-tested web and mobile software from engineers trained at Samsung R&D Bangladesh — clean architecture that scales with the product.",
  },
  {
    title: "Quality assurance",
    description:
      "Dedicated software QA covering functional, regression, and release testing, so every ship is a confident one.",
  },
];

export default function Services() {
  return (
    <section id="work" className="bg-band px-6 py-24 text-band-ink sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] [font-stretch:92%] sm:text-5xl">
            What we build
          </h2>
          <p className="max-w-xl text-lg leading-8 text-band-muted lg:pt-3">
            Four kinds of work, all done by the same five people, so nothing
            gets lost between design, code and release.
          </p>
        </div>
        <dl className="mt-16 grid gap-x-20 gap-y-14 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="border-t border-band-line pt-7">
              <dt className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
                {s.title}
              </dt>
              <dd className="mt-4 max-w-md leading-7 text-band-muted">
                {s.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
