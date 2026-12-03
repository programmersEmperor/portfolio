import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import type { RelationshipType } from "@/content/types";
import { SocialIcon } from "@/components/icons";
import { TestimonialAvatar } from "./testimonial-avatar";

/** Display order of the breakdown, most senior first. */
const RELATIONSHIP_ORDER: readonly RelationshipType[] = ["manager", "senior", "peer", "partner"];

/** Avatar stack + count: quick social proof that links people to the source. */
export const TestimonialSummary = () => {
  const t = useTranslations("Testimonials");
  const { testimonials } = getContent(useLocale());

  const counts = new Map<RelationshipType, number>();
  for (const testimonial of testimonials) {
    counts.set(testimonial.relationshipType, (counts.get(testimonial.relationshipType) ?? 0) + 1);
  }
  const breakdown = RELATIONSHIP_ORDER.filter((type) => counts.has(type))
    .map((type) => t(`count.${type}`, { count: counts.get(type) ?? 0 }))
    .join(" · ");

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="flex -space-x-2 rtl:space-x-reverse">
        {testimonials.slice(0, 5).map((testimonial) => (
          <TestimonialAvatar
            key={testimonial.slug}
            testimonial={testimonial}
            size={36}
            className="ring-2 ring-background"
          />
        ))}
      </div>
      <div className="text-sm leading-tight">
        <p className="flex items-center gap-1.5 font-medium">
          <SocialIcon platform="linkedin" className="size-3.5 text-muted" />
          {t("summary", { count: testimonials.length })}
        </p>
        <p className="mt-1 text-muted">{breakdown}</p>
      </div>
    </div>
  );
};
