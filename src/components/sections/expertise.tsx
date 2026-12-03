import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import { Spotlight } from "@/components/ui/spotlight";
import { Label, Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { visuals } from "./expertise-visuals";

/** Asymmetric bento: wide / narrow, then narrow / wide. */
const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"] as const;

export const Expertise = ({ showSkills = true }: { showSkills?: boolean }) => {
  const t = useTranslations("Expertise");
  const { capabilities, skillGroups } = getContent(useLocale());

  return (
    <Section>
      <SectionHeading title={t("title")} accent={t("accent")} />

      <ul className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-6">
        {capabilities.map((capability, index) => {
          const Visual = visuals[capability.icon];
          return (
            <li key={capability.title} className={cn(spans[index % spans.length])}>
              <Spotlight className="spotlight flex h-full flex-col bg-background">
                <div aria-hidden="true" dir="ltr" className="bg-surface-muted/40 border-b border-border p-5 md:p-7">
                  <Visual />
                </div>
                <div className="px-5 py-6 md:px-8 md:py-7">
                  <h3 className="font-medium tracking-tight">{capability.title}</h3>
                  <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-muted">{capability.description}</p>
                </div>
              </Spotlight>
            </li>
          );
        })}
      </ul>

      {showSkills ? (
        <dl className="divide-y divide-border border-t border-border">
          {skillGroups.map((group) => (
            <div key={group.title} className="gutter grid grid-cols-1 gap-2 py-5 md:grid-cols-[11rem_1fr] md:gap-10">
              <dt>
                <Label>{group.title}</Label>
              </dt>
              <dd className="text-[0.9375rem] leading-relaxed text-muted">{group.skills.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </Section>
  );
};
