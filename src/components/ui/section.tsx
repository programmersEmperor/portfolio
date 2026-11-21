import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export const Section = ({ id, className, children }: SectionProps) => (
  <section id={id} className={cn("container-page scroll-mt-24 py-20 md:py-28", className)}>
    {children}
  </section>
);

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
};

export const SectionHeading = ({ eyebrow, title, description, action, as: Heading = "h2" }: SectionHeadingProps) => (
  <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading className="mt-4 text-3xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </Heading>
      {description ? <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p> : null}
    </div>
    {action ? <div className="shrink-0">{action}</div> : null}
  </Reveal>
);

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p
    className={cn(
      "inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase",
      className,
    )}
  >
    <span aria-hidden="true" className="h-px w-6 bg-accent" />
    {children}
  </p>
);

/** Editorial serif emphasis used inside headings. */
export const Em = ({ children }: { children: ReactNode }) => (
  <em className="font-serif font-normal tracking-normal text-accent italic">{children}</em>
);
