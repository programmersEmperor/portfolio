import { ArrowUpRight } from "lucide-react";
import { experience } from "@/content/experience";
import type { Experience } from "@/content/types";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type ExperienceTimelineProps = {
  /** Compact mode shows only the first two highlights per role. */
  compact?: boolean;
};

export const ExperienceTimeline = ({ compact = false }: ExperienceTimelineProps) => (
  <ol className="relative space-y-6">
    {experience.map((job) => (
      <li key={job.company}>
        <Reveal>
          <ExperienceCard job={job} compact={compact} />
        </Reveal>
      </li>
    ))}
  </ol>
);

const ExperienceCard = ({ job, compact }: { job: Experience; compact: boolean }) => (
  <article className="grid grid-cols-1 gap-6 rounded-3xl border border-border bg-surface p-6 md:grid-cols-[14rem_1fr] md:gap-10 md:p-8">
    <header>
      <h3 className="text-lg font-semibold tracking-tight">
        {job.url ? (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 hover:text-accent"
          >
            {job.company}
            <ArrowUpRight className="size-4 text-subtle transition-colors group-hover:text-accent" />
          </a>
        ) : (
          job.company
        )}
      </h3>
      <p className="mt-1 text-sm text-muted">{job.location}</p>
      <p className="mt-3 font-mono text-xs text-subtle">{job.period}</p>
      {job.roles.length > 1 ? (
        <p className="mt-3 inline-flex rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
          {job.roles.length} roles · {job.roles.length - 1} promotions
        </p>
      ) : null}
    </header>

    <ol className={cn("space-y-7", job.roles.length > 1 && "border-l border-border pl-6")}>
      {job.roles.map((role, index) => (
        <li key={role.title} className="relative">
          {job.roles.length > 1 ? (
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1.5 -left-[1.8rem] size-2.5 rounded-full border-2 border-surface",
                index === 0 ? "bg-accent" : "bg-border-strong",
              )}
            />
          ) : null}
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h4 className="font-medium">{role.title}</h4>
            {job.roles.length > 1 ? (
              <span className="font-mono text-xs text-subtle">{role.period}</span>
            ) : null}
          </div>
          <ul className="mt-3 space-y-2">
            {(compact ? role.highlights.slice(0, 2) : role.highlights).map((highlight) => (
              <li key={highlight} className="relative pl-4 text-[0.9375rem] leading-relaxed text-muted">
                <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2 bg-border-strong" />
                {highlight}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </article>
);
