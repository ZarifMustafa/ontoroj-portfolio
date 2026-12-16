import Link from "next/link";
import { background, disciplines } from "@/data/team";
import { disciplineDot } from "@/lib/discipline";

export default function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="team-heading"
            className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-ink [font-stretch:92%] sm:text-5xl"
          >
            Senior engineers, one team, start to finish.
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted">
            The people on your first call are the people who design, build,
            test and ship your product. Each project gets a dedicated engineer
            from every discipline, so nothing is handed off to someone new.
          </p>
        </div>

        <p className="mt-10 max-w-3xl leading-7 text-muted">
          Our engineers trained at{" "}
          {background.map((company, i) => (
            <span key={company}>
              <span className="font-semibold text-ink">{company}</span>
              {i < background.length - 2 ? ", " : i === background.length - 2 ? " and " : "."}
            </span>
          ))}
        </p>

        <dl className="mt-14 border-b border-line">
          {disciplines.map((d) => (
            <div
              key={d.id}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[16rem_1fr] md:gap-12 md:py-10"
            >
              <dt>
                <span className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${disciplineDot[d.id]}`} />
                  {d.name}
                </span>
                <span className="mt-1 block pl-[1.375rem] text-sm text-muted">
                  Owns the {d.stage.toLowerCase()} stage
                </span>
              </dt>
              <dd className="max-w-2xl md:pl-0">
                <p className="leading-7 text-ink/85">{d.owns}</p>
                {d.tools.length > 0 && (
                  <ul aria-label={`${d.name} tools`} className="mt-4 flex flex-wrap gap-2">
                    {d.tools.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-lg leading-8 text-ink">
            Need one discipline on its own, like QA for an app you already
            have? We do that too.
          </p>
          <Link
            href="/#contact"
            className="rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-signal-strong dark:text-paper"
          >
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
