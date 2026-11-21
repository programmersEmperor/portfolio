import { ArrowRight } from "lucide-react";
import { featuredTestimonial, otherTestimonials, testimonials } from "@/content/testimonials";
import { FeaturedTestimonial } from "@/components/testimonials/featured-testimonial";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialSummary } from "@/components/testimonials/testimonial-summary";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Em, Section, SectionHeading } from "@/components/ui/section";

const PREVIEW_CARDS = 2;

/** Compact testimonials block for Home and About; the full set lives on /testimonials. */
export const TestimonialsPreview = () => {
  if (!featuredTestimonial) return null;

  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title={
          <>
            Trusted by the people I&apos;ve <Em>built</Em> with.
          </>
        }
        action={<TestimonialSummary />}
      />

      <Reveal>
        <FeaturedTestimonial testimonial={featuredTestimonial} compact />
      </Reveal>

      <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {otherTestimonials.slice(0, PREVIEW_CARDS).map((testimonial) => (
          <li key={testimonial.slug}>
            <Reveal className="h-full [&>article]:h-full">
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href="/testimonials" variant="secondary">
          Read all {testimonials.length} testimonials <ArrowRight />
        </ButtonLink>
      </Reveal>
    </Section>
  );
};
