import type { MetadataRoute } from "next";
import type { Locale } from "next-intl";
import { getContent } from "@/content";
import { site } from "@/content/site";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const urlFor = (href: string, locale: Locale) => `${site.url}${getPathname({ locale, href })}`;

// Google ignores `priority` and `changefreq`; an accurate `lastModified` is what it uses.
// Every page is rebuilt on deploy, so the build time is the honest value.
const sitemap = (): MetadataRoute.Sitemap => {
  const lastModified = new Date();
  const paths = [
    "/",
    "/about",
    "/projects",
    "/testimonials",
    "/contact",
    ...getContent(routing.defaultLocale).projects.map((project) => `/projects/${project.slug}`),
  ];

  return paths.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: urlFor(href, locale),
      lastModified,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((cur) => [cur, urlFor(href, cur)])),
      },
    })),
  );
};

export default sitemap;
