import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { localeAlternates, openGraphLocale } from "@/lib/metadata";
import { siteGraph } from "@/lib/structured-data";
import "./globals.css";

/*
 * Fonts are self-hosted by next/font (preloaded, no third-party requests) and size-adjusted against
 * their fallbacks, so `swap` never causes layout shift. Geist has no Arabic glyphs, so the Arabic
 * font is only applied to the `ar` locale and sits after Geist in the `--font-sans` stack.
 */
const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

type Props = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async ({ params }: Omit<Props, "children">): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Site" });
  const title = `${t("name")} — ${t("role")}`;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s · ${t("name")}` },
    description: t("description"),
    applicationName: t("name"),
    authors: [{ name: t("name"), url: site.url }],
    creator: t("name"),
    publisher: t("name"),
    category: "technology",
    alternates: localeAlternates(locale, "/"),
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: t("name"),
      title,
      description: t("description"),
      ...openGraphLocale(locale),
      firstName: t("firstName"),
      lastName: t("lastName"),
    },
    twitter: { card: "summary_large_image", title, description: t("description") },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Enables static rendering for every page below this layout.
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${locale === "ar" ? plexArabic.variable : ""}`}
    >
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={await siteGraph(locale)} />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            <SiteHeader />
            <div className="frame flex flex-1 flex-col">
              <main id="main" className="flex-1">
                {children}
              </main>
              <SiteFooter />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
