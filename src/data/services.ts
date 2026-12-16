export type Service = {
  slug: string;
  /** Short name, used on the home page and in navigation. */
  title: string;
  /** One or two sentences, used on the home page and in structured data. */
  description: string;
  /** <title> for the service page (the site template appends "| Ontoroj"). */
  metaTitle: string;
  /** Meta description for the service page, ≤155 characters. */
  metaDescription: string;
  /** The service page's <h1>. */
  headline: string;
  intro: string[];
  deliverables: { title: string; description: string }[];
  /** Concrete tools/tech. Hidden when empty. */
  stack: string[];
  faqs: { question: string; answer: string }[];
  /** Slugs of related services to cross-link. */
  related: string[];
};

// TODO(team): fill `stack` for each service with the tools you actually use.
export const services: Service[] = [
  {
    slug: "saas-development",
    title: "Product & SaaS builds",
    description:
      "End-to-end design and development of SaaS platforms — from idea and architecture to a product customers pay for.",
    metaTitle: "SaaS & MVP Development Studio",
    metaDescription:
      "Ontoroj designs, builds and ships SaaS platforms and MVPs for startups worldwide, from architecture and billing to a tested production release.",
    headline: "SaaS development, from first prototype to paying customers.",
    intro: [
      "We take a SaaS idea through architecture, design, build, testing and launch with one small team, so decisions made in week one still make sense at release.",
      "Whether you need an MVP to put in front of early users or want to rebuild a prototype that has outgrown itself, the same engineers own the product end to end.",
    ],
    deliverables: [
      {
        title: "MVP development",
        description:
          "A focused first version scoped around the one workflow your users will pay for, shipped to production rather than left as a demo.",
      },
      {
        title: "Multi-tenant architecture",
        description:
          "Accounts, roles, tenancy and data isolation designed in from the start, so growth doesn't force a rewrite.",
      },
      {
        title: "Billing & subscriptions",
        description:
          "Plans, trials, invoicing and usage limits wired into the product and tested like any other feature.",
      },
      {
        title: "Launch & iteration",
        description:
          "Deployment, monitoring and a release process that lets you keep shipping after launch day.",
      },
    ],
    stack: [],
    faqs: [
      {
        question: "Can you build an MVP for an early-stage startup?",
        answer:
          "Yes. We start by agreeing on the smallest version that proves your idea, then build, test and deploy it to production so real users can sign up.",
      },
      {
        question: "Do you take over an existing prototype or codebase?",
        answer:
          "Yes. We review what is there, keep what holds up, and plan a path to production that doesn't stop you from shipping in the meantime.",
      },
      {
        question: "Do you work with clients outside Bangladesh?",
        answer:
          "Yes. We work remotely with teams worldwide, communicate in English, and agree on overlap hours that suit your time zone.",
      },
    ],
    related: ["ai-ml-development", "qa-testing"],
  },
  {
    slug: "ai-ml-development",
    title: "AI/ML systems",
    description:
      "Applied machine learning, LLM-powered features, and data pipelines built to work reliably in production, not just in notebooks.",
    metaTitle: "AI/ML & LLM Integration Services",
    metaDescription:
      "Ontoroj builds production AI features: LLM integration, retrieval, data pipelines and evaluation, shipped and tested inside your product.",
    headline: "AI and LLM features that hold up in production.",
    intro: [
      "We turn models into product features: LLM-powered workflows, retrieval over your own data, and the pipelines and evaluation that keep them reliable after launch.",
      "Because our AI/ML engineer works alongside the engineers and QA who ship the rest of your product, the feature arrives integrated, tested and monitored.",
    ],
    deliverables: [
      {
        title: "LLM integration",
        description:
          "Chat, summarisation, extraction and agent-style workflows built on hosted or open models, with cost and latency in mind.",
      },
      {
        title: "Retrieval over your data",
        description:
          "Search and question answering grounded in your documents and databases, with sources users can check.",
      },
      {
        title: "Data pipelines",
        description:
          "Collection, cleaning and transformation pipelines that feed models and analytics reliably.",
      },
      {
        title: "Evaluation & monitoring",
        description:
          "Test sets and quality checks so model changes are measured before they reach users.",
      },
    ],
    stack: [],
    faqs: [
      {
        question: "Can you add AI features to an existing product?",
        answer:
          "Yes. Most of our AI work is integrating models into products that already exist, through your current API, database and UI.",
      },
      {
        question: "How do you keep LLM features reliable?",
        answer:
          "We define what a good answer looks like, build an evaluation set from it, and run those checks whenever prompts, models or data change.",
      },
      {
        question: "Which models do you work with?",
        answer:
          "We choose per use case, weighing quality, cost, latency and data-privacy needs, and we keep the integration flexible enough to switch later.",
      },
    ],
    related: ["saas-development", "web-mobile-development"],
  },
  {
    slug: "web-mobile-development",
    title: "Web & mobile engineering",
    description:
      "Robust, well-tested web and mobile software from engineers trained at Samsung R&D Bangladesh — clean architecture that scales with the product.",
    metaTitle: "Custom Web & Mobile App Development",
    metaDescription:
      "Custom web and mobile app development by engineers from Samsung R&D Bangladesh: full-stack features, clean architecture and tested releases.",
    headline: "Web and mobile software, engineered to scale with your product.",
    intro: [
      "We build web applications, APIs and mobile apps with the engineering discipline our team learned at Samsung R&D Bangladesh and Enosis Solutions.",
      "From backend architecture to a polished interface, one team owns the whole feature, so nothing gets lost between front end and back end.",
    ],
    deliverables: [
      {
        title: "Web applications",
        description:
          "Fast, accessible, search-friendly web apps and dashboards, built for real users rather than demos.",
      },
      {
        title: "Mobile apps",
        description:
          "Mobile apps that share a backend with your web product and go through the same testing and release process.",
      },
      {
        title: "APIs & backend systems",
        description:
          "Well-documented APIs, data models and integrations designed to grow with your product.",
      },
      {
        title: "Modernisation",
        description:
          "Refactoring and migrating legacy code without freezing feature work.",
      },
    ],
    stack: [],
    faqs: [
      {
        question: "Do you build both the front end and the back end?",
        answer:
          "Yes. Our engineers work full-stack, from database and API design to the interface your users see.",
      },
      {
        question: "Can you join our existing engineering team?",
        answer:
          "Yes. We can own a product area end to end or work inside your repository, reviews and release process.",
      },
    ],
    related: ["saas-development", "qa-testing"],
  },
  {
    slug: "qa-testing",
    title: "Quality assurance",
    description:
      "Dedicated software QA covering functional, regression, and release testing, so every ship is a confident one.",
    metaTitle: "Software QA & Test Automation Services",
    metaDescription:
      "Dedicated software QA from Ontoroj: functional, regression and release testing plus test automation, so every release ships with confidence.",
    headline: "Software QA that keeps every release boring.",
    intro: [
      "A dedicated QA engineer tests every feature we ship, and can do the same for software your own team builds.",
      "We combine hands-on functional testing with automated regression suites and release gates, so bugs are caught before your users find them.",
    ],
    deliverables: [
      {
        title: "Functional testing",
        description:
          "Each feature checked against its requirements and real user flows before it is marked done.",
      },
      {
        title: "Regression & test automation",
        description:
          "Automated suites that run on every change, so fixing one thing doesn't break another.",
      },
      {
        title: "Release gates",
        description:
          "Clear pass/fail criteria for each release, agreed up front and checked every time.",
      },
      {
        title: "QA for existing teams",
        description:
          "Testing as a standalone service for products built by your in-house or outsourced developers.",
      },
    ],
    stack: [],
    faqs: [
      {
        question: "Can we hire you for QA only?",
        answer:
          "Yes. QA is available on its own, for products built by your team or another vendor.",
      },
      {
        question: "Do you write automated tests or test manually?",
        answer:
          "Both. Manual exploratory testing finds what scripts miss, and automated regression keeps already-tested features working.",
      },
    ],
    related: ["web-mobile-development", "saas-development"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
