import { certifications } from "@/content/experience";
import { site, socials } from "@/content/site";

/** Stable @ids so every page can reference the same entities instead of redefining them. */
export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.name,
      url: site.url,
      image: `${site.url}/images/portrait.jpg`,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressCountry: site.location.countryCode,
      },
      sameAs: socials.filter((social) => social.isProfile).map((social) => social.href),
      knowsAbout: ["React", "Next.js", "Node.js", "TypeScript", "AWS", "Serverless", "SaaS", "AI"],
      knowsLanguage: ["en", "ar"],
      hasCredential: certifications.map((certification) => ({
        "@type": "EducationalOccupationalCredential",
        name: certification.name,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: certification.issuer },
        ...(certification.verifyUrl ? { url: certification.verifyUrl } : {}),
      })),
    },
  ],
};

export const profilePage = (path: string, name: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site.url}${path}`,
  url: `${site.url}${path}`,
  name,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
});

export const breadcrumbs = (items: readonly { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${site.url}${item.path}`,
  })),
});
