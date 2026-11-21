import { Cloud, LayoutTemplate, Server, Sparkles, type LucideIcon } from "lucide-react";
import { capabilities, skillGroups } from "@/content/skills";
import type { Capability } from "@/content/types";
import { Reveal } from "@/components/reveal";
import { Em, Section, SectionHeading } from "@/components/ui/section";

const icons: Record<Capability["icon"], LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  cloud: Cloud,
  sparkles: Sparkles,
};

export const Expertise = ({ showSkills = true }: { showSkills?: boolean }) => (
  <Section>
    <SectionHeading
      eyebrow="Expertise"
      title={
        <>
          End to end, from <Em>pixel</Em> to production.
        </>
      }
      description="I'm comfortable across the whole stack, and I care most about the parts users and teams feel: speed, reliability and code that's easy to change."
    />

    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {capabilities.map((capability) => {
        const Icon = icons[capability.icon];
        return (
          <li key={capability.title}>
            <Reveal className="h-full">
              <div className="group h-full rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold tracking-tight">{capability.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{capability.description}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>

    {showSkills ? (
      <Reveal className="mt-4 rounded-3xl border border-border bg-surface p-6 md:p-8">
        <dl className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">{group.title}</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface-muted px-2.5 py-1 text-[0.8125rem]"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    ) : null}
  </Section>
);
