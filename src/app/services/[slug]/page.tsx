import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs, { breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { orgId, serviceId } from "@/components/StructuredData";
import { getService, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${site.url}/services/${service.slug}`;
  const related = service.related
    .map(getService)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const crumbs = [
    { name: "Home", path: "/" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId(service.slug),
        name: service.title,
        serviceType: service.metaTitle,
        description: service.metaDescription,
        url,
        areaServed: "Worldwide",
        provider: { "@id": orgId, "@type": "ProfessionalService", name: site.name, url: site.url },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.title,
          itemListElement: service.deliverables.map((d) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: d.title, description: d.description },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <JsonLd data={jsonLd} />
      <Header />
      <main className="flex-1">
        <section className="px-6 pt-12 pb-20 sm:px-10 sm:pt-16 sm:pb-28">
          <div className="mx-auto max-w-6xl">
            <Breadcrumbs items={crumbs} />
            <p className="mt-10 text-sm font-medium text-signal">{service.title}</p>
            <h1 className="mt-3 max-w-4xl font-display text-[2.5rem] leading-[1.04] font-bold tracking-[-0.025em] text-ink [font-stretch:95%] sm:text-6xl">
              {service.headline}
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-muted">
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link
              href="/#contact"
              className="mt-10 inline-flex rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-signal-strong dark:text-paper"
            >
              Start a project
            </Link>
          </div>
        </section>

        <section aria-labelledby="deliverables" className="bg-band px-6 py-20 text-band-ink sm:px-10 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 id="deliverables" className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] [font-stretch:92%] sm:text-5xl">
              What&apos;s included
            </h2>
            <dl className="mt-14 grid gap-x-20 gap-y-12 sm:grid-cols-2">
              {service.deliverables.map((d) => (
                <div key={d.title} className="border-t border-band-line pt-6">
                  <dt className="font-display text-2xl font-semibold tracking-[-0.02em]">{d.title}</dt>
                  <dd className="mt-3 max-w-md leading-7 text-band-muted">{d.description}</dd>
                </div>
              ))}
            </dl>
            {service.stack.length > 0 && (
              <ul aria-label="Tools we use" className="mt-14 flex flex-wrap gap-2">
                {service.stack.map((t) => (
                  <li key={t} className="rounded-full border border-band-line px-3 py-1 text-sm text-band-muted">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section aria-labelledby="faq" className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <h2 id="faq" className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-ink [font-stretch:92%] sm:text-5xl">
              Questions clients ask
            </h2>
            <dl className="space-y-10">
              {service.faqs.map((f) => (
                <div key={f.question} className="border-t border-line pt-6">
                  <dt className="font-display text-xl font-semibold text-ink">{f.question}</dt>
                  <dd className="mt-3 leading-7 text-muted">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="related" className="px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto max-w-6xl rounded-3xl border border-line bg-surface p-8 sm:p-12">
            <h2 id="related" className="font-display text-2xl font-semibold text-ink">
              Often paired with
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="group block">
                    <span className="font-display text-xl font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-signal">
                      {r.title}
                    </span>
                    <span className="mt-2 block leading-7 text-muted">{r.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
