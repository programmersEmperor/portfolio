import { useTranslations } from "next-intl";
import type { RelationshipType, Testimonial } from "@/content/types";
import { SocialIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export const RelationshipBadge = ({ type, className }: { type: RelationshipType; className?: string }) => {
  const t = useTranslations("Testimonials.relationship");
  const emphasized = type === "manager" || type === "senior";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs",
        emphasized ? "text-accent" : "text-subtle",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {t(type)}
    </span>
  );
};

/** Renders the quote, softly marking the highlighted excerpt. */
export const HighlightedQuote = ({ quote, highlight }: Pick<Testimonial, "quote" | "highlight">) => {
  const start = quote.indexOf(highlight);
  if (start === -1) return <>{quote}</>;

  return (
    <>
      {quote.slice(0, start)}
      <mark className="highlight-marker">{highlight}</mark>
      {quote.slice(start + highlight.length)}
    </>
  );
};

export const LinkedInProfileLink = ({ testimonial }: { testimonial: Testimonial }) => {
  const t = useTranslations("Testimonials");
  if (!testimonial.profileUrl) return null;

  return (
    <a
      href={testimonial.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("onLinkedIn", { name: testimonial.name })}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface-muted hover:text-foreground"
    >
      <SocialIcon platform="linkedin" className="size-4" />
    </a>
  );
};
