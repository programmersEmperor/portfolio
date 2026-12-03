import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Testimonial } from "@/content/types";
import { TestimonialAvatar } from "./testimonial-avatar";
import { HighlightedQuote, LinkedInProfileLink, RelationshipBadge } from "./testimonial-parts";

type FeaturedTestimonialProps = {
  testimonial: Testimonial;
  /** Compact shows the opening of the quote with a link to the full text. */
  compact?: boolean;
};

export const FeaturedTestimonial = ({ testimonial, compact = false }: FeaturedTestimonialProps) => {
  const t = useTranslations("Testimonials");
  const paragraphs = testimonial.quote.split(/\n{2,}/);
  const shown = compact ? paragraphs.slice(0, 2) : paragraphs;

  return (
    <article
      id={testimonial.slug}
      className="relative scroll-mt-20 overflow-hidden px-5 py-12 md:px-10 md:py-20"
    >
      <div aria-hidden="true" className="absolute -top-32 end-0 -z-10 size-96 rounded-full bg-glow blur-3xl" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <p className="text-start text-3xl leading-[1.15] font-medium tracking-tight text-balance md:text-5xl md:leading-[1.1] rtl:leading-snug rtl:tracking-normal md:rtl:leading-snug">
          {t("pullQuote", { quote: testimonial.highlight })}
        </p>

        <div className="flex flex-col">
          <blockquote className="space-y-4 leading-relaxed text-muted">
            {shown.map((paragraph) => (
              <p key={paragraph}>
                <HighlightedQuote quote={paragraph} highlight={testimonial.highlight} />
              </p>
            ))}
          </blockquote>

          {compact && paragraphs.length > shown.length ? (
            <Link
              href={`/testimonials#${testimonial.slug}`}
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              {t("readFull")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          ) : null}

          <footer className="mt-8 flex items-center gap-4 border-t border-border pt-6">
            <TestimonialAvatar testimonial={testimonial} size={48} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 font-medium">
                {testimonial.name}
                <LinkedInProfileLink testimonial={testimonial} />
              </p>
              <p className="text-sm text-muted">{testimonial.role}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                <RelationshipBadge type={testimonial.relationshipType} />
                <time className="font-mono text-xs text-subtle">{testimonial.date}</time>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
};
