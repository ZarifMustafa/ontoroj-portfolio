/**
 * The team is described by discipline, not by person, so this file stays
 * true as people join or leave. Nothing here should name or count engineers.
 */
export type Discipline = "AI/ML" | "Engineering" | "QA";

export type DisciplineInfo = {
  id: Discipline;
  /** Display name in the Team section. */
  name: string;
  /** The release-track stage this discipline owns (see ReleaseTrack). */
  stage: string;
  /** What this discipline owns on a client project. */
  owns: string;
  /** Concrete tools/tech. Hidden when empty. */
  tools: string[];
};

// TODO(team): confirm the `owns` copy and replace `tools` with what you actually use.
export const disciplines: DisciplineInfo[] = [
  {
    id: "AI/ML",
    name: "AI/ML",
    stage: "Prototype",
    owns: "Turns models into product features: LLM integrations, data pipelines, and the evaluation that keeps them reliable once real users arrive.",
    tools: ["Python", "PyTorch", "LLM APIs", "RAG", "Model evaluation"],
  },
  {
    id: "Engineering",
    name: "Software engineering",
    stage: "Build",
    owns: "Designs the architecture and builds the product: APIs, backend systems, web apps and mobile apps that scale with your users.",
    tools: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Flutter"],
  },
  {
    id: "QA",
    name: "Quality assurance",
    stage: "Test",
    owns: "Tests every feature before it ships: automated regression suites, release gates and manual checks on real devices.",
    tools: ["Playwright", "Postman", "CI pipelines", "Regression testing"],
  },
];

/** Companies the team's engineers have worked at. Shown as plain text, not logos. */
export const background = ["Samsung R&D Bangladesh", "DSI", "Enosis Solutions"];
