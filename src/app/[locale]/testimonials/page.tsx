import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { profilePage } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { getContent, splitTestimonials } from "@/content";
import { recommendationsUrl } from "@/content/site";
import { FeaturedTestimonial } from "@/components/testimonials/featured-testimonial";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialSummary } from "@/components/testimonials/testimonial-summary";
import { ContactCta } from "@/components/sections/contact-cta";
import { SocialIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

type Props = { params: Promise<{ locale: Locale }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "TestimonialsPage" });
  const tSite = await getTranslations({ locale, namespace: "Site" });
  const { testimonials } = getContent(locale);
  return pageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription", { count: testimonials.length, name: tSite("name") }),
    path: "/testimonials",
  });
};

export default async function TestimonialsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("TestimonialsPage");
  const tSite = await getTranslations("Site");
  const { featured: featuredTestimonial, others: otherTestimonials } = splitTestimonials(locale);

  return (
    <>
      <JsonLd data={profilePage(locale, "/testimonials", t("jsonLdName", { name: tSite("name") }))} />

      <PageHeader path="/testimonials" title={t("title")} description={t("description")}>
        <TestimonialSummary />
      </PageHeader>

      <section aria-label={t("listLabel")}>
        {featuredTestimonial ? <FeaturedTestimonial testimonial={featuredTestimonial} /> : null}

        <ul className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-2">
          {otherTestimonials.map((testimonial) => (
            <li key={testimonial.slug}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>

        <div className="gutter flex flex-col items-center gap-3 border-t border-border py-12 text-center">
          <p className="text-sm text-muted">{t("checkSource")}</p>
          <ButtonLink href={recommendationsUrl} variant="secondary">
            <SocialIcon platform="linkedin" /> {t("viewOnLinkedIn")} <ArrowUpRight className="rtl:-scale-x-100" />
          </ButtonLink>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
