import { site } from "@/lib/site";
import { team } from "@/data/team";
import { services } from "@/components/Services";
import { socials } from "@/data/socials";

const orgId = `${site.url}/#organization`;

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
      slogan: "Five engineers taking your SaaS from prototype to production.",
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      sameAs: socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: `+${site.whatsapp.number}`,
        availableLanguage: ["English", "Bengali"],
      },
      knowsAbout: [...site.keywords],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
          },
        })),
      },
      employee: team.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
        ...(m.links && {
          sameAs: [m.links.github, m.links.linkedin].filter(Boolean),
        }),
      })),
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
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
