import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

/** A full-width band of the page frame, separated from the previous one by a hairline. */
export const Section = ({ id, className, children }: SectionProps) => (
  <section id={id} className={cn("scroll-mt-14 border-t border-border", className)}>
    {children}
  </section>
);

type SectionHeadingProps = {
  /** The statement. Rendered in full-strength ink. */
  title: ReactNode;
  /** The qualifier. Rendered muted, in the same heading — Linear-style two-tone. */
  accent?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
};

export const SectionHeading = ({ title, accent, action, as: Heading = "h2", className }: SectionHeadingProps) => (
  <div
    className={cn(
      "gutter flex flex-col gap-6 pt-16 pb-10 md:flex-row md:items-end md:justify-between md:pt-24 md:pb-14",
      className,
    )}
  >
    <Heading className="max-w-3xl text-3xl leading-[1.12] font-medium tracking-tight md:text-5xl md:leading-[1.08]">
      {title}
      {accent ? <span className="block text-subtle">{accent}</span> : null}
    </Heading>
    {action ? <div className="shrink-0">{action}</div> : null}
  </div>
);

/** Small mono caption used for metadata and field labels. */
export const Label = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn("block font-mono text-xs tracking-wide text-subtle uppercase", className)}>{children}</span>
);

/** Availability dot with a soft pulse. */
export const StatusDot = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("relative flex size-2", className)}>
    <span className="absolute inset-0 animate-pulse-dot rounded-full bg-success" />
    <span className="relative size-2 rounded-full bg-success" />
  </span>
);
