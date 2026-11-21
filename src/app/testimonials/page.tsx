import { pageMetadata } from "@/lib/metadata";
import { profilePage } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { ArrowUpRight } from "lucide-react";
import { featuredTestimonial, otherTestimonials, recommendationsUrl, testimonials } from "@/content/testimonials";
import { site } from "@/content/site";
import { FeaturedTestimonial } from "@/components/testimonials/featured-testimonial";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialSummary } from "@/components/testimonials/testimonial-summary";
import { ContactCta } from "@/components/sections/contact-cta";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Em } from "@/components/ui/section";

export const metadata = pageMetadata({
  title: "Testimonials",
  description: `${testimonials.length} LinkedIn recommendations for ${site.name} from managers, product leaders and teammates.`,
  path: "/testimonials",
});


export default function TestimonialsPage() {
  return (
    <>
      <JsonLd data={profilePage("/testimonials", `Testimonials for ${site.name}`)} />

      <PageHeader
        eyebrow="Testimonials"
        title={
          <>
            Kind words from the people I&apos;ve <Em>built</Em> with.
          </>
        }
        description="Every quote below is copied word for word from LinkedIn, written by managers, product leaders and engineers I've shipped with."
      >
        <TestimonialSummary />
      </PageHeader>

      <section className="container-page pb-20 md:pb-28" aria-label="Testimonials">
        {featuredTestimonial ? (
          <Reveal>
            <FeaturedTestimonial testimonial={featuredTestimonial} />
          </Reveal>
        ) : null}

        {/* Masonry columns keep quotes of very different lengths from leaving gaps. */}
        <ul className="mt-4 gap-4 md:columns-2">
          {otherTestimonials.map((testimonial) => (
            <li key={testimonial.slug} className="mb-4 break-inside-avoid">
              <Reveal>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted">Want to check the source?</p>
          <ButtonLink href={recommendationsUrl} variant="secondary">
            <SocialIcon platform="linkedin" /> View on LinkedIn <ArrowUpRight />
          </ButtonLink>
        </Reveal>
      </section>

      <ContactCta />
    </>
  );
}
