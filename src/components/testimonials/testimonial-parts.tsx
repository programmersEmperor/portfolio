import { Briefcase, Building2, UserCheck, Users, type LucideIcon } from "lucide-react";
import { relationshipLabels } from "@/content/testimonials";
import type { RelationshipType, Testimonial } from "@/content/types";
import { SocialIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const relationshipIcons: Record<RelationshipType, LucideIcon> = {
  manager: UserCheck,
  senior: Briefcase,
  peer: Users,
  partner: Building2,
};

export const RelationshipBadge = ({ type, className }: { type: RelationshipType; className?: string }) => {
  const Icon = relationshipIcons[type];
  const emphasized = type === "manager" || type === "senior";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        emphasized ? "bg-accent-soft text-accent" : "bg-surface-muted text-muted",
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {relationshipLabels[type]}
    </span>
  );
};

/** Renders the verbatim quote, softly marking the highlighted excerpt. */
export const HighlightedQuote = ({ quote, highlight }: Pick<Testimonial, "quote" | "highlight">) => {
  const start = quote.indexOf(highlight);
  if (start === -1) return <>{quote}</>;

  return (
    <>
      {quote.slice(0, start)}
      <mark className="highlight-marker">
        {highlight}
      </mark>
      {quote.slice(start + highlight.length)}
    </>
  );
};

export const LinkedInProfileLink = ({ testimonial }: { testimonial: Testimonial }) =>
  testimonial.profileUrl ? (
    <a
      href={testimonial.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${testimonial.name} on LinkedIn`}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-subtle transition-colors hover:bg-surface-muted hover:text-[#0a66c2]"
    >
      <SocialIcon platform="linkedin" className="size-4" />
    </a>
  ) : null;
