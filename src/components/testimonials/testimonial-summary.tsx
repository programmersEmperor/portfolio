import { relationshipLabels, testimonials } from "@/content/testimonials";
import type { RelationshipType } from "@/content/types";
import { SocialIcon } from "@/components/icons";
import { TestimonialAvatar } from "./testimonial-avatar";

const pluralLabels: Record<RelationshipType, string> = {
  manager: "manager",
  senior: "senior leader",
  peer: "teammate",
  partner: "partner",
};

const breakdown = () => {
  const counts = new Map<RelationshipType, number>();
  for (const testimonial of testimonials) {
    counts.set(testimonial.relationshipType, (counts.get(testimonial.relationshipType) ?? 0) + 1);
  }
  return (Object.keys(relationshipLabels) as RelationshipType[])
    .filter((type) => counts.has(type))
    .map((type) => {
      const count = counts.get(type) ?? 0;
      return `${count} ${pluralLabels[type]}${count > 1 ? "s" : ""}`;
    })
    .join(" · ");
};

/** Avatar stack + count: quick social proof that links people to the source. */
export const TestimonialSummary = () => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
    <div className="flex -space-x-2">
      {testimonials.slice(0, 5).map((testimonial) => (
        <TestimonialAvatar
          key={testimonial.slug}
          testimonial={testimonial}
          size={36}
          className="ring-background"
        />
      ))}
    </div>
    <div className="text-sm leading-tight">
      <p className="flex items-center gap-1.5 font-medium">
        <SocialIcon platform="linkedin" className="size-3.5 text-[#0a66c2] dark:text-[#4d9fe6]" />
        {testimonials.length} LinkedIn recommendations
      </p>
      <p className="mt-1 text-muted">{breakdown()}</p>
    </div>
  </div>
);
