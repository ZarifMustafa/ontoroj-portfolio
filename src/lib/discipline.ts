import type { Discipline } from "@/data/team";

/** Avatar fill per discipline, shared by the team grid and the release track. */
export const disciplineTint: Record<Discipline, string> = {
  "AI/ML": "bg-signal text-white dark:text-paper",
  Engineering: "bg-ink text-paper",
  QA: "bg-pass text-white dark:text-paper",
};

/** Matching text colour for the discipline badge. */
export const disciplineText: Record<Discipline, string> = {
  "AI/ML": "text-signal-strong dark:text-signal",
  Engineering: "text-ink",
  QA: "text-pass",
};
