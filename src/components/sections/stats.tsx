import { useLocale } from "next-intl";
import { getContent } from "@/content";
import { Label, Section } from "@/components/ui/section";

export const Stats = () => {
  const { stats } = getContent(useLocale());

  return (
    <Section>
      <dl className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="reveal flex flex-col gap-4 bg-background px-5 py-9 md:px-10 md:py-12">
            <dt>
              <Label>{stat.label}</Label>
            </dt>
            <dd className="text-5xl font-medium tracking-tighter tabular-nums md:text-6xl">
              <bdi dir="ltr">{stat.value}</bdi>
            </dd>
            <dd className="text-sm leading-relaxed text-muted">{stat.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};
