import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const manifest = (): MetadataRoute.Manifest => ({
  name: `${site.name} — ${site.role}`,
  short_name: site.shortName,
  description: site.description,
  start_url: "/",
  display: "browser",
  background_color: "#0e1015",
  theme_color: "#0e1015",
  icons: [
    { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    { src: "/apple-icon", sizes: "180x180", type: "image/png" },
  ],
});

export default manifest;
