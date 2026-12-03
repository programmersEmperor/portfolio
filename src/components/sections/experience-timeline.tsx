import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import type { Experience } from "@/content/types";
import { cn } from "@/lib/utils";

type ExperienceTimelineProps = {
  /** Compact mode shows only the first two highlights per role. */
  compact?: boolean;
  className?: string;
};

/** A changelog-style list: one hairline-separated row per employer, dates on the left. */
export const ExperienceTimeline = ({ compact = false, className }: ExperienceTimelineProps) => {
  const { experience } = getContent(useLocale());

  return (
    <ol className={cn("divide-y divide-border", className)}>
      {experience.map((job) => (
        <li key={job.company} className="reveal">
          <ExperienceRow job={job} compact={compact} />
        </li>
      ))}
    </ol>
  );
};

const ExperienceRow = ({ job, compact }: { job: Experience; compact: boolean }) => {
  const t = useTranslations("ExperienceTimeline");

  return (
    <article className="grid grid-cols-1 gap-5 px-5 py-9 md:grid-cols-[11rem_1fr] md:gap-10 md:px-10 md:py-10">
      <header>
        <p className="font-mono text-xs text-subtle">{job.period}</p>
        <h3 className="mt-3 font-medium tracking-tight">
          {job.url ? (
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              {job.company}
              <ArrowUpRight className="size-3.5 text-subtle transition-colors group-hover:text-accent rtl:-scale-x-100" />
            </a>
          ) : (
            job.company
          )}
        </h3>
        <p className="mt-1 text-sm text-muted">{job.location}</p>
        {job.roles.length > 1 ? (
          <p className="mt-3 font-mono text-xs text-accent">{t("promotions", { count: job.roles.length - 1 })}</p>
        ) : null}
      </header>

      <ol className={cn("space-y-8", job.roles.length > 1 && "border-s border-border ps-6")}>
        {job.roles.map((role, index) => (
          <li key={role.title} className="relative">
            {job.roles.length > 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[0.45rem] -start-[1.8125rem] size-2 rounded-full ring-4 ring-background",
                  index === 0 ? "bg-accent" : "bg-border-strong",
                )}
              />
            ) : null}
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h4 className="font-medium">{role.title}</h4>
              {job.roles.length > 1 ? <span className="font-mono text-xs text-subtle">{role.period}</span> : null}
            </div>
            <ul className="mt-3 space-y-2.5">
              {(compact ? role.highlights.slice(0, 2) : role.highlights).map((highlight) => (
                <li key={highlight} className="relative ps-5 text-[0.9375rem] leading-relaxed text-muted">
                  <span aria-hidden="true" className="absolute top-[0.72em] start-0 h-px w-2.5 bg-border-strong" />
                  {highlight}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </article>
  );
};
