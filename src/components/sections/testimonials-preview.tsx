import { ArrowRight } from "lucide-react";
import { featuredTestimonial, otherTestimonials, testimonials } from "@/content/testimonials";
import { FeaturedTestimonial } from "@/components/testimonials/featured-testimonial";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialSummary } from "@/components/testimonials/testimonial-summary";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";

const PREVIEW_CARDS = 2;

/** Compact testimonials block for Home and About; the full set lives on /testimonials. */
export const TestimonialsPreview = () => {
  if (!featuredTestimonial) return null;

  return (
    <Section id="testimonials">
      <SectionHeading
        title="Trusted by the people I've built with."
        accent="In their own words."
        action={<TestimonialSummary />}
      />

      <div className="border-t border-border">
        <FeaturedTestimonial testimonial={featuredTestimonial} compact />
      </div>

      <ul className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-2">
        {otherTestimonials.slice(0, PREVIEW_CARDS).map((testimonial) => (
          <li key={testimonial.slug}>
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>

      <div className="gutter flex justify-center border-t border-border py-8">
        <ButtonLink href="/testimonials" variant="secondary">
          Read all {testimonials.length} testimonials <ArrowRight />
        </ButtonLink>
      </div>
    </Section>
  );
};
