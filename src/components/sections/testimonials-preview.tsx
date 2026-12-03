import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent, splitTestimonials } from "@/content";
import { FeaturedTestimonial } from "@/components/testimonials/featured-testimonial";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialSummary } from "@/components/testimonials/testimonial-summary";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";

const PREVIEW_CARDS = 2;

/** Compact testimonials block for Home and About; the full set lives on /testimonials. */
export const TestimonialsPreview = () => {
  const t = useTranslations("TestimonialsPreview");
  const locale = useLocale();
  const { testimonials } = getContent(locale);
  const { featured, others } = splitTestimonials(locale);
  if (!featured) return null;

  return (
    <Section id="testimonials">
      <SectionHeading title={t("title")} accent={t("accent")} action={<TestimonialSummary />} />

      <div className="border-t border-border">
        <FeaturedTestimonial testimonial={featured} compact />
      </div>

      <ul className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-2">
        {others.slice(0, PREVIEW_CARDS).map((testimonial) => (
          <li key={testimonial.slug}>
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>

      <div className="gutter flex justify-center border-t border-border py-8">
        <ButtonLink href="/testimonials" variant="secondary">
          {t("readAll", { count: testimonials.length })} <ArrowRight className="rtl:-scale-x-100" />
        </ButtonLink>
      </div>
    </Section>
  );
};
