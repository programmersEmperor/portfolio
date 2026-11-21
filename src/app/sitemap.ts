import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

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
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}`, lastModified }));
};

export default sitemap;
