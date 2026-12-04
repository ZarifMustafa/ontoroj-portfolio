import { disciplines, team } from "@/data/team";
import TeamGrid from "@/components/TeamGrid";

const companies = new Set(team.flatMap((m) => m.previously));

const stats = [
  { value: team.length, label: "Engineers" },
  { value: disciplines.length, label: "Disciplines" },
  { value: companies.size, label: "Companies" },
];

export default function Team() {
  return (
    <section id="team" className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-ink [font-stretch:92%] sm:text-5xl">
              Engineers from Samsung R&amp;D, DSI and Enosis, now building for
              you.
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              No hand-offs between agencies. The people you talk to are the
              people who design, build, test and ship your product.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-t-2 border-ink pt-4">
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-5xl font-bold tracking-[-0.04em] text-ink">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <TeamGrid members={team} disciplines={disciplines} />
      </div>
    </section>
  );
}
