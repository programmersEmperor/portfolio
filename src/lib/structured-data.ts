import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getContent } from "@/content";
import { site, socials } from "@/content/site";
import { getPathname } from "@/i18n/navigation";

/** Stable @ids so every page can reference the same entities instead of redefining them. */
export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Absolute URL of a route in the given locale, e.g. https://almualimi.com/ar/about. */
export const absoluteUrl = (locale: Locale, href: string) => `${site.url}${getPathname({ locale, href })}`;

export const siteGraph = async (locale: Locale) => {
  const t = await getTranslations({ locale, namespace: "Site" });
  const { certifications } = getContent(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl(locale, "/"),
        name: t("name"),
        description: t("description"),
        inLanguage: locale,
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: t("name"),
        url: absoluteUrl(locale, "/"),
        image: `${site.url}/images/portrait.jpg`,
        jobTitle: t("role"),
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.countryCode,
        },
        sameAs: socials.filter((social) => social.isProfile).map((social) => social.href),
        knowsAbout: [
          "React",
          "Next.js",
          "Node.js",
          "TypeScript",
          "Python",
          "AWS",
          "Serverless",
          "SaaS",
          "Artificial intelligence",
          "Large language models",
          "LangChain",
          "Prompt engineering",
          "Ollama",
          "Unsloth",
          "LLM fine-tuning",
        ],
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
};

export const profilePage = (locale: Locale, path: string, name: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": absoluteUrl(locale, path),
  url: absoluteUrl(locale, path),
  name,
  inLanguage: locale,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
});

export const breadcrumbs = (locale: Locale, items: readonly { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(locale, item.path),
  })),
});
