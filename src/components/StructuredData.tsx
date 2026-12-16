import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { services } from "@/data/services";
import { socials } from "@/data/socials";

export const orgId = `${site.url}/#organization`;
export const serviceId = (slug: string) => `${site.url}/services/${slug}#service`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/icon`,
        width: 512,
        height: 512,
      },
      slogan: "Senior engineers taking your SaaS from prototype to production.",
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      ...(site.foundingDate && { foundingDate: site.foundingDate }),
      areaServed: "Worldwide",
      location: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressCountry: "BD" },
      },
      sameAs: socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: `+${site.whatsapp.number}`,
        availableLanguage: ["English", "Bengali"],
        areaServed: "Worldwide",
      },
      knowsAbout: [...site.keywords],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": serviceId(s.slug),
            name: s.title,
            description: s.description,
            url: `${site.url}/services/${s.slug}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": orgId },
    },
  ],
};

export default function StructuredData() {
  return <JsonLd data={jsonLd} />;
}
