import type { CSSProperties, ReactNode } from "react";
import { Eyebrow } from "./section";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export const PageHeader = ({ eyebrow, title, description, children }: PageHeaderProps) => (
  <header className="relative overflow-hidden">
    <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
    <div className="container-page pt-14 pb-12 md:pt-24 md:pb-16">
      <div className="stagger" style={{ "--i": 0 } as CSSProperties}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h1
        className="rise mt-5 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl"
        style={{ "--i": 1 } as CSSProperties}
      >
        {title}
      </h1>
      {description ? (
        <p
          className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          style={{ "--i": 2 } as CSSProperties}
        >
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
