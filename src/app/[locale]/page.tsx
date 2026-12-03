import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { profilePage } from "@/lib/structured-data";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { AboutPreview } from "@/components/sections/about-preview";
import { Expertise } from "@/components/sections/expertise";
import { BeyondWork } from "@/components/sections/beyond-work";
import { Certifications } from "@/components/sections/certifications";
import { ContactCta } from "@/components/sections/contact-cta";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";

type Props = { params: Promise<{ locale: Locale }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Site");

  return (
    <>
      <JsonLd data={profilePage(locale, "/", `${t("name")} — ${t("role")}`)} />
      <Hero />
      <Stats />
      <FeaturedProjects />
      <Expertise showSkills={false} />
      <AboutPreview />
      <TestimonialsPreview />
      <Certifications />
      <BeyondWork />
      <ContactCta />
    </>
  );
}
