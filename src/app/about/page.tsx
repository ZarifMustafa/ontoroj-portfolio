import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Team from "@/components/Team";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs, { breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { orgId } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Our Software Engineering Team",
  description:
    "Meet Ontoroj: engineers from Samsung R&D Bangladesh, DSI and Enosis Solutions building SaaS, AI/ML and web software for clients worldwide.",
  path: "/about",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

const principles = [
  {
    title: "No hand-offs",
    description:
      "The people you talk to are the people who design, build, test and ship your product. Nothing gets lost between agencies or departments.",
  },
  {
    title: "QA is part of the team",
    description:
      "A dedicated QA engineer tests every release, so quality is built into the process rather than checked at the end.",
  },
  {
    title: "Built to run in production",
    description:
      "From AI features to billing, we treat every piece as something real customers will rely on, not a demo.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${site.url}/about#webpage`,
      url: `${site.url}/about`,
      name: `About ${site.name}`,
      about: { "@id": orgId },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    breadcrumbJsonLd(crumbs),
  ],
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <JsonLd data={jsonLd} />
      <Header />
      <main className="flex-1">
        <section className="px-6 pt-12 pb-20 sm:px-10 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-10 max-w-4xl font-display text-[2.5rem] leading-[1.04] font-bold tracking-[-0.025em] text-ink [font-stretch:95%] sm:text-6xl">
              A small studio of engineers who ship.
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-muted">
              <p>
                Ontoroj is a small software studio based in Bangladesh,
                working with startups and product teams worldwide. Between us
                we cover AI/ML, software engineering and quality assurance.
              </p>
              <p>
                Our engineers trained at Samsung R&amp;D Bangladesh, DSI and
                Enosis Solutions, and we bring that discipline to every SaaS
                platform, AI feature and app we build for clients.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-we-work" className="bg-band px-6 py-20 text-band-ink sm:px-10 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 id="how-we-work" className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] [font-stretch:92%] sm:text-5xl">
              How we work
            </h2>
            <dl className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-3">
              {principles.map((p) => (
                <div key={p.title} className="border-t border-band-line pt-6">
                  <dt className="font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</dt>
                  <dd className="mt-3 leading-7 text-band-muted">{p.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Team />

        <section className="px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-3xl bg-band px-6 py-12 text-band-ink sm:flex-row sm:items-center sm:justify-between sm:px-12">
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">Have a product in mind?</p>
            <Link
              href="/#contact"
              className="rounded-full bg-band-signal px-6 py-3.5 text-sm font-semibold text-band transition-colors hover:bg-band-ink"
            >
              Start a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
