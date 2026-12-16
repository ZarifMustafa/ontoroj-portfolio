import type { Discipline } from "@/data/team";

/** Badge fill per discipline, shared by the Team section and the release track. */
export const disciplineTint: Record<Discipline, string> = {
  "AI/ML": "bg-signal text-white dark:text-paper",
  Engineering: "bg-ink text-paper",
  QA: "bg-pass text-white dark:text-paper",
};

/** Small marker dot in the same colour. */
export const disciplineDot: Record<Discipline, string> = {
  "AI/ML": "bg-signal",
  Engineering: "bg-ink",
  QA: "bg-pass",
};

/** Short label for tight spaces like the release track. */
export const disciplineShort: Record<Discipline, string> = {
  "AI/ML": "AI/ML",
  Engineering: "Eng",
  QA: "QA",
};
