import type { CSSProperties, ReactNode } from "react";
import { Label } from "./section";

type PageHeaderProps = {
  /** Route shown as a mono path, e.g. "/projects". */
  path: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export const PageHeader = ({ path, title, description, children }: PageHeaderProps) => (
  <header className="relative overflow-hidden border-b border-border">
    <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0 -z-10" />
    <div
      aria-hidden="true"
      className="absolute -top-40 start-1/4 -z-10 h-80 w-2/3 rounded-full bg-glow blur-3xl"
    />
    <div className="gutter pt-16 pb-14 md:pt-24 md:pb-20">
      <Label className="stagger text-accent">
        <bdi dir="ltr">{path}</bdi>
      </Label>
      <h1
        className="rise text-gradient mt-5 max-w-4xl pb-1 text-4xl leading-[1.06] font-medium tracking-tight md:text-6xl"
        style={{ "--i": 1 } as CSSProperties}
      >
        {title}
      </h1>
      {description ? (
        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={{ "--i": 2 } as CSSProperties}>
          {description}
        </p>
      ) : null}
      {children ? (
        <div className="stagger mt-8" style={{ "--i": 3 } as CSSProperties}>
          {children}
        </div>
      ) : null}
    </div>
  </header>
);
