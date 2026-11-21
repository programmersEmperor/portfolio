import type { Testimonial } from "@/content/types";
import { Spotlight } from "@/components/ui/spotlight";
import { TestimonialAvatar } from "./testimonial-avatar";
import { HighlightedQuote, LinkedInProfileLink, RelationshipBadge } from "./testimonial-parts";

export const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <Spotlight className="spotlight h-full bg-background">
    <article id={testimonial.slug} className="flex h-full scroll-mt-20 flex-col px-5 py-8 md:px-8 md:py-9">
      <blockquote className="text-[0.9375rem] leading-relaxed whitespace-pre-line text-muted">
        <HighlightedQuote quote={testimonial.quote} highlight={testimonial.highlight} />
      </blockquote>

      <footer className="mt-auto flex items-center gap-3.5 pt-8">
        <TestimonialAvatar testimonial={testimonial} size={40} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{testimonial.name}</p>
          <p className="truncate text-sm text-subtle">{testimonial.role}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <LinkedInProfileLink testimonial={testimonial} />
          <time className="font-mono text-xs text-subtle">{testimonial.date}</time>
        </div>
      </footer>
      <RelationshipBadge type={testimonial.relationshipType} className="mt-4" />
    </article>
  </Spotlight>
);
