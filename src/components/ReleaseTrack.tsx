import type { CSSProperties } from "react";
import { team, type Discipline } from "@/data/team";
import { disciplineTint } from "@/lib/discipline";

type Stage = {
  name: string;
  detail: string;
  owners: Discipline[];
  status: "passed" | "shipped";
};

const stages: Stage[] = [
  {
    name: "Prototype",
    detail: "LLM spike and clickable flow",
    owners: ["AI/ML"],
    status: "passed",
  },
  {
    name: "Build",
    detail: "API, web and mobile",
    owners: ["Engineering"],
    status: "passed",
  },
  {
    name: "Test",
    detail: "Regression and release gates",
    owners: ["QA"],
    status: "passed",
  },
  {
    name: "Ship",
    detail: "Live in production",
    owners: ["AI/ML", "Engineering", "QA"],
    status: "shipped",
  },
];

/** Seconds into the page load at which each stage completes. */
const delayFor = (i: number) => `${0.7 + i * 0.75}s`;

export default function ReleaseTrack() {
  return (
    <figure className="relative">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute -inset-6 sm:-inset-10"
      />
      <div className="relative rounded-2xl border border-line bg-surface p-6 shadow-[0_24px_60px_-28px_rgb(2_28_80/0.35)] sm:p-8 dark:shadow-[0_24px_60px_-28px_rgb(0_0_0/0.8)]">
        <figcaption className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <span className="font-display text-lg font-semibold text-ink">
            Release track
          </span>
          <span className="font-mono text-xs text-muted">
            your-product / main
          </span>
        </figcaption>

        <ol className="relative mt-6">
          {/* rail behind the status marks */}
          <span
            aria-hidden
            className="absolute top-4 bottom-4 left-[15px] w-0.5 bg-line"
          />
          <span
            aria-hidden
            className="rt-rail absolute top-4 bottom-4 left-[15px] w-0.5 bg-signal"
          />

          {stages.map((stage, i) => {
            const owners = team.filter((m) =>
              stage.owners.includes(m.discipline),
            );
            const shipped = stage.status === "shipped";
            const style = { "--rt-delay": delayFor(i) } as CSSProperties;
            return (
              <li
                key={stage.name}
                style={style}
                className="relative flex items-center gap-4 py-3"
              >
                <span
                  aria-hidden
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-line bg-surface font-mono text-xs text-muted"
                >
                  {i + 1}
                  <span
                    className={`rt-mark absolute -inset-0.5 flex items-center justify-center rounded-full text-white dark:text-paper ${shipped ? "bg-signal" : "bg-pass"}`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {shipped ? (
                        <path d="M3 8.5 8 3.5l5 5M8 4v9" />
                      ) : (
                        <path d="m3.5 8.5 3 3 6-7" />
                      )}
                    </svg>
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{stage.name}</p>
                  <p className="truncate text-sm text-muted">{stage.detail}</p>
                </div>

                {shipped ? (
                  <span className="hidden text-sm text-muted sm:inline">
                    Whole team
                  </span>
                ) : (
                  <ul
                    aria-label={`Owned by ${owners.map((o) => o.name).join(", ")}`}
                    className="hidden -space-x-1.5 sm:flex"
                  >
                    {owners.map((o) => (
                      <li
                        key={o.name}
                        title={o.name}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold ring-2 ring-surface ${disciplineTint[o.discipline]}`}
                      >
                        {o.initials}
                      </li>
                    ))}
                  </ul>
                )}

                <span className="relative w-16 shrink-0 text-right font-mono text-xs">
                  <span
                    aria-hidden
                    className="rt-queued absolute inset-0 text-muted"
                  >
                    queued
                  </span>
                  <span
                    className={`rt-done ${shipped ? "font-medium text-signal" : "text-pass"}`}
                  >
                    {stage.status}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
