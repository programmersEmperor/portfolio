import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "./testimonial-avatar";
import { HighlightedQuote, LinkedInProfileLink, RelationshipBadge } from "./testimonial-parts";

type FeaturedTestimonialProps = {
  testimonial: Testimonial;
  /** Compact shows the opening of the quote with a link to the full text. */
  compact?: boolean;
};

export const FeaturedTestimonial = ({ testimonial, compact = false }: FeaturedTestimonialProps) => {
  const paragraphs = testimonial.quote.split(/\n{2,}/);
  const shown = compact ? paragraphs.slice(0, 2) : paragraphs;

  return (
    <article
      id={testimonial.slug}
      className="relative scroll-mt-24 overflow-hidden rounded-[2rem] border border-border bg-surface"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 size-[28rem] rounded-full bg-accent/12 blur-[110px]"
      />

      <div className="relative grid grid-cols-1 gap-10 p-7 md:p-12 lg:grid-cols-[1fr_17rem] lg:gap-14">
        <div>
          <p className="font-serif text-[2rem] leading-[1.12] text-foreground italic md:text-5xl">
            “{testimonial.highlight}”
          </p>

          <blockquote className="mt-8 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
            {shown.map((paragraph) => (
              <p key={paragraph}>
                <HighlightedQuote quote={paragraph} highlight={testimonial.highlight} />
              </p>
            ))}
          </blockquote>

          {compact && paragraphs.length > shown.length ? (
            <Link
              href={`/testimonials#${testimonial.slug}`}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Read the full recommendation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : null}
        </div>

        <aside
          className={cn(
            "flex items-center gap-4 border-t border-border pt-8",
            "lg:flex-col lg:items-start lg:self-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10",
          )}
        >
          <TestimonialAvatar testimonial={testimonial} size={80} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="text-lg font-semibold tracking-tight">{testimonial.name}</p>
              <LinkedInProfileLink testimonial={testimonial} />
            </div>
            <p className="text-sm text-muted">{testimonial.role}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <RelationshipBadge type={testimonial.relationshipType} />
              <time className="font-mono text-xs text-subtle">{testimonial.date}</time>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};
