import type { MetadataRoute } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

const manifest = async (): Promise<MetadataRoute.Manifest> => {
  const t = await getTranslations({ locale: routing.defaultLocale, namespace: "Site" });

  return {
    name: `${t("name")} — ${t("role")}`,
    short_name: t("shortName"),
    description: t("description"),
    start_url: `/${routing.defaultLocale}`,
    display: "browser",
    background_color: "#0e1015",
    theme_color: "#0e1015",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
};

export default manifest;
