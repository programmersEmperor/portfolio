import { stats } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { Em, Section, SectionHeading } from "@/components/ui/section";

export const Stats = () => (
  <Section>
    <SectionHeading
      eyebrow="Impact"
      title={
        <>
          Measured in <Em>outcomes,</Em> not just output.
        </>
      }
      description="A few numbers from production work — fewer servers to pay for, fewer requests to serve, and teams that ship faster."
    />

    <dl className="grid overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 [&>*]:bg-surface">
      {stats.map((stat) => (
        <Reveal key={stat.label} className="flex flex-col gap-3 p-7 md:p-8">
          <dt className="order-2 text-sm font-medium">{stat.label}</dt>
          <dd className="order-1 text-5xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
          <dd className="order-3 text-sm leading-relaxed text-muted">{stat.detail}</dd>
        </Reveal>
      ))}
    </dl>
  </Section>
);
