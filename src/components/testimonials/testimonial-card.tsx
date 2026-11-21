import type { Testimonial } from "@/content/types";
import { TestimonialAvatar } from "./testimonial-avatar";
import { HighlightedQuote, LinkedInProfileLink, RelationshipBadge } from "./testimonial-parts";

export const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <article
    id={testimonial.slug}
    className="group scroll-mt-24 rounded-3xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-xl hover:shadow-foreground/5 md:p-7"
  >
    <header className="flex items-center gap-3.5">
      <TestimonialAvatar testimonial={testimonial} size={44} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold tracking-tight">{testimonial.name}</p>
        <p className="truncate text-sm text-muted">{testimonial.role}</p>
      </div>
      <LinkedInProfileLink testimonial={testimonial} />
    </header>

    <p className="mt-6 font-serif text-[1.625rem] leading-[1.2] text-foreground italic">
      “{testimonial.highlight}”
    </p>

    <blockquote className="mt-4 text-[0.9375rem] leading-relaxed whitespace-pre-line text-muted">
      <HighlightedQuote quote={testimonial.quote} highlight={testimonial.highlight} />
    </blockquote>

    <footer className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
      <RelationshipBadge type={testimonial.relationshipType} />
      <time className="font-mono text-xs text-subtle">{testimonial.date}</time>
    </footer>
  </article>
);
